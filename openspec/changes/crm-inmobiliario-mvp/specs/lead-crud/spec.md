# Lead CRUD Specification

## Purpose

Gestión completa de leads (clientes potenciales inmobiliarios) incluyendo CRUD operations y cambio de etapa en el pipeline.

## Requirements

### Requirement: Create Lead

The system MUST allow authenticated users to create new leads with all required fields. Leads MUST be associated with the authenticated user.

#### Scenario: Successful Lead Creation

- GIVEN an authenticated user and valid lead data (nombre, telefono, email, presupuesto, zona, tipo_propiedad)
- WHEN the user submits a POST request to /api/leads with complete data
- THEN the system MUST create a new lead associated with the user
- AND the system MUST return a 201 status code with the created lead
- AND the lead MUST have initial stage set to "NEW"

#### Scenario: Missing Required Fields

- GIVEN an authenticated user with incomplete lead data (missing nombre)
- WHEN the user submits a POST request to /api/leads
- THEN the system MUST return a 400 status code with validation error
- AND no lead MUST be created

---

### Requirement: List Leads

The system MUST allow authenticated users to list all their leads with optional filtering. The list MUST support pagination.

#### Scenario: List All Leads

- GIVEN an authenticated user with 10 leads in the system
- WHEN the user submits a GET request to /api/leads
- THEN the system MUST return all leads belonging to that user
- AND the system MUST return a 200 status code

#### Scenario: Filter Leads by Stage

- GIVEN an authenticated user with leads in different stages
- WHEN the user submits a GET request to /api/leads?etapa=NEW
- THEN the system MUST return only leads with stage "NEW"
- AND the system MUST return a 200 status code

#### Scenario: Filter Leads by Search

- GIVEN an authenticated user with leads containing "Juan" in the name
- WHEN the user submits a GET request to /api/leads?search=Juan
- THEN the system MUST return leads matching the search term in nombre, email, or telefono
- AND the system MUST return a 200 status code

---

### Requirement: Get Lead by ID

The system MUST allow authenticated users to view a single lead's details. The lead MUST belong to the authenticated user.

#### Scenario: Get Existing Lead

- GIVEN an authenticated user with an existing lead ID
- WHEN the user submits a GET request to /api/leads/{id}
- THEN the system MUST return the lead's complete data
- AND the system MUST return a 200 status code

#### Scenario: Get Non-existent Lead

- GIVEN an authenticated user with a non-existent lead ID
- WHEN the user submits a GET request to /api/leads/{id}
- THEN the system MUST return a 404 status code with error "lead not found"

#### Scenario: Get Another User's Lead

- GIVEN an authenticated user trying to access another user's lead
- WHEN the user submits a GET request to /api/leads/{id}
- THEN the system MUST return a 404 status code (not expose ownership)

---

### Requirement: Update Lead

The system MUST allow authenticated users to update lead information. Only the lead owner MUST be able to update.

#### Scenario: Successful Lead Update

- GIVEN an authenticated user with an existing lead
- WHEN the user submits a PUT request to /api/leads/{id} with updated data
- THEN the system MUST update the lead with the new information
- AND the system MUST return a 200 status code with the updated lead
- AND updatedAt MUST be，自动设置时间戳

#### Scenario: Update Non-existent Lead

- GIVEN an authenticated user attempting to update a non-existent lead
- WHEN the user submits a PUT request to /api/leads/{id}
- THEN the system MUST return a 404 status code with error "lead not found"

---

### Requirement: Delete Lead

The system MUST allow authenticated users to delete leads. Only the lead owner MUST be able to delete.

#### Scenario: Successful Lead Deletion

- GIVEN an authenticated user with an existing lead
- WHEN the user submits a DELETE request to /api/leads/{id}
- THEN the system MUST delete the lead from the database
- AND the system MUST return a 204 status code

#### Scenario: Delete Non-existent Lead

- GIVEN an authenticated user attempting to delete a non-existent lead
- WHEN the user submits a DELETE request to /api/leads/{id}
- THEN the system MUST return a 404 status code with error "lead not found"

---

### Requirement: Change Lead Stage

The system MUST allow authenticated users to change a lead's pipeline stage. This is a shortcut for updating only the etapa field.

#### Scenario: Successful Stage Change

- GIVEN an authenticated user with an existing lead in stage "NEW"
- WHEN the user submits a PUT request to /api/leads/{id}/etapa with etapa "CONTACTED"
- THEN the system MUST update the lead's etapa to "CONTACTED"
- AND the system MUST return a 200 status code with the updated lead

#### Scenario: Invalid Stage Value

- GIVEN an authenticated user attempting to set an invalid stage
- WHEN the user submits a PUT request to /api/leads/{id}/etapa with invalid stage
- THEN the system MUST return a 400 status code with validation error
- AND the lead's stage MUST NOT change

---

## Rollback Plan

1. If lead delete orphans notes: use CASCADE delete in Prisma schema
2. If stage validation fails: add enum validation in Zod schema
3. If pagination broken: implement offset/limit defaults (page=1, limit=20)