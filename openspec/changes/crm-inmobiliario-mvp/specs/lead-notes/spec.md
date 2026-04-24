# Lead Notes Specification

## Purpose

Sistema de notas para registrar interacciones y comentarios asociados a cada lead. Permite mantener un historial cronológico de comunicaciones.

## Requirements

### Requirement: List Lead Notes

The system MUST allow authenticated users to list all notes associated with a specific lead. Notes MUST be returned in chronological order (newest first).

#### Scenario: List Notes for Lead

- GIVEN an authenticated user with a lead that has 5 notes
- WHEN the user submits a GET request to /api/leads/{leadId}/notas
- THEN the system MUST return all notes for that lead
- AND the notes MUST be ordered by createdAt descending (newest first)
- AND each note MUST contain id, contenido, createdAt
- AND the system MUST return a 200 status code

#### Scenario: Lead Has No Notes

- GIVEN an authenticated user with a lead that has no notes
- WHEN the user submits a GET request to /api/leads/{leadId}/notas
- THEN the system MUST return an empty array
- AND the system MUST return a 200 status code

#### Scenario: Get Notes for Non-existent Lead

- GIVEN an authenticated user requesting notes for a non-existent lead
- WHEN the user submits a GET request to /api/leads/{leadId}/notas
- THEN the system MUST return a 404 status code with error "lead not found"

---

### Requirement: Create Lead Note

The system MUST allow authenticated users to create notes for a specific lead. The note MUST be associated with both the lead and the user who created it.

#### Scenario: Successful Note Creation

- GIVEN an authenticated user with an existing lead and note content "Llamada de seguimiento"
- WHEN the user submits a POST request to /api/leads/{leadId}/notas with note content
- THEN the system MUST create a new note associated with that lead
- AND the note MUST be associated with the authenticated user (createdBy)
- AND the system MUST return a 201 status code with the created note
- AND the note MUST include createdAt timestamp

#### Scenario: Create Note with Empty Content

- GIVEN an authenticated user attempting to create a note with empty content
- WHEN the user submits a POST request to /api/leads/{leadId}/notas with empty contenido
- THEN the system MUST return a 400 status code with validation error
- AND no note MUST be created

#### Scenario: Create Note for Non-existent Lead

- GIVEN an authenticated user attempting to create a note for a non-existent lead
- WHEN the user submits a POST request to /api/leads/{leadId}/notas
- THEN the system MUST return a 404 status code with error "lead not found"

---

### Requirement: Note Metadata

Notes MUST include metadata for proper display in the UI: createdAt timestamp and createdBy user reference.

#### Note Structure

Each note MUST contain:
- `id`: unique identifier
- `contenido`: the note text content
- `createdAt`: ISO 8601 timestamp of creation
- `leadId`: reference to the associated lead
- `userId`: reference to the user who created the note

---

## Rollback Plan

1. If notes orphaned on lead delete: use CASCADE delete in Prisma schema
2. If note creation fails: verify user association and lead ownership
3. If notes order wrong: add ORDER BY createdAt DESC in Prisma query