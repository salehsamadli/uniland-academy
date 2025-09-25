# API Documentation

## Overview

The UniLand Academy API is built with NestJS and provides comprehensive functionality for an exam preparation platform.

## Base URL
- Development: `http://localhost:8087`
- Production: `https://api.uniland.az`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication with two token types:

- **Access Token**: Short-lived (15 minutes), used for API requests
- **Refresh Token**: Long-lived (7 days), used to obtain new access tokens

### Token Usage
Include the access token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Authentication Endpoints

### Login Endpoints

#### Student Login
```http
POST /api/auth/student/login
Content-Type: application/json

{
  "email": "student1@uniland.az",
  "password": "StudentPass123!"
}
```

#### Teacher Login
```http
POST /api/auth/teacher/login
Content-Type: application/json

{
  "email": "teacher1@uniland.az",
  "password": "TeacherPass123!"
}
```

#### Admin Login
```http
POST /api/auth/admin/login
Content-Type: application/json

{
  "email": "admin@uniland.az",
  "password": "AdminPassword123!"
}
```

#### Response Format
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "email": "user@uniland.az",
    "role": "STUDENT",
    "name": "John",
    "surname": "Doe"
  }
}
```

### Token Refresh
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

## User Management

### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer <access_token>
```

## Lessons

### Get Published Lessons
```http
GET /api/lessons?page=1&limit=10
```

#### Response
```json
{
  "lessons": [
    {
      "id": "lesson_id",
      "title": "Riyaziyyat: Funksialar",
      "description": "Funksialar və onların xassələri",
      "videoUrl": "https://youtube.com/watch?v=example",
      "isPublished": true,
      "createdAt": "2025-01-26T10:00:00.000Z",
      "teacher": {
        "name": "Ayşe",
        "surname": "Məmmədova"
      }
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10,
  "totalPages": 3
}
```

## Exams

### Get Available Exams
```http
GET /api/exams
```

### Start Exam
```http
POST /api/exams/{examId}/start
Authorization: Bearer <access_token>
```

#### Response
```json
{
  "attemptId": "attempt_id",
  "exam": {
    "id": "exam_id",
    "title": "Riyaziyyat İmtahanı - Yanvar 2025",
    "duration": 60,
    "questions": [
      {
        "id": "question_id",
        "question": "2 + 2 nəyə bərabərdir?",
        "options": ["3", "4", "5", "6"],
        "points": 1
      }
    ]
  }
}
```

### Submit Exam
```http
POST /api/exams/{examId}/submit
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "question_id_1": "4",
  "question_id_2": "±3"
}
```

## Payments

### Get Packages
```http
GET /api/payments/packages
```

#### Response
```json
[
  {
    "id": "basic",
    "name": "Əsas Paket",
    "description": "Əsas dərslərə çıxış",
    "price": 29.99,
    "currency": "AZN",
    "duration": 30,
    "features": [
      "Əsas dərslər",
      "Test imtahanları",
      "Email dəstəyi"
    ]
  }
]
```

### Create Checkout (Mock)
```http
POST /api/payments/checkout
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "packageId": "basic"
}
```

## Admin Endpoints

### Get KPIs
```http
GET /api/admin/kpis
Authorization: Bearer <access_token>
```

#### Response
```json
{
  "totalUsers": 125,
  "totalLessons": 45,
  "totalExams": 12,
  "totalSubscriptions": 89,
  "usersByRole": {
    "ADMIN": 2,
    "TEACHER": 8,
    "STUDENT": 115
  }
}
```

### Get Announcements
```http
GET /api/admin/announcements
Authorization: Bearer <access_token>
```

### Create Announcement
```http
POST /api/admin/announcements
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Yeni İmtahan",
  "content": "Fevral ayında yeni imtahan keçiriləcək",
  "priority": 1
}
```

## Error Handling

### Error Response Format
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

## Rate Limiting

API requests are rate-limited to prevent abuse:
- **General endpoints**: 100 requests per minute
- **Authentication endpoints**: 10 requests per minute
- **File upload endpoints**: 20 requests per minute

## Interactive Documentation

Swagger documentation is available at:
- Development: http://localhost:8087/api/docs
- Production: https://api.uniland.az/api/docs

The Swagger interface allows you to:
- Explore all endpoints
- Test API calls directly
- View request/response schemas
- Authenticate and test protected endpoints

## SDK and Examples

### JavaScript/TypeScript
```typescript
const API_BASE = 'http://localhost:8087';

class UnilandAPI {
  private accessToken: string | null = null;

  async login(email: string, password: string, role: 'student' | 'teacher' | 'admin') {
    const response = await fetch(`${API_BASE}/api/auth/${role}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    this.accessToken = data.accessToken;
    return data;
  }

  async getLessons(page = 1, limit = 10) {
    const response = await fetch(`${API_BASE}/api/lessons?page=${page}&limit=${limit}`);
    return response.json();
  }

  async startExam(examId: string) {
    const response = await fetch(`${API_BASE}/api/exams/${examId}/start`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json'
      }
    });
    return response.json();
  }
}
```

### cURL Examples

#### Login
```bash
curl -X POST http://localhost:8087/api/auth/student/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@uniland.az","password":"StudentPass123!"}'
```

#### Get Lessons
```bash
curl -X GET "http://localhost:8087/api/lessons?page=1&limit=5"
```

#### Start Exam
```bash
curl -X POST http://localhost:8087/api/exams/exam_id/start \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```