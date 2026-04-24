import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useNavigate } from 'react-router-dom'
import { Lead } from '../services/api'

interface LeadCardProps {
  lead: Lead
  onDelete: (id: string) => void
}

const TIPO_COLORS: Record<string, string> = {
  CASA: '#10B981',
  DEPARTAMENTO: '#3B82F6',
  TERRENO: '#F59E0B',
  LOCAL: '#8B5CF6',
  OTRO: '#6B7280'
}

export default function LeadCard({ lead, onDelete }: LeadCardProps) {
  const navigate = useNavigate()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: lead.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        background: 'white',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '0.75rem',
        cursor: 'grab'
      }}
      {...attributes}
      {...listeners}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between'
        }}
      >
        <div
          style={{
            fontWeight: 500,
            fontSize: '0.875rem',
            cursor: 'pointer'
          }}
          onClick={(e) => {
            e.stopPropagation()
            navigate(`/lead/${lead.id}`)
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          {lead.nombre}
        </div>
        <button
          className="btn btn-ghost"
          style={{
            padding: '0.25rem',
            fontSize: '0.75rem',
            minWidth: 'auto'
          }}
          onClick={(e) => {
            e.stopPropagation()
            onDelete(lead.id)
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          ×
        </button>
      </div>
      <p
        style={{
          fontSize: '0.75rem',
          color: 'var(--color-text-secondary)',
          marginTop: '0.25rem'
        }}
      >
        {lead.telefono}
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginTop: '0.5rem'
        }}
      >
        <span
          style={{
            fontSize: '0.625rem',
            padding: '0.125rem 0.375rem',
            borderRadius: '9999px',
            background: TIPO_COLORS[lead.tipoPropiedad] || '#6B7280',
            color: 'white',
            fontWeight: 500
          }}
        >
          {lead.tipoPropiedad}
        </span>
        {lead.presupuesto && (
          <span
            style={{
              fontSize: '0.625rem',
              color: 'var(--color-text-muted)'
            }}
          >
            ${lead.presupuesto.toLocaleString()}
          </span>
        )}
      </div>
    </div>
  )
}