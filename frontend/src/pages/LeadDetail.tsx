import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { leadsApi, notesApi, Lead, Note } from '../services/api'

const TIPOS = ['CASA', 'DEPARTAMENTO', 'TERRENO', 'LOCAL', 'OTRO'] as const
const ETAPAS = ['NEW', 'CONTACTED', 'FOLLOWING', 'VISITED', 'CLOSED'] as const

export default function LeadDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [lead, setLead] = useState<Lead | null>(null)
  const [notas, setNotas] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [newNota, setNewNota] = useState('')

  // Form fields
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [presupuesto, setPresupuesto] = useState('')
  const [zonaInteres, setZonaInteres] = useState('')
  const [tipoPropiedad, setTipoPropiedad] = useState<Lead['tipoPropiedad']>('OTRO')
  const [etapa, setEtapa] = useState<Lead['etapa']>('NEW')

  useEffect(() => {
    loadLead()
  }, [id])

  const loadLead = async () => {
    if (!id) return
    try {
      const res = await leadsApi.getById(id)
      const data = res.data
      if (data.success && data.data) {
        const leadData = data.data.lead
        setLead(leadData)
        setNotas(leadData.notas || [])
        setNombre(leadData.nombre)
        setTelefono(leadData.telefono)
        setEmail(leadData.email || '')
        setPresupuesto(leadData.presupuesto?.toString() || '')
        setZonaInteres(leadData.zonaInteres || '')
        setTipoPropiedad(leadData.tipoPropiedad)
        setEtapa(leadData.etapa)
      }
    } catch (error) {
      console.error('Error loading lead:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!id) return
    try {
      await leadsApi.update(id, {
        nombre,
        telefono,
        email: email || null,
        presupuesto: presupuesto ? Number(presupuesto) : null,
        zonaInteres: zonaInteres || null,
        tipoPropiedad,
        etapa
      })
      setEditMode(false)
      loadLead()
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const handleAddNota = async () => {
    if (!id || !newNota.trim()) return
    try {
      const res = await notesApi.create(id, newNota)
      const data = res.data
      if (data.success) {
        setNotas([data.data.nota, ...notas])
        setNewNota('')
      }
    } catch (error) {
      console.error('Error creating nota:', error)
    }
  }

  const handleDeleteLead = async () => {
    if (!id || !confirm('¿Eliminar este lead?')) return
    try {
      await leadsApi.delete(id)
      navigate('/')
    } catch (error) {
      console.error('Error deleting lead:', error)
    }
  }

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Cargando...</div>
  }

  if (!lead) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        Lead no encontrado
      </div>
    )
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="btn btn-ghost" onClick={() => navigate('/')}>
            ← Volver
          </button>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{lead.nombre}</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" onClick={handleDeleteLead}>
            Eliminar
          </button>
          {editMode ? (
            <button className="btn btn-success" onClick={handleSave}>
              Guardar
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => setEditMode(true)}>
              Editar
            </button>
          )}
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Details */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>
              Información del Lead
            </h2>

            {editMode ? (
              <div>
                <div className="form-group">
                  <label className="label">Nombre</label>
                  <input
                    className="input"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Teléfono</label>
                  <input
                    className="input"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Email</label>
                  <input
                    className="input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Presupuesto</label>
                  <input
                    className="input"
                    type="number"
                    value={presupuesto}
                    onChange={(e) => setPresupuesto(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Zona de Interés</label>
                  <input
                    className="input"
                    value={zonaInteres}
                    onChange={(e) => setZonaInteres(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Tipo de Propiedad</label>
                  <select
                    className="input"
                    value={tipoPropiedad}
                    onChange={(e) => setTipoPropiedad(e.target.value as Lead['tipoPropiedad'])}
                  >
                    {TIPOS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="label">Etapa</label>
                  <select
                    className="input"
                    value={etapa}
                    onChange={(e) => setEtapa(e.target.value as Lead['etapa'])}
                  >
                    {ETAPAS.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Teléfono
                  </span>
                  <p>{lead.telefono}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Email
                  </span>
                  <p>{lead.email || '-'}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Presupuesto
                  </span>
                  <p>
                    {lead.presupuesto
                      ? `$${lead.presupuesto.toLocaleString()}`
                      : '-'}
                  </p>
                </div>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Zona
                  </span>
                  <p>{lead.zonaInteres || '-'}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Tipo
                  </span>
                  <p>{lead.tipoPropiedad}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Etapa
                  </span>
                  <p>{lead.etapa}</p>
                </div>
              </div>
            )}
          </div>

          {/* Notas */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>
              Notas
            </h2>
            <div style={{ marginBottom: '1rem' }}>
              <textarea
                className="input"
                value={newNota}
                onChange={(e) => setNewNota(e.target.value)}
                placeholder="Nueva nota..."
                rows={3}
              />
              <button
                className="btn btn-primary"
                onClick={handleAddNota}
                disabled={!newNota.trim()}
                style={{ marginTop: '0.5rem' }}
              >
                Agregar Nota
              </button>
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {notas.map((nota) => (
                <div
                  key={nota.id}
                  style={{
                    padding: '0.75rem',
                    background: 'var(--color-bg)',
                    borderRadius: 'var(--radius-md)'
                  }}
                >
                  <p style={{ fontSize: '0.875rem' }}>{nota.contenido}</p>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--color-text-muted)',
                      marginTop: '0.5rem'
                    }}
                  >
                    {new Date(nota.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}