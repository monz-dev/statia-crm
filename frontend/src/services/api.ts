import axios from 'axios'

const API_BASE = '/api'

export interface User {
  id: string
  email: string
  nombre: string
  rol: string
  createdAt?: string
}

export interface Lead {
  id: string
  userId: string
  nombre: string
  telefono: string
  email: string | null
  presupuesto: number | null
  zonaInteres: string | null
  tipoPropiedad: 'CASA' | 'DEPARTAMENTO' | 'TERRENO' | 'LOCAL' | 'OTRO'
  etapa: 'NEW' | 'CONTACTED' | 'FOLLOWING' | 'VISITED' | 'CLOSED'
  createdAt: string
  updatedAt: string
  notas?: Note[]
}

export interface Note {
  id: string
  leadId: string
  contenido: string
  createdAt: string
}

export interface KanbanData {
  NEW: Lead[]
  CONTACTED: Lead[]
  FOLLOWING: Lead[]
  VISITED: Lead[]
  CLOSED: Lead[]
}

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('crm_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth API
export const authApi = {
  register: async (email: string, password: string, nombre: string) => {
    return api.post('/auth/register', { email, password, nombre })
  },

  login: async (email: string, password: string) => {
    return api.post('/auth/login', { email, password })
  },

  me: async () => {
    return api.get('/auth/me')
  }
}

// Leads API
export const leadsApi = {
  getAll: async (params?: { etapa?: string; search?: string }) => {
    return api.get('/leads', { params })
  },

  getKanban: async () => {
    return api.get('/leads/kanban')
  },

  getById: async (id: string) => {
    return api.get(`/leads/${id}`)
  },

  create: async (data: Partial<Lead>) => {
    return api.post('/leads', data)
  },

  update: async (id: string, data: Partial<Lead>) => {
    return api.put(`/leads/${id}`, data)
  },

  updateEtapa: async (id: string, etapa: string) => {
    return api.put(`/leads/${id}/etapa`, { etapa })
  },

  delete: async (id: string) => {
    return api.delete(`/leads/${id}`)
  }
}

// Notes API
export const notesApi = {
  getByLead: async (leadId: string) => {
    return api.get(`/leads/${leadId}/notas`)
  },

  create: async (leadId: string, contenido: string) => {
    return api.post(`/leads/${leadId}/notas`, { contenido })
  }
}