# Proposal: CRM Inmobiliario MVP

## Intent

Desarrollar un CRM web para asesores inmobiliarios que permita gestionar leads, seguir el proceso de venta mediante un pipeline Kanban, y mantener un registro de interacciones por cada cliente potencial. El problema raíz es que los asesores manejan leads en Excel o papel, sin visibilidad del pipeline ni centralización de notas.

## Scope

### In Scope

- **Auth**: Login, Register, Logout, Me endpoint (JWT + httpOnly cookies)
- **CRUD Leads**: Create, Read, Update, Delete con todos los campos (nombre, telefono, email, presupuesto, zona, tipo propiedad, etapa)
- **Pipeline Kanban**: 5 columnas con drag & drop (NEW, CONTACTED, FOLLOWING, VISITED, CLOSED)
- **Notas**: Crear y listar notas asociadas a cada Lead
- **Dashboard**: Vista Kanban principal como homepage autenticado
- **Docker**: Backend + Frontend + PostgreSQL + Nginx en docker-compose

### Out of Scope

- Multi-tenant / organizaciones
- Reporting / analytics avanzados
- Notificaciones push/email automáticas
- Importación masiva de leads (CSV)
- Webhooks externos
- Deploy a producción (solo setup local/Docker)

## Capabilities

### New Capabilities

- `user-auth`: Autenticación JWT con cookies httpOnly (login, register, logout, me)
- `lead-crud`: Gestión completa de leads (CRUD completo)
- `kanban-pipeline`: Pipeline visual de 5 etapas con drag & drop
- `lead-notes`: Sistema de notas por cada lead
- `api-rest`: API RESTful completa con autenticación

### Modified Capabilities

- None (proyecto nuevo desde cero)

## Approach

Implementación full-stack desde cero con arquitectura monorepo:

- **Backend**: Express + Prisma ORM + TypeScript. Controllers REST con middleware de auth JWT. Routes separadas por recurso (auth, leads, notes).
- **Frontend**: React + Vite + TypeScript. React DnD para drag & drop en Kanban. Estado local con React Query ouseEffect simple.
- **Docker**: docker-compose con 4 servicios (backend, frontend, postgres, nginx).
- **DB**: PostgreSQL con schema Prisma. migrations automáticas en startup.

Secuencia de implementación:

1. Setup Docker + DB + Prisma migrate
2. Backend: routes auth, leads, notes + middleware auth
3. Frontend: Login → Dashboard Kanban → Lead form → Notas
4. Integración drag & drop Kanban

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `/backend` | New | Express API con Prisma + JWT |
| `/backend/src/routes/auth.ts` | New | Endpoints auth (login/register/logout/me) |
| `/backend/src/routes/leads.ts` | New | CRUD leads |
| `/backend/src/routes/notes.ts` | New | Endpoints notas |
| `/backend/prisma/schema.prisma` | New | Schema User, Lead, Note |
| `/backend/src/middleware/auth.ts` | New | JWT validation middleware |
| `/frontend` | New | React + Vite + TypeScript |
| `/frontend/src/components/KanbanBoard.tsx` | New | Pipeline visual 5 columnas |
| `/frontend/src/pages/Dashboard.tsx` | New | Vista principal Kanban |
| `/frontend/src/pages/Login.tsx` | New | Login + Register form |
| `/docker` | New | docker-compose.yml + nginx.conf |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Setup inicial Docker/Prisma compleja | Med | Usar docker-compose standard; migraciones Prisma probadas local antes |
| Sincronización Kanban cliente/servidor | Med | Optimistic updates en UI; re-fetch al drop completos |
| Validación formularios full-stack | Med | Zod en backend + form validation frontend; share schemas |
| JWT refresh token no implementado | Med | Solo access tokens (expira 24h); usuario re-login si expira |
| Deployment Dockploy | Alta | Dejar docker-compose listo; test local completo antes de deploy |

## Rollback Plan

1. **Si backend nocompila**: revert git a último commit estable
2. **Si Prisma migrate falla**: eliminar container DB + volumen y recreate desde cero
3. **Si frontend nocompila**: revert git; verificar tsconfig y dependencias
4. **Si Kanban nofunciona**: fallback a selección por dropdown en lugar de drag-drop (implementar ambos)

## Dependencies

- Node.js 20+ (LTS)
- Docker + Docker Compose
- PostgreSQL (via docker-compose)
- Vultr server (para deploy production - fuera del MVP)

## Success Criteria

- [ ] Usuario puede registrarse,-login, logout y ver su perfil
- [ ] CRUD completo de leads funciona (crear, ver detalle, editar, eliminar)
- [ ] Kanban muestra 5 columnas con leads correctamente categorizados
- [ ] Drag & drop cambia etapa del lead en DB
- [ ] Notas se crean y listan por cada lead
- [ ] Dashboard muestra Kanban como vista principal autenticada
- [ ] Todo corre en Docker local sin errores