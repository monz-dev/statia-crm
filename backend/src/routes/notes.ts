import { Router, Request, Response } from 'express'
import { z } from 'zod'
import prisma from '../config/db.js'
import { authMiddleware, AuthRequest } from '../middleware/auth.js'

const router = Router()

const createNoteSchema = z.object({
  contenido: z.string().min(1)
})

// GET /api/leads/:leadId/notas - Listar notas
router.get('/:leadId/notas', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { leadId } = req.params

    // Verificar ownership del lead
    const lead = await prisma.lead.findFirst({
      where: { id: leadId, userId: req.userId }
    })

    if (!lead) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Lead no encontrado' }
      })
    }

    const notas = await prisma.note.findMany({
      where: { leadId },
      orderBy: { createdAt: 'desc' }
    })

    res.json({
      success: true,
      data: { notas },
      message: `${notas.length} notas obtenidas`
    })
  } catch (error) {
    console.error('Get notas error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al obtener notas' }
    })
  }
})

// POST /api/leads/:leadId/notas - Crear nota
router.post('/:leadId/notas', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { leadId } = req.params
    const { contenido } = createNoteSchema.parse(req.body)

    // Verificar ownership del lead
    const lead = await prisma.lead.findFirst({
      where: { id: leadId, userId: req.userId }
    })

    if (!lead) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Lead no encontrado' }
      })
    }

    const nota = await prisma.note.create({
      data: {
        leadId,
        contenido
      }
    })

    res.status(201).json({
      success: true,
      data: { nota },
      message: 'Nota creada correctamente'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: error.errors[0].message }
      })
    }
    console.error('Create nota error:', error)
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: 'Error al crear nota' }
    })
  }
})

export default router