# Kanban Pipeline Specification

## Purpose

Pipeline visual de 5 etapas para gestionar el flujo de leads inmobiliarios. Vista Kanban con drag & drop para mover leads entre etapas.

## Requirements

### Requirement: Get Kanban Data

The system MUST return all leads grouped by pipeline stage for the Kanban board visualization. Each stage MUST include count and leads list.

#### Scenario: Get Kanban Board Data

- GIVEN an authenticated user with leads in various stages
- WHEN the user submits a GET request to /api/leads/kanban
- THEN the system MUST return a response with 5 stage arrays: NEW, CONTACTED, FOLLOWING, VISITED, CLOSED
- AND each stage MUST contain an array of leads in that stage
- AND each stage MUST include a count property with the number of leads
- AND the system MUST return a 200 status code

#### Scenario: Empty Stage

- GIVEN an authenticated user with no leads in a specific stage
- WHEN the user submits a GET request to /api/leads/kanban
- THEN the stage MUST have an empty leads array
- AND the count MUST be 0

---

### Requirement: Move Lead Between Stages

The system MUST allow authenticated users to move a lead from one stage to another via API. This endpoint MUST validate stage transitions.

#### Scenario: Move Lead to Next Stage

- GIVEN an authenticated user with a lead in stage "NEW"
- WHEN the user submits a PUT request to /api/leads/{id}/mover with etapa "CONTACTED"
- THEN the system MUST update the lead's etapa to "CONTACTED"
- AND the system MUST return a 200 status code with the updated lead
- AND the updatedAt timestamp MUST be updated

#### Scenario: Move Lead to Same Stage

- GIVEN an authenticated user with a lead in stage "NEW"
- WHEN the user submits a PUT request to /api/leads/{id}/mover with etapa "NEW"
- THEN the system MUST return a 200 status code (no-op, no error)
- AND the lead's updatedAt MAY be updated

#### Scenario: Move Non-existent Lead

- GIVEN an authenticated user attempting to move a non-existent lead
- WHEN the user submits a PUT request to /api/leads/{id}/mover
- THEN the system MUST return a 404 status code with error "lead not found"

---

### Requirement: Kanban Stage Configuration

The system MUST define 5 fixed pipeline stages with specific colors for UI rendering.

#### Stage Definitions

| Stage ID | Stage Name | Color (UI) |
|---------|------------|------------|
| NEW | Nuevo lead | #6366F1 |
| CONTACTED | Contactado | #8B5CF6 |
| FOLLOWING | En seguimiento | #F59E0B |
| VISITED | Visitó propiedad | #10B981 |
| CLOSED | Cierre | #059421 |

---

### Requirement: Drag and Drop UI Support

The frontend MUST support dragging leads between columns and updating the database after drop. The UI MUST provide optimistic updates.

#### Scenario: Drag Lead to New Column

- GIVEN a user viewing the Kanban board with a lead in "NEW" column
- WHEN the user drags the lead card to "CONTACTED" column and drops it
- THEN the UI MUST immediately show the lead in the new column (optimistic)
- AND the system MUST send a PUT request to /api/leads/{id}/mover
- AND if the request fails, the UI MUST revert the lead to the original column

---

## Rollback Plan

1. If kanban fetch fails: implement fallback to individual /api/leads with etapa filter
2. If drag-drop fails to sync: implement manual "Cambiar etapa" button as fallback
3. If stage order inconsistent: add position/index field to leads table