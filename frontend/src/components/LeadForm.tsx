import { useState } from 'react'
import { leadsApi, Lead } from '../services/api'

interface LeadFormProps {
  onClose: () => void
  onSave: () => void
}

const TIPOS = [
  { value: 'CASA', label: 'Casa' },
  { value: 'DEPARTAMENTO', label: 'Departamento' },
  { value: 'TERRENO', label: 'Terreno' },
  { value: 'LOCAL', label: 'Local' },
  { value: 'OTRO', label: 'Otro' }
] as const

export default function LeadForm({ onClose, onSave }: LeadFormProps) {
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [presupuesto, setPresupuesto] = useState('')
  const [zonaInteres, setZonaInteres] = useState('')
  const [tipoPropiedad, setTipoPropiedad] = useState<Lead['tipoPropiedad']>('OTRO')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nombre.trim() || !telefono.trim()) {
      setError('Nombre y teléfono son requeridos')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await leadsApi.create({
        nombre,
        telefono,
        email: email || null,
        presupuesto: presupuesto ? Number(presupuesto) : null,
        zonaInteres: zonaInteres || null,
        tipoPropiedad
      })

      const data = res.data
      if (data.success) {
        onSave()
      } else {
        setError(data.error?.message || 'Error al crear lead')
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { error?: { message?: string } } } }
      setError(error.response?.data?.error?.message || 'Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100
      }}
      onClick={onClose}
    >
      <div
        className="card"
        style={{ width: '100%', maxWidth: '500px', margin: '1rem' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '1rem 1.5rem',
            borderBottom: '1px solid var(--color-border)'
          }}
        >
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>
            Nuevo Lead
          </h2>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
          <div className="form-group">
            <label className="label">Nombre *</label>
            <input
              type="text"
              className="input"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              placeholder="Nombre completo"
            />
          </div>

          <div className="form-group">
            <label className="label">Teléfono *</label>
            <input
              type="tel"
              className="input"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
              placeholder="+54 9 11 1234 5678"
            />
          </div>

          <div className="form-group">
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@ejemplo.com"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="label">Presupuesto</label>
              <input
                type="number"
                className="input"
                value={presupuesto}
                onChange={(e) => setPresupuesto(e.target.value)}
                placeholder="100000"
              />
            </div>

            <div className="form-group">
              <label className="label">Tipo</label>
              <select
                className="input"
                value={tipoPropiedad}
                onChange={(e) => setTipoPropiedad(e.target.value as Lead['tipoPropiedad'])}
              >
                {TIPOS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="label">Zona de Interés</label>
            <input
              type="text"
              className="input"
              value={zonaInteres}
              onChange={(e) => setZonaInteres(e.target.value)}
              placeholder="Buenos Aires, Palermo..."
            />
          </div>

          {error && <div className="error-text">{error}</div>}

          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              justifyContent: 'flex-end',
              marginTop: '1rem'
            }}
          >
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}