import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import LeadCard from './LeadCard'
import { Lead } from '../services/api'

interface KanbanColumnProps {
  id: string
  title: string
  color: string
  leads: Lead[]
  onDeleteLead: (id: string) => void
}

export default function KanbanColumn({ id, title, color, leads, onDeleteLead }: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id })

  return (
    <div
      ref={setNodeRef}
      style={{
        minWidth: '280px',
        flex: '1'
      }}
    >
      <div
        style={{
          background: color,
          color: 'white',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{title}</span>
        <span
          style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.125rem 0.5rem',
            borderRadius: '9999px',
            fontSize: '0.75rem'
          }}
        >
          {leads.length}
        </span>
      </div>
      <div
        style={{
          background: 'var(--color-bg)',
          border: '1px solid var(--color-border)',
          borderTop: 'none',
          borderRadius: '0 0 var(--radius-md) var(--radius-md)',
          padding: '0.5rem',
          display: 'grid',
          gap: '0.5rem',
          minHeight: '200px'
        }}
      >
        <SortableContext items={leads.map((l) => l.id)} strategy={verticalListSortingStrategy}>
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} onDelete={onDeleteLead} />
          ))}
        </SortableContext>
        {leads.length === 0 && (
          <p
            style={{
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: '0.875rem',
              padding: '2rem 0'
            }}
          >
            No hay leads
          </p>
        )}
      </div>
    </div>
  )
}