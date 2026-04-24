# CRM Inmobiliario

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescript.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-5.x-green)](https://prisma.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://postgresql.org/)

CRM web diseñado específicamente para asesores inmobiliarios, pequeñas inmobiliarias y vendedores de propiedades. Gestiona tus leads, sigue tu pipeline de ventas y cierra más operaciones con menos esfuerzo.

---

## 🎯 Características del MVP

### Gestión de Leads
- **CRUD completo** — Crear, leer, actualizar y eliminar leads
- **Campos específicos** — Nombre, teléfono, email, presupuesto, zona de interés, tipo de propiedad
- **Búsqueda y filtros** — Encuentra leads rápidamente

### Pipeline Kanban
- **5 etapas visuales** — Nuevo → Contactado → En Seguimiento → Visitó → Cierre
- **Drag & drop** — Arrastra leads entre etapas
- **Contador por etapa** — Visualiza tu embudo de ventas

### Notas por Cliente
- **Historial de interacciones** — Guarda cada llamada, mensaje o visita
- **Etiquetas de fecha** — Sabés cuándo fue cada interacción

### Autenticación
- **Registro y login** — Seguridad con JWT
- **Sesión persistente** —recordá tu sesión entre visitas
- **Datos propios** — Cada usuario ve sus leads

---

## 🛠️ Tech Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React + Vite + TypeScript |
| UI | @dnd-kit (drag & drop) |
| Backend | Node.js + Express |
| ORM | Prisma |
| Base de datos | PostgreSQL (o SQLite en desarrollo) |
| Auth | JWT + bcrypt |
| Despliegue | Docker + Dockploy |

---

## 🚀 Cómo Correrlo

### Prerrequisitos
- Node.js 20.x
- npm o yarn
- PostgreSQL 15+ (opcional, usando SQLite en desarrollo)

### Desarrollo Local

#### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/crm-inmobiliario.git
cd crm-inmobiliario
```

#### 2. Instalar dependencias del backend
```bash
cd backend
npm install
```

#### 3. Configurar variables de entorno
```bash
cp .env.example .env
# Edita .env con tu configuración
```

#### 4. Generar cliente Prisma y crear base de datos
```bash
npx prisma generate
npx prisma db push
```

#### 5. Iniciar el backend
```bash
npm run dev
# Servidor en http://localhost:3000
```

#### 6. En otra terminal, instalar dependencias del frontend
```bash
cd frontend
npm install
```

#### 7. Iniciar el frontend
```bash
npm run dev
# Aplicación en http://localhost:5173
```

### Con Docker

```bash
cd docker
docker-compose up --build
```

Esto levanta:
- Frontend en `http://localhost`
- Backend en `http://localhost:3000`
- PostgreSQL en el puerto 5432

---

## 📁 Estructura del Proyecto

```
crm-inmobiliario/
├── backend/
│   ├── src/
│   │   ├── config/db.ts      # Conexión a Prisma
│   │   ├── middleware/      # Auth middleware
│   │   ├── routes/       # Endpoints API
│   │   └── index.ts       # Entry point
│   ├── prisma/
│   │   └── schema.prisma  # Modelo de datos
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── pages/       # Vistas
│   │   ├── services/    # API client
│   │   └── App.tsx
│   └── package.json
│
├── docker/
│   └── docker-compose.yml
│
└── README.md
```

---

## 📡 API Endpoints

### Autenticación
| Método | Endpoint | Descripción |
|--------|---------|-----------|
| POST | `/api/auth/register` | Crear cuenta |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/me` | Datos del usuario |

### Leads
| Método | Endpoint | Descripción |
|--------|---------|-----------|
| GET | `/api/leads` | Listar todos |
| GET | `/api/leads/kanban` | Por etapas |
| GET | `/api/leads/:id` | Ver uno |
| POST | `/api/leads` | Crear |
| PUT | `/api/leads/:id` | Actualizar |
| PUT | `/api/leads/:id/etapa` | Cambiar etapa |
| DELETE | `/api/leads/:id` | Eliminar |

### Notas
| Método | Endpoint | Descripción |
|--------|---------|-----------|
| GET | `/api/leads/:id/notas` | Listar notas |
| POST | `/api/leads/:id/notas` | Agregar nota |

---

## 🔜 Roadmap

### Nivel 1 (Corto plazo)
- [ ] Recordatorios automáticos
- [ ] Filtros avanzados
- [ ] Etiquetas (tags)

### Nivel 2 (Medio plazo)
- [ ] Integración WhatsApp
- [ ] Multi-usuario
- [ ] Permisos por rol

### Nivel 3 (Largo plazo)
- [ ] Dashboard de analítica
- [ ] App móvil
- [ ] SaaS multi-tenant

---

## 📄 Licencia

MIT License — Ver archivo `LICENSE` para detalles.

---

## 🤝 Contribuir

1. Fork el repositorio
2. Creá una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Add nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abrí un Pull Request

---

<div align="center">

Built with ❤️ for real estate professionals

</div>