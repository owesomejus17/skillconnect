# SkillConnect – API Documentation

All APIs use JSON. Error responses always look like this:

```json
{ "message": "Course not found with id 10" }
```

| Service            | Port | Base URL                          |
|--------------------|------|-----------------------------------|
| Course Service     | 8081 | http://localhost:8081/api/courses     |
| Enrollment Service | 8082 | http://localhost:8082/api/enrollments |
| User Service       | 8083 | http://localhost:8083/api/auth        |

---

## 1. User Service (Auth)

### POST `/api/auth/register`
Registers a new **student** account.

Request:
```json
{ "name": "Ankit Verma", "email": "ankit@gmail.com", "password": "secret123" }
```
Response `201 Created`:
```json
{ "id": 2, "name": "Ankit Verma", "email": "ankit@gmail.com", "role": "STUDENT" }
```
Errors: `400` invalid fields, `409` email already registered.

### POST `/api/auth/login`
Request:
```json
{ "email": "admin@skillconnect.com", "password": "admin123" }
```
Response `200 OK`:
```json
{ "id": 1, "name": "Admin", "email": "admin@skillconnect.com", "role": "ADMIN" }
```
Errors: `400` missing fields, `401` invalid email or password.

---

## 2. Course Service

| Method | Endpoint                          | Description               | Success |
|--------|-----------------------------------|---------------------------|---------|
| GET    | `/api/courses`                    | Get all courses           | 200 |
| GET    | `/api/courses/{id}`               | Get course by id          | 200 (404 if not found) |
| GET    | `/api/courses/search?keyword=java`| Search by title/category  | 200 |
| POST   | `/api/courses`                    | Add a course (admin)      | 201 |
| PUT    | `/api/courses/{id}`               | Update a course (admin)   | 200 |
| DELETE | `/api/courses/{id}`               | Delete a course (admin)   | 200 |

Course request body (POST / PUT):
```json
{
  "title": "Java Programming Basics",
  "category": "Programming",
  "description": "Learn core Java concepts.",
  "duration": "6 weeks",
  "trainer": "Rahul Sharma",
  "fee": 2499
}
```

Validation rules: `title`, `category`, `duration`, `trainer` are required, `fee` is required and cannot be negative,
`description` max 1000 characters. Invalid data returns `400`.

Delete response:
```json
{ "message": "Course deleted successfully" }
```

---

## 3. Enrollment Service

| Method | Endpoint                                             | Description                        | Success |
|--------|------------------------------------------------------|------------------------------------|---------|
| POST   | `/api/enrollments`                                   | Enroll a student in a course       | 201 |
| GET    | `/api/enrollments/student/{studentId}`               | Get all enrollments of a student   | 200 |
| GET    | `/api/enrollments/check?studentId=2&courseId=1`      | Check if already enrolled          | 200 |

### POST `/api/enrollments`
Request:
```json
{ "studentId": 2, "courseId": 1 }
```
Response `201 Created`:
```json
{ "id": 1, "studentId": 2, "courseId": 1, "enrollmentDate": "2026-12-02", "status": "ENROLLED" }
```

How it works:
1. The Enrollment Service calls the Course Service (`GET /api/courses/{id}`) using **RestClient** to check that the course exists.
2. It checks that the student is not already enrolled in that course.
3. It saves the enrollment.

Errors:
- `400` – studentId or courseId missing
- `404` – course does not exist
- `409` – student is already enrolled in this course
- `503` – Course Service is not running

### GET `/api/enrollments/check?studentId=2&courseId=1`
```json
{ "enrolled": true }
```
