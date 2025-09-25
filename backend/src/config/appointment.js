{
    "openapi": "3.0.0",
    "components": {
        "securitySchemes": {
            "bearerAuth": {
                "type": "http",
                "scheme": "bearer",
                "bearerFormat": "JWT"
            }
        }
    },
    "paths": {
        "/appointments": {
            "get": {
                "summary": "Get all appointments",
                "tags": ["Appointments"],
                "security": [{ "bearerAuth": [] }],
                "responses": {
                    "200": { "description": "List of appointments" }
                }
            },
            "post": {
                "summary": "Create a new appointment",
                "tags": ["Appointments"],
                "security": [{ "bearerAuth": [] }],
                "requestBody": {
                    "required": true,
                    "content": {
                        "application/json": {
                            "schema": {
                                "type": "object",
                                "properties": {
                                    "userId": { "type": "integer" },
                                    "doctorId": { "type": "integer" },
                                    "title": { "type": "string" },
                                    "description": { "type": "string" },
                                    "startsAt": { "type": "string", "format": "date-time" },
                                    "durationMinutes": { "type": "integer", "default": 30 },
                                    "status": { "type": "string", "enum": ["Scheduled", "Completed", "Canceled"], "default": "Scheduled" },
                                    "remindersSent": { "type": "integer", "default": 0 }
                                },
                                "required": ["userId", "doctorId", "title", "startsAt"]
                            }
                        }
                    }
                },
                "responses": {
                    "201": { "description": "Appointment created successfully" }
                }
            }
        },
        "/appointments/{id}": {
            "get": {
                "summary": "Get appointment by ID",
                "tags": ["Appointments"],
                "security": [{ "bearerAuth": [] }],
                "parameters": [
                    {
                        "in": "path",
                        "name": "id",
                        "schema": { "type": "integer" },
                        "required": true
                    }
                ],
                "responses": {
                    "200": { "description": "Appointment details" },
                    "404": { "description": "Appointment not found" }
                }
            },
            "delete": {
                "summary": "Delete appointment by ID",
                "tags": ["Appointments"],
                "security": [{ "bearerAuth": [] }],
                "parameters": [
                    {
                        "in": "path",
                        "name": "id",
                        "schema": { "type": "integer" },
                        "required": true
                    }
                ],
                "responses": {
                    "200": { "description": "Appointment deleted" },
                    "404": { "description": "Appointment not found" }
                }
            }
        }
    }
}
