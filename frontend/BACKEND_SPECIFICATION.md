# Smart Appointment Manager - Backend API Specification

## Overview
This document specifies the Node.js backend API requirements for the Smart Appointment Manager React application. The backend should provide authentication, appointment management, and user management functionality.

## Technology Stack Required
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB/PostgreSQL (your choice)
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Input validation middleware (recommend: joi or express-validator)
- **Security**: bcrypt for password hashing, helmet for security headers
- **CORS**: Enable CORS for frontend integration

## Base Configuration
- **Port**: 3000 (configurable via process.env.PORT)
- **API Base URL**: `/api`
- **Environment Variables**:
  ```
  PORT=3000
  DB_CONNECTION_STRING=your_database_url
  JWT_SECRET=your_jwt_secret_key
  JWT_EXPIRES_IN=24h
  NODE_ENV=development
  ```

## API Endpoints Specification

### Authentication Routes (`/api/auth`)

#### POST `/api/auth/signup`
**Purpose**: Register a new user
**Request Body**:
```json
{
  "name": "string (required, min: 2 chars, max: 100 chars)",
  "email": "string (required, valid email format, unique)",
  "password": "string (required, min: 6 chars)"
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "user",
      "createdAt": "ISO date string"
    },
    "token": "JWT token string"
  },
  "message": "Account created successfully"
}
```
**Error Responses**:
- 400: Validation errors or email already exists
- 500: Server error

#### POST `/api/auth/login`
**Purpose**: Authenticate user
**Request Body**:
```json
{
  "email": "string (required, valid email)",
  "password": "string (required)"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "role": "string",
      "createdAt": "ISO date string"
    },
    "token": "JWT token string"
  },
  "message": "Login successful"
}
```
**Error Responses**:
- 401: Invalid credentials
- 400: Validation errors
- 500: Server error

#### POST `/api/auth/logout`
**Purpose**: Logout user (optional token blacklisting)
**Headers**: `Authorization: Bearer <token>`
**Response (200)**:
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### GET `/api/auth/me`
**Purpose**: Get current user profile
**Headers**: `Authorization: Bearer <token>`
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "string",
    "createdAt": "ISO date string"
  }
}
```
**Error Responses**:
- 401: Invalid or expired token
- 404: User not found

### Appointment Routes (`/api/appointments`)
**Note**: All routes require authentication via Bearer token

#### GET `/api/appointments`
**Purpose**: Get all appointments for the authenticated user
**Headers**: `Authorization: Bearer <token>`
**Query Parameters** (optional):
- `status`: filter by status (pending, approved, rejected, completed)
- `date`: filter by specific date (YYYY-MM-DD format)
- `limit`: number of results (default: 50)
- `page`: page number for pagination (default: 1)

**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "date": "YYYY-MM-DD",
      "time": "HH:mm",
      "clientName": "string",
      "status": "pending|approved|rejected|completed",
      "userId": "string",
      "createdAt": "ISO date string",
      "updatedAt": "ISO date string"
    }
  ]
}
```

#### GET `/api/appointments/stats`
**Purpose**: Get appointment statistics for dashboard
**Headers**: `Authorization: Bearer <token>`
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "total": 0,
    "pending": 0,
    "approved": 0,
    "rejected": 0,
    "completed": 0
  }
}
```

#### GET `/api/appointments/:id`
**Purpose**: Get specific appointment by ID
**Headers**: `Authorization: Bearer <token>`
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "date": "YYYY-MM-DD",
    "time": "HH:mm",
    "clientName": "string",
    "status": "string",
    "userId": "string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  }
}
```
**Error Responses**:
- 404: Appointment not found
- 403: Not authorized to view this appointment

#### POST `/api/appointments`
**Purpose**: Create new appointment
**Headers**: `Authorization: Bearer <token>`
**Request Body**:
```json
{
  "title": "string (required, max: 200 chars)",
  "description": "string (required, max: 1000 chars)",
  "date": "YYYY-MM-DD (required, future date)",
  "time": "HH:mm (required, valid time format)",
  "clientName": "string (required, max: 100 chars)"
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "date": "YYYY-MM-DD",
    "time": "HH:mm",
    "clientName": "string",
    "status": "pending",
    "userId": "string",
    "createdAt": "ISO date string",
    "updatedAt": "ISO date string"
  },
  "message": "Appointment created successfully"
}
```
**Error Responses**:
- 400: Validation errors or conflicting appointment time
- 401: Unauthorized

#### PUT `/api/appointments/:id`
**Purpose**: Update appointment details
**Headers**: `Authorization: Bearer <token>`
**Request Body**: (same as POST, all fields optional)
**Response (200)**: Same as GET appointment
**Error Responses**:
- 404: Appointment not found
- 403: Not authorized to update this appointment
- 400: Validation errors

#### PUT `/api/appointments/:id/status`
**Purpose**: Update appointment status (approve/reject/complete)
**Headers**: `Authorization: Bearer <token>`
**Request Body**:
```json
{
  "status": "approved|rejected|completed"
}
```
**Response (200)**: Same as GET appointment
**Error Responses**:
- 404: Appointment not found
- 403: Not authorized to update status
- 400: Invalid status

#### DELETE `/api/appointments/:id`
**Purpose**: Delete appointment
**Headers**: `Authorization: Bearer <token>`
**Response (200)**:
```json
{
  "success": true,
  "message": "Appointment deleted successfully"
}
```
**Error Responses**:
- 404: Appointment not found
- 403: Not authorized to delete this appointment

## Database Schema Requirements

### Users Collection/Table
```javascript
{
  id: ObjectId/UUID (primary key),
  name: String (required),
  email: String (required, unique, indexed),
  password: String (required, hashed with bcrypt),
  role: String (default: "user"),
  createdAt: Date,
  updatedAt: Date
}
```

### Appointments Collection/Table
```javascript
{
  id: ObjectId/UUID (primary key),
  title: String (required),
  description: String (required),
  date: Date (required),
  time: String (required),
  clientName: String (required),
  status: String (enum: ["pending", "approved", "rejected", "completed"], default: "pending"),
  userId: ObjectId/UUID (foreign key to Users, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Middleware Requirements

### Authentication Middleware
- Verify JWT token from `Authorization: Bearer <token>` header
- Extract user information and attach to request object
- Return 401 if token is missing or invalid

### Validation Middleware
- Validate request body according to schema requirements
- Sanitize inputs to prevent injection attacks
- Return structured error responses for validation failures

### Error Handling Middleware
- Catch and format all errors consistently
- Log errors for debugging
- Return appropriate HTTP status codes

## Security Requirements

### Password Security
- Hash passwords with bcrypt (minimum 10 salt rounds)
- Never return password hashes in API responses
- Implement password strength requirements

### Input Validation
- Validate all inputs on server side
- Sanitize inputs to prevent XSS and injection attacks
- Implement rate limiting for authentication endpoints

### CORS Configuration
```javascript
// Allow requests from frontend domain
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:8080",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
};
```

## Error Response Format
All errors should follow this consistent format:
```json
{
  "success": false,
  "message": "Human readable error message",
  "error": "Optional detailed error for debugging",
  "errors": [] // Array of validation errors if applicable
}
```

## Additional Implementation Notes

### JWT Token Management
- Set reasonable expiration times (24h recommended)
- Include user ID and role in JWT payload
- Implement refresh token mechanism (optional but recommended)

### Database Considerations
- Add proper indexes on frequently queried fields (email, userId, date)
- Implement soft deletes if data retention is required
- Consider pagination for large datasets

### Logging
- Log all API requests and responses
- Log authentication attempts
- Implement structured logging for production

### Testing Requirements
- Unit tests for all API endpoints
- Integration tests for authentication flow
- Validation tests for all input scenarios

This specification provides all the requirements needed to build a compatible backend for the Smart Appointment Manager frontend application.