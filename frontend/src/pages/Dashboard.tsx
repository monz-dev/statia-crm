import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import KanbanColumn from '../components/KanbanColumn'
import LeadCard from '../components/LeadCard'
import LeadForm from '../components/LeadForm'
import { leadsApi, KanbanData, Lead } from '../services/api'
import { useAuth } from '../App'

const STAGES: { id: Lead['etapa']; title: string; color: string }[] = [
  { id: 'NEW', title: 'Nuevo', color: '#6366F1' },
  { id: 'CONTACTED', title: 'Contactado', color: '#8B5CF6' },
  { id: 'FOLLOWING', title: 'En Seguimiento', color: '#F59E0B' },
  { id: 'VISITED', title: 'Visitó', color: '#10B981' },
  { id: 'CLOSED', title: 'Cierre', color: '#059421' }
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { logout, user } = useAuth()
  const [kanban, setKanban] = useState<KanbanData>({
    NEW: [],
    CONTACTED: [],
    FOLLOWING: [],
    VISITED: [],
    CLOSED: []
  })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  useEffect(() => {
    loadKanban()
  }, [])

  const loadKanban = async () => {
    try {
      const res = await leadsApi.getKanban()
      const data = res.data
      if (data.success && data.data) {
        setKanban(data.data.kanban)
      }
    } catch (error) {
      console.error('Error loading kanban:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    // Find current stage
    let currentStage: Lead['etapa'] | null = null
    let currentIndex = -1

    for (const [stage, leads] of Object.entries(kanban)) {
      const idx = leads.findIndex((l) => l.id === activeId)
      if (idx !== -1) {
        currentStage = stage as Lead['etapa']
        currentIndex = idx
        break
      }
    }

    if (!currentStage) return

    // Check if dropped on a stage or another lead
    const isStage = STAGES.find((s) => s.id === overId)
    const targetStage = isStage ? overId : (overId as string).split('_')[0]
    const newStage = isStage ? currentStage : targetStage as Lead['etapa']

    if (newStage === currentStage) {
      // Reorder within same stage
      if (currentStage && currentIndex !== -1) {
        const leads = [...kanban[currentStage]]
        const oldIndex = leads.findIndex((l) => l.id === activeId)
        const newIndex = leads.findIndex((l) => l.id === overId)

        if (oldIndex !== -1 && newIndex !== -1) {
          const newLeads = arrayMove(leads, oldIndex, newIndex)
          setKanban({ ...kanban, [currentStage]: newLeads })
        }
      }
    } else {
      // Move to different stage
      const lead = kanban[currentStage!].find((l) => l.id === activeId)
      if (lead && currentStage) {
        try {
          await leadsApi.updateEtapa(activeId, newStage)
          const newKanban = { ...kanban }
          newKanban[currentStage] = newKanban[currentStage].filter((l) => l.id !== activeId)
          newKanban[newStage] = [...newKanban[newStage], { ...lead, etapa: newStage }]
          setKanban(newKanban)
        } catch (error) {
          console.error('Error moving lead:', error)
        }
      }
    }
  }

  const handleDeleteLead = async (id: string) => {
    if (!confirm('¿Eliminar este lead?')) return
    try {
      await leadsApi.delete(id)
      // Remove from kanban
      const newKanban = { ...kanban }
      for (const stage of STAGES) {
        newKanban[stage.id] = newKanban[stage.id].filter((l) => l.id !== id)
      }
      setKanban(newKanban)
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Header */}
      <header
        style={{
          background: 'white',
          borderBottom: '1px solid var(--color-border)',
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>CRM Inmobiliario</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            {user?.nombre}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Nuevo Lead
          </button>
          <button className="btn btn-ghost" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Kanban */}
      <div style={{ padding: '1rem', overflowX: 'auto' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            Cargando...
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div
              style={{
                display: 'flex',
                gap: '1rem',
                minWidth: STAGES.length * 280
              }}
            >
              {STAGES.map((stage) => (
                <KanbanColumn
                  key={stage.id}
                  id={stage.id}
                  title={stage.title}
                  color={stage.color}
                  leads={kanban[stage.id]}
                  onDeleteLead={handleDeleteLead}
                />
              ))}
            </div>
            <DragOverlay>
              {activeId ? (
                <LeadCard
                  lead={
                    Object.values(kanban)
                      .flat()
                      .find((l: Lead) => l.id === activeId)!
                  }
                  onDelete={() => {}}
                />
              ) : null}
            </DragOverlay>
          </DndContext>
        )}
      </div>

      {/* Lead Form Modal */}
      {showForm && (
        <LeadForm
          onClose={() => setShowForm(false)}
          onSave={() => {
            setShowForm(false)
            loadKanban()
          }}
        />
      )}
    </div>
  )
}