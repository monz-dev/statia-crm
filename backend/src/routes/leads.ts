import { Router, Request, Response } from 'express'
import { z } from 'zod'
import prisma from '../config/db.js'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

// Schema de validación para crear lead
const createLeadSchema = z.object({
  nombre: z.string().min(1),
  telefono: z.string().min(1),
  email: z.string().email().optional().nullable(),
  presupuesto: z.number().optional().nullable(),
  zonaInteres: z.string().optional().nullable(),
  tipoPropiedad: z.enum(['CASA', 'DEPARTAMENTO', 'TERRENO', 'LOCAL', 'OTRO']).optional()
})

// Schema para actualizar lead
const updateLeadSchema = createLeadSchema.partial()

// GET /api/leads - Listar todos los leads
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { etapa, search } = req.query

    const where: Record<string, unknown> = { userId: req.userId }

    if (etapa && etapa !== 'all') {
      where.etapa = etapa
    }

    if (search) {
      where.OR = [
        { nombre: { contains: search as string, mode: 'insensitive' } },
        { telefono: { contains: search as string } },
        { email: { contains: search as string, mode: 'insensitive' } }
      ]
    }

    const leads = await prisma.lead.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: {
          select: { notas: true }
        }
      }
    })

    res.json({
      success: true,
      data: { leads },
      message: `${leads.length} leads obtenidos`
    })
  } catch (error) {
    console.error('Get leads error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al obtener leads' }
    })
  }
})

// GET /api/leads/kanban - Kanban con leads por etapa
router.get('/kanban', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const leads = await prisma.lead.findMany({
      where: { userId: req.userId },
      orderBy: { updatedAt: 'desc' }
    })

    // Agrupar por etapa
    const kanban = {
      NEW: leads.filter(l => l.etapa === 'NEW'),
      CONTACTED: leads.filter(l => l.etapa === 'CONTACTED'),
      FOLLOWING: leads.filter(l => l.etapa === 'FOLLOWING'),
      VISITED: leads.filter(l => l.etapa === 'VISITED'),
      CLOSED: leads.filter(l => l.etapa === 'CLOSED')
    }

    res.json({
      success: true,
      data: { kanban },
      message: 'Kanban obtenido'
    })
  } catch (error) {
    console.error('Get kanban error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al obtener kanban' }
    })
  }
})

// GET /api/leads/:id - Obtener un lead
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    const lead = await prisma.lead.findFirst({
      where: { id, userId: req.userId },
      include: {
        notas: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!lead) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Lead no encontrado' }
      })
    }

    res.json({
      success: true,
      data: { lead },
      message: 'Lead obtenido'
    })
  } catch (error) {
    console.error('Get lead error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al obtener lead' }
    })
  }
})

// POST /api/leads - Crear lead
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const data = createLeadSchema.parse(req.body)

    const lead = await prisma.lead.create({
      data: {
        ...data,
        userId: req.userId!
      },
      include: {
        notas: true
      }
    })

    res.status(201).json({
      success: true,
      data: { lead },
      message: 'Lead creado correctamente'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: error.errors[0].message }
      })
    }
    console.error('Create lead error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al crear lead' }
    })
  }
})

// PUT /api/leads/:id - Actualizar lead
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const data = updateLeadSchema.parse(req.body)

    // Verificar ownership
    const existingLead = await prisma.lead.findFirst({
      where: { id, userId: req.userId }
    })

    if (!existingLead) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Lead no encontrado' }
      })
    }

    const lead = await prisma.lead.update({
      where: { id },
      data,
      include: {
        notas: true
      }
    })

    res.json({
      success: true,
      data: { lead },
      message: 'Lead actualizado correctamente'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: error.errors[0].message }
      })
    }
    console.error('Update lead error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al actualizar lead' }
    })
  }
})

// PUT /api/leads/:id/etapa - Cambiar etapa
router.put('/:id/etapa', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { etapa } = req.body

    const etapaSchema = z.enum(['NEW', 'CONTACTED', 'FOLLOWING', 'VISITED', 'CLOSED'])
    const validEtapa = etapaSchema.parse(etapa)

    const lead = await prisma.lead.update({
      where: { id },
      data: { etapa: validEtapa },
      include: {
        notas: true
      }
    })

    res.json({
      success: true,
      data: { lead },
      message: 'Etapa actualizada correctamente'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Etapa inválida' }
      })
    }
    console.error('Update etapa error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al actualizar etapa' }
    })
  }
})

// DELETE /api/leads/:id - Eliminar lead
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    const existingLead = await prisma.lead.findFirst({
      where: { id, userId: req.userId }
    })

    if (!existingLead) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Lead no encontrado' }
      })
    }

    await prisma.lead.delete({
      where: { id }
    })

    res.json({
      success: true,
      data: null,
      message: 'Lead eliminado correctamente'
    })
  } catch (error) {
    console.error('Delete lead error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al eliminar lead' }
    })
  }
})

export default router