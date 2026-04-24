# User Auth Specification

## Purpose

Gestión de autenticación de usuarios mediante JWT con cookies httpOnly. Maneja registro, login, logout y consulta de perfil del usuario actual.

## Requirements

### Requirement: User Registration

The system MUST allow new users to register with email and password. The user endpoint MUST create a new user record in the database and return a valid JWT token.

#### Scenario: Successful Registration

- GIVEN a user with valid email "new@example.com" and password "securePass123"
- WHEN the user submits a POST request to /api/auth/register
- THEN the system MUST create a new user record with the provided email
- AND the system MUST return a 201 status code with JWT token in httpOnly cookie

#### Scenario: Duplicate Email Registration

- GIVEN an existing user with email "existing@example.com"
- WHEN a new user attempts to register with the same email
- THEN the system MUST return a 400 status code with error "email already exists"
- AND no new user record MUST be created

#### Scenario: Invalid Email Format

- GIVEN a user with invalid email format "not-an-email"
- WHEN the user submits a POST request to /api/auth/register
- THEN the system MUST return a 400 status code with validation error

---

### Requirement: User Login

The system MUST authenticate existing users with their credentials. Login MUST return a JWT token in httpOnly cookie for subsequent authenticated requests.

#### Scenario: Successful Login

- GIVEN a registered user with email "user@example.com" and password "correctPassword"
- WHEN the user submits a POST request to /api/auth/login with valid credentials
- THEN the system MUST authenticate the user successfully
- AND the system MUST return a 200 status code with JWT token in httpOnly cookie

#### Scenario: Invalid Credentials

- GIVEN a registered user with email "user@example.com" but wrong password "wrongPassword"
- WHEN the user submits a POST request to /api/auth/login
- THEN the system MUST return a 401 status code with error "unauthorized"
- AND no JWT token MUST be included in the response

#### Scenario: Non-existent User

- GIVEN a user that does not exist in the system
- WHEN the user attempts to login
- THEN the system MUST return a 401 status code with error "unauthorized"

---

### Requirement: User Logout

The system MUST allow authenticated users to logout by clearing the authentication cookie.

#### Scenario: Logout

- GIVEN an authenticated user with valid JWT cookie
- WHEN the user submits a POST request to /api/auth/logout
- THEN the system MUST clear the JWT cookie
- AND the system MUST return a 200 status code

---

### Requirement: Get Current User

The system MUST return the authenticated user's profile information. This endpoint MUST require a valid JWT token.

#### Scenario: Get Authenticated User

- GIVEN an authenticated user with valid JWT token
- WHEN the user submits a GET request to /api/auth/me
- THEN the system MUST return the user's profile with id, email, and createdAt
- AND the system MUST return a 200 status code

#### Scenario: Unauthenticated Request

- GIVEN a request without JWT token or with invalid token
- WHEN the user submits a GET request to /api/auth/me
- THEN the system MUST return a 401 status code with error "unauthorized"

---

## Rollback Plan

1. If registration creates duplicate users: implement unique constraint on email column in Prisma schema
2. If JWT not invalidated on logout: set cookie maxAge to 0 instead of just clearing
3. If auth middleware fails: verify JWT verification and expiration checks