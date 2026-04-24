# CRM Inmobiliario — Product Requirements Document (PRD)

## Versión: 1.0  
## Fecha: Abril 2026  
## Estado: Preparado para desarrollo

---

## 1. Resumen Ejecutivo

Este documento define el Producto Mínimo Viable (MVP) de un CRM web diseñado específicamente para asesores inmobiliarios, pequeñas inmobiliarias y vendedores de propiedades. El sistema resuelve los problemas principales de desorganización de leads, falta de seguimiento y pérdida de oportunidades de venta, ofreciendo una solución/simple, funcional y enfocada en cerrar operaciones.

**Objetivo principal**: Construir un CRM que ayude a los asesores inmobiliarios a organizar sus leads, seguir su pipeline de ventas y cerrar más operaciones con menos esfuerzo.

**Supuestos clave**:

- El usuario objetivo tiene conocimiento básico de tecnología
- Se valida primero con usuarios reales (asesores independientes)
- El MVP debe poder lanzarse en 4-6 semanas de desarrollo

---

## 2. Contexto del Negocio

### 2.1 Perfil del Usuario Objetivo

| Segmento | Descripción | Necesidad Principal |
|----------|-------------|---------------------|
| Asesor inmobiliario independiente | Trabaja solo, maneja sus propios leads | Organizar contactos sin depender de hojas de cálculo |
| Pequeña inmobiliaria | 2-5 vendedores, un gerente | Pipeline visible para todo el equipo |
| Vendedor de casas/terrenos | Vende propiedades propias o en comisión | Seguimiento sin perder oportunidades |

### 2.2 Problemas del Usuario (Pain Points)

| Problema | Impacto | Frecuencia |
|----------|---------|------------|
| Leads desorganizados (WhatsApp, Facebook, portales) | No sabe qué leads tiene activos | Diario |
| Falta de seguimiento | El lead se cools y nunca más contesta | Semanal |
| Pérdida de oportunidades de venta | No recuerda qué necesitaba el cliente | Semanal |
| Procesos manuales sin control | Hojas de cálculo, notas en papel | Diario |

### 2.3 Propuesta de Valor

**Para el asesor inmobiliario**: CRM que le ayuda a convertir más leads en ventas con menos esfuerzo, sin complejidad innecesaria.

**Diferenciador principal**: Diseñado específicamente para bienes raíces, no un CRM genérico adaptado. Cada campo, flujo y vista está pensado para el workflow inmobiliario.

---

## 3. Requisitos del MVP

### 3.1 Funcionalidades Obligatorias

#### 3.1.1 Gestión de Leads (CRUD completo)

| Campo | Tipo | Requerido | Descripción |
|-------|------|----------|-------------|
| id | UUID | Sí | Identificador único |
| nombre | String(150) | Sí | Nombre completo del lead |
| teléfono | String(20) | Sí | Teléfono con código de país |
| email | String(100) | No | Correo electrónico |
| presupuesto | Decimal | No | Presupuesto disponible para compra |
| zona_interes | String(200) | No | Zona/barrio de interés |
| tipo_propiedad | Enum | No | casa, departamento, terreno, local, otro |
| created_at | Timestamp | Sí | Fecha de creación |
| updated_at | Timestamp | Sí | Fecha de última actualización |

**Operaciones**:

- CREATE: Agregar nuevo lead con formulario
- READ: Ver lista de leads y detalle de cada uno
- UPDATE: Editar cualquier campo del lead
- DELETE: Eliminar lead (solo si no tiene operaciones asociadas)

#### 3.1.2 Pipeline de Ventas (Kanban)

| Etapa | ID | Color | Descripción |
|------|---|-------|-------------|
| Nuevo lead | new | #6366F1 (Indigo) | Lead recién captado |
| Contactado | contacted | #8B5CF6 (Violeta) | Primer contacto realizado |
| En seguimiento | following | #F59E0B (Amarillo) | Con comunicación activa |
| Visitó propiedad | visited | #10B981 (Verde) | Ya visitó una propiedad |
| Cierre | closed | #059421 (Verde oscuro) | Operación cerrada / venta concretada |

**Características del Kanban**:

- Arrastrar y soltar para mover leads entre etapas
- Contador de leads por etapa visible
- Ordenar por fecha de última actualización
- Ver preview rápido al pasar el mouse

#### 3.1.3 Notas por Cliente

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador único |
| lead_id | UUID (FK) | Referencia al lead |
| contenido | Text | Texto de la nota |
| created_at | Timestamp | Fecha de creación |

**Características**:

- Agregar notas rápido desde el detalle del lead
- Historial cronológico de interacciones
- Fecha y hora visible en cada nota

#### 3.1.4 Autenticación de Usuarios

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Identificador único |
| email | String(100) | Correo único |
| password_hash | String(255) | Hash de contraseña |
| nombre | String(150) | Nombre del usuario |
| rol | Enum | admin, user |
| created_at | Timestamp | Fecha de creación |
| updated_at | Timestamp | Fecha de última actualización |

**Características**:

- Login con email y contraseña
- Sesión persistente (cookie segura)
- Logout
- Cambio de contraseña

### 3.2 Requisitos No Funcionales

| Requisito | Valor | Justificación |
|-----------|-------|---------------|
| Tiempo de carga máximo | < 3 segundos | UX fluida para uso diario |
| Disponibilidad | 99% | usable en horarios laborales |
| Dispositivos compatibles | Desktop, Tablet | Uso en oficina y visitas |
| Navegadores soportados | Chrome, Firefox, Safari, Edge | Covers > 90% de usuarios |

---

## 4. Arquitectura del Sistema

### 4.1 Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|------------|----------------|
| Backend | Node.js + Express | Desarrollo rápido, JSON nativo, ecosistema maduro |
| Base de datos | PostgreSQL | Robustez, relaciones, datos financieros |
| ORM | Prisma | Type-safety, migrations, DX excepcional |
| Frontend | React (Vite) + TypeScript | Components, estado, velocidad de desarrollo |
| Hosting | VPS Vultr + Dockploy | Self-hosted, Git-based deploy, SSL automático |
| Contenedores | Docker + Docker Compose | Portabilidad, reproducibilidad |

### 4.2 Infraestructura de Hosting

#### 4.2.1 Vultr (VPS)

| Recurso | Especificación | Costo Estimado |
|--------|---------------|--------------|
| Servidor | 2 vCPU, 4GB RAM, 80GB NVMe | $12-15/mes |
| Ubicación | Región cercana al mercado target | - |
| SO | Ubuntu 22.04 LTS | - |
| Red | 1Gbps, IPv4 + IPv6 | Incluido |

**Características técnicas de Vultr:**

- Despliegue en segundos
- Snapshots y backups automáticos
- Firewall integrado
- Block storage expandible
- 32+ regiones globales
- APIs REST para automatización
- Monitoreo incorporado

#### 4.2.2 Dockploy (PaaS Self-hosted)

| Feature | Implementación |
|---------|-------------|
| Despliegue | Git-based (push to deploy) |
| SSL | Let's Encrypt automático |
| Databases | PostgreSQL, MySQL, Redis con un clic |
| Routing | Traefik integrado |
| Logs | Tiempo real desde dashboard |
| Multi-app | Múltiples aplicaciones |

**Instalación de Dockploy:**
```bash
curl -sSL https://dokploy.com/install.sh | sh
```

Acceso: `http://IP-VPS:3000`

### 4.2 Estructura de Carpetas

```
/crm-inmobiliario
├── /backend
│   ├── /src
│   │   ├── /config         # Configuraciones (db, env)
│   │   ├── /controllers    # Lógica de endpoints
│   │   ├── /middleware    # Auth, validación
│   │   ├── /routes        # Definiciones de rutas
│   │   ├── /services      # Lógica de negocio
│   │   └── index.ts       # Entry point
│   ├── /prisma
│   │   └── schema.prisma  # Modelo de datos
│   ├── /migrations       # Migraciones de DB
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile        # Imagen del backend
│
├── /frontend
│   ├── /src
│   │   ├── /components   # Componentes reutilizables
│   │   ├── /hooks         # Custom hooks
│   │   ├── /pages         # Vistas de página
│   │   ├── /services     # Llamadas API
│   │   ├── /styles       # Estilos globales
│   │   ├── App.tsx        # Componente principal
│   │   └── main.tsx       # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── Dockerfile        # Imagen del frontend
│
├── /docker
│   ├── docker-compose.yml    # Orquestación de servicios
│   └── nginx.Dockerfile     # Server de archivos estáticos
│
├── .env.example              # Variables de entorno
├── .dockerignore
├── .gitignore
│
└── README.md
```

### 4.3 Docker y Despliegue

#### 4.3.1 Dockerfile Backend

```dockerfile
# backend/Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

#### 4.3.2 Dockerfile Frontend

```dockerfile
# frontend/Dockerfile
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### 4.3.3 Docker Compose

```yaml
# docker/docker-compose.yml
version: '3.8'

services:
  backend:
    build:
      context: ../backend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://crm:crm@db:5432/crm
      - JWT_SECRET=${JWT_SECRET}
      - NODE_ENV=production
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  frontend:
    build:
      context: ../frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped

  db:
    image: postgres:15-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_USER=crm
      - POSTGRES_PASSWORD=crm
      - POSTGRES_DB=crm
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U crm"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped

volumes:
  postgres_data:
```

#### 4.3.4 Nginx Config

```nginx
# docker/nginx.conf
server {
    listen 80;
    server_name localhost;

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 4.4 Variables de Entorno

```bash
# .env.example

# Database
DATABASE_URL="postgresql://crm:crm@localhost:5432/crm"

# Auth
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# App
NODE_ENV="development"
PORT=3000
FRONTEND_URL="http://localhost:5173"

# CORS
CORS_ORIGIN="http://localhost:5173"
```

### 4.5 Despliegue con Dockploy

#### 4.5.1 Flujo de Despliegue

```
GitHub Push → Dockploy Build → Docker Container → SSL Automático → Online
```

#### 4.5.2 Configuración en Dockploy

| Paso | Acción |
|------|--------|
| 1 | Crear aplicación "crm-backend" (Node.js) |
| 2 | Crear aplicación "crm-frontend" (Static) |
| 3 | Conectar repositorio GitHub |
| 4 | Configurar variables de entorno |
| 5 | Deploy automático en push a main |

#### 4.5.3 Base de Datos

```
Crear en Dockploy: PostgreSQL → Adjuntar a backend app
```

#### 4.5.4 Dominio y SSL

```
Dominio → Generate free .dokploy.io OR custom domain
SSL → Automático (Let's Encrypt)
```

### 4.6 Modelo de Base de Datos

#### 4.3.1 Diagrama Entidad-Relación

```
┌─────────────────┐       ┌─────────────────┐
│     users       │       │     leads       │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────│ user_id (FK)     │
│ email           │       │ id (PK)         │
│ password_hash   │       ��� nombre         │
│ nombre          │       │ telefono       │
│ rol             │       │ email          │
│ created_at      │       │ presupuesto    │
│ updated_at      │       │ zona_interes   │
└─────────────────┘       │ tipo_propiedad │
                           │ etapa         │
                           │ created_at    │
                           │ updated_at    │
                           └───────┬───────┘
                                   │
                                   │ 1:N
                                   ▼
                           ┌─────────────────┐
                           │     notas       │
                           ├─────────────────┤
                           │ id (PK)         │
                           │ lead_id (FK)    │
                           │ contenido       │
                           │ created_at      │
                           └─────────────────┘
```

#### 4.3.2 Esquema Prisma

```prisma
// backend/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id           String   @id @default(uuid())
  email        String   @unique
  passwordHash String   @map("password_hash")
  nombre       String
  rol          Rol       @default(USER)
  createdAt    DateTime @default(now()) @map("created_at")
  updatedAt    DateTime @updatedAt @map("updated_at")

  leads Lead[]

  @@map("users")
}

model Lead {
  id            String        @id @default(uuid())
  userId        String        @map("user_id")
  nombre        String
  telefono     String
  email         String?
  presupuesto  Decimal?      @db.Decimal(15, 2)
  zonaInteres  String?       @map("zona_interes")
  tipoPropiedad TipoPropiedad @default(OTRO) @map("tipo_propiedad")
  etapa         Etapa         @default(NEW)
  createdAt     DateTime      @default(now()) @map("created_at")
  updatedAt     DateTime      @updatedAt @map("updated_at")

  user  User   @relation(fields: [userId], references: [id])
  notas Note[]

  @@map("leads")
}

model Note {
  id         String   @id @default(uuid())
  leadId    String  @map("lead_id")
  contenido String   @db.Text
  createdAt DateTime @default(now()) @map("created_at")

  lead Lead @relation(fields: [leadId], references: [id], onDelete: Cascade)

  @@map("notas")
}

enum Rol {
  ADMIN
  USER
}

enum TipoPropiedad {
  CASA
  DEPARTAMENTO
  TERRENO
  LOCAL
  OTRO
}

enum Etapa {
  NEW
  CONTACTED
  FOLLOWING
  VISITED
  CLOSED
}
```

### 4.4 Endpoints de API REST

#### 4.4.1 Autenticación

| Método | Ruta | Descripción | Body |
|--------|------|-------------|------|
| POST | /api/auth/register | Registrar usuario | email, password, nombre |
| POST | /api/auth/login | Iniciar sesión | email, password |
| POST | /api/auth/logout | Cerrar sesión | - |
| GET | /api/auth/me | Obtener usuario actual | - |

#### 4.4.2 Leads

| Método | Ruta | Descripción | Body |
|--------|------|-------------|------|
| GET | /api/leads | Listar todos los leads | query params: etapa, search |
| GET | /api/leads/:id | Ver detalle de un lead | - |
| POST | /api/leads | Crear nuevo lead | nombre, telefono, email, presupuesto, zonaInteres, tipoPropiedad |
| PUT | /api/leads/:id | Actualizar lead | campos a actualizar |
| DELETE | /api/leads/:id | Eliminar lead | - |
| PUT | /api/leads/:id/etapa | Cambiar etapa del lead | etapa |

#### 4.4.3 Notas

| Método | Ruta | Descripción | Body |
|--------|------|-------------|------|
| GET | /api/leads/:leadId/notas | Listar notas de un lead | - |
| POST | /api/leads/:leadId/notas | Agregar nota | contenido |

#### 4.4.4 Respuestas Estandarizadas

```typescript
// Éxito
{
  "success": true,
  "data": { ... },
  "message": "Lead créé correctamente"
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "El email ya está registrado",
    "details": { ... }
  }
}
```

---

## 5. Experiencia de Usuario

### 5.1 Flujo de Navegación

```
┌─────────────────────────────────────────────────────────┐
│                    LOGIN                                │
│            (email + password)                          │
└─────────────────────┬───────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────┐
│                 DASHBOARD                               │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Pipeline Kanban (vista principal)               │   │
│  │  ┌──────┐ ┌──────┐ ┌────────┐ ┌────────┐ ┌────┐  │   │
│  │ │ Nuevo│ │Contac│ │En Segui.│ │ Visitó│ │Cierre│  │   │
│  │ │      │ │tado  │ │miento  │ │       │ │     │  │   │
│  │ └──────┘ └──────┘ └────────┘ └────────┘ └────┘  │   │
│  └─��───────────────────────────────────────────────┘   │
│                                                         │
│  [+ AGREGAR LEAD]                    [👤 Mi Perfil]      │
└─────────────────────┬───────────────────────────────────┘
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│  AGREGAR LEAD    │     │  DETALLE LEAD    │
│  (formulario)    │     │  - Datos        │
│                  │     │  - Notas        │
│  [GUARDAR]       │     │  - Cambiar etapa │
│  [CANCELAR]      │     │  [EDITAR]       │
└─────────────────┘     └─────────────────┘
```

### 5.2 Diseños de Vista

#### 5.2.1 Vista Kanban (Dashboard)

- 5 columnas horizontales (una por etapa)
- Tarjetas de lead muestran: nombre, teléfono, tipo propiedad
- Drag & drop para cambiar etapa
- Badge con contador por columna
- Botón flotante "+" para agregar lead

#### 5.2.2 Formulario de Lead

- Campos en línea (nombre, teléfono) — requerido
- Campos opcionales en segunda línea
- Selector visual para tipo de propiedad
- Botones grandes: Guardar / Cancelar

#### 5.2.3 Detalle de Lead

- Datos principales en header
- Timeline de etapa actual
- Lista de notas (más recientes arriba)
- Input para agregar nota rápidamente

### 5.3 Principios UI/UX

| Principio | Aplicación |
|----------|------------|
| Simplicidad | Una acción por pantalla |
| Velocidad | Formularios de máximo 10 campos |
| Feedback | Notifications toast en todas las acciones |
| Consistencia | Mismos colores, spacing, tipografía |
| Accesibilidad | Labels, aria, keyboard navigation |

---

## 6. Roadmap de Evolución

### 6.1 Nivel 1 — Corto Plazo (Post-MVP: Semanas 7-10)

| Feature | Prioridad | Descripción |
|---------|----------|-------------|
| Recordatorios | Alta | Notificaciones de seguimiento pendiente |
| Búsqueda | Alta | Buscar por nombre, teléfono, email |
| Filtros | Alta | Filtrar por etapa, tipo propiedad, zona |
| Etiquetas (tags) | Media | Etiquetas personalizadas por lead |

### 6.2 Nivel 2 — Medio Plazo (Meses 3-6)

| Feature | Prioridad | Descripción |
|---------|----------|-------------|
| Integración WhatsApp | Alta | Mensajes directos desde el CRM |
| Automatización | Media | Secuencias de seguimiento automáticas |
| Multi-usuario | Alta | Varios usuarios con roles |
| Permisos | Media | Admin vs usuario |

### 6.3 Nivel 3 — Largo Plazo (Meses 6-12)

| Feature | Prioridad | Descripción |
|---------|----------|-------------|
| Reportes | Alta | Dashboard analítico |
| Integración portales | Media | Conexión con MLS, Zillow, etc |
| App móvil | Media | iOS/Android |
| SaaS multi-tenant | Alta | Multi-empresa |
| API pública | Baja | Integraciones de terceros |

---

## 7. Estrategia de Negocio

### 7.1 Modelo de Monetización

| Tier | Precio | Funcionalidades |
|------|--------|-----------------|
| Starter | $0 | 1 usuario, hasta 50 leads |
| Pro | $19/mes | 1 usuario, leads ilimitados |
| Equipo | $49/mes | 5 usuarios,pipeline colaborativo |
| Enterprise | Custom | Multi-empresa, API, soporte |

### 7.2 Propuesta de Valor por Tier

| Tier | Propuesta de Valor |
|------|---------------------|
| Starter | "Prueba el CRM sin costo, organízate desde el día uno" |
| Pro | "Escala tu negocio sin límites" |
| Equipo | "Tu equipo vende más, together" |
| Enterprise | "SoluciónEnterprise para inmobiliarias" |

### 7.3 Diferenciadores

| Competidor | Diferenciador Nuestro |
|------------|----------------------|
| Salesforce | Diseñado para Real Estate, no necesitas configuración |
| HubSpot | Más simple, más barato, específico para bienes raíces |
| Pipedrive | Enfoque Kanban nativo, workflow adaptado |
| Excel/WhatsApp | Digitalización, control, seguimiento real |

### 7.4-go-to-Market Inicial

| Canal | Acción |
|------|--------|
| Directo | Demo gratuita, onboarding guiado |
| Redes | Contenido educativo para asesores |
| Partnerships | Inmobiliarias locales como early adopters |
| Productos relacionados | Arquitectos, abogados notarios |

---

## 8. Recomendaciones Técnicas

### 8.1 Decisiones de Arquitectura

| Decisión | Recomendación | Justificación |
|----------|----------------|----------------|
| DB antes que no-DB | PostgreSQL desde el MVP | Relational integrity, postura para escalamiento |
| SPA vs MPA | React SPA | UX fluida, components reutilizables |
| Auth manual | JWT + cookie | Simple,sin dependencias externas |
| Upload | Cloudinary (post-MVP) | Manejo de fotos de propiedades |

### 8.2 Patrones de Desarrollo

| Patrón | Aplicación |
|--------|------------|
| Repository | db.ts para queries encapsuladas |
| Controller | Un controller por recurso |
| Service | Lógica de negocio separada |
| Custom Hooks | Estado y lógica de UI reusable |
| Atomic Design | Moléculas, organismos en frontend |

### 8.3 Testing

| Tipo | Cobertura Mínima |
|------|-----------------|
| Unitarios | 70% del backend |
| Integración | Endpoints críticos |
| E2E | Flows principales (login, CRUD lead) |

### 8.4 Seguridad

| Medida | Implementación |
|--------|-----------------|
| Passwords | bcrypt con salt |
| SQL Injection | Prisma (ORM) |
| XSS | Sanitización, React |
| CORS | Configuración restrictiva |
| HTTPS | Siempre en producción |
| Rate Limiting | Implementar en API |

---

## 9. Métricas de Éxito (MVP)

### 9.1 Métricas de Producto

| Métrica | Target | Descripción |
|---------|--------|-------------|
| Leads creados/semana | > 10 | Engagement |
| Pipeline usage | > 80% | Adopción del Kanban |
| Notas por lead | > 2 | Seguimiento activo |
| Etapa "Cierre" | > 10% | Conversión |

### 9.2 Métricas Técnicas

| Métrica | Target | Descripción |
|---------|--------|-------------|
| Uptime | > 99% | Disponibilidad |
| Tiempo de respuesta | < 3s | Performance |
| Bugs críticos | 0 | Calidad |
| Deploys/semana | > 2 | Velocity |

---

## 10. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|-------------|
| Low engagement | Alta | Alto | Onboarding guiado, contenido educativo |
| Data migration | Media | Alto | Scripts de migración probados |
| Security breach | Baja | Muy Alto | Auditoría, HTTPS, rate limiting |
| scalability | Media | Medio | Diseño modular desde MVP |

---

## 11. Aprobaciones

| Rol | Nombre | Fecha | Firma |
|-----|--------|-------|-------|
| Product Manager | | | |
| Lead Developer | | | |
| QA Lead | | | |
| UX Designer | | | |

---

## 12. Historial de Versiones

| Versión | Fecha | Cambios | Autor |
|---------|-------|---------|-------|
| 1.0 | Abril 2026 | Versión inicial del PRD | - |

---

*Documento preparado para el desarrollo del MVP del CRM Inmobiliario.*