# SkillConnect – Online Course Registration Platform

SkillConnect is a simple full-stack web application where **students** can view training courses and enroll in them,
and **admins** can add, update, delete and view courses.

It is built with a **React** frontend and **Spring Boot microservices** for the backend, with **MySQL** as the database.

---

## Tech Stack

| Layer     | Technology |
|-----------|------------|
| Frontend  | React JS, React Router, basic CSS |
| Backend   | Java 17, Spring Boot, Spring Data JPA, REST APIs |
| Database  | MySQL |
| Testing   | JUnit 5, Mockito |

## Architecture

```
                 React Frontend (port 5173)
                           |
        ----------------------------------------
        |                  |                   |
  User Service       Course Service     Enrollment Service
   (port 8083)        (port 8081)  <----  (port 8082)
        |                  |        REST      |
        ----------------- MySQL (skillconnect_db) ----
```

- **User Service** – registration, login, STUDENT / ADMIN roles
- **Course Service** – add, update, delete, get all, get by id, search courses
- **Enrollment Service** – enroll a student, get enrollments of a student, check if already enrolled.
  Before enrolling, it calls the Course Service using **RestClient** to check that the course exists.

During development, the React app uses the Vite dev-server proxy (`vite.config.js`) to send each `/api/...` call to the correct service.

## Project Structure

```
capstone_project/
├── backend/
│   ├── course-service/        # port 8081
│   ├── enrollment-service/    # port 8082
│   └── user-service/          # port 8083
├── frontend/                  # React app (port 5173)
│   └── src/
│       ├── components/        # Navbar, CourseCard, Message, ProtectedRoute
│       ├── pages/             # Login, Register, Courses, CourseDetails, MyEnrollments, AdminDashboard, CourseForm
│       ├── api.js             # all API calls
│       └── App.jsx            # routes
├── database/skillconnect.sql  # database script + sample data
└── docs/
    ├── API.md                 # API documentation
    └── TEST_CASES.md          # test cases and results
```

Each service follows the same simple layered structure:
`controller` → `service` → `repository` → `model` (+ `exception` for error handling).

---

## Features

**Student**
- Register and login
- View all available courses
- Search courses by name or category
- View course details
- Enroll in a course (can't enroll twice)
- View "My Enrollments"

**Admin**
- Login
- Add a course
- Update a course
- Delete a course
- View all courses in a dashboard

**Other**
- Form validation on both frontend and backend
- Clear success and error messages
- Role-based pages (students can't open admin pages)
- Passwords are stored as SHA-256 hashes, not plain text

---

## How to Run

### Prerequisites
- Java 17 or above
- Maven
- Node.js (v18 or above)
- MySQL 8

### 1. Database
Start MySQL, then run the script (this also adds some sample courses):

```bash
mysql -u root -p < database/skillconnect.sql
```

> The services connect with user `root` and the password from the `DB_PASSWORD` environment variable
> (default is `root`). You can change this in each service's `src/main/resources/application.properties`.

### 2. Backend (open 3 terminals)

```bash
# Windows PowerShell: $env:DB_PASSWORD="your_password"
# Linux / Mac:        export DB_PASSWORD=your_password

cd backend/course-service
mvn spring-boot:run
```
```bash
cd backend/enrollment-service
mvn spring-boot:run
```
```bash
cd backend/user-service
mvn spring-boot:run
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in the browser.

### Default Admin Login
| Email | Password |
|-------|----------|
| admin@skillconnect.com | admin123 |

Students can create their own account from the Register page.

---

## User Flow

**Student:** Register / Login → View Courses → Search Course → View Details → Enroll → View My Enrollments

**Admin:** Login → Admin Dashboard → Add Course → Update Course → Delete Course → View Courses

---

## API Summary

| Service | Method | Endpoint |
|---------|--------|----------|
| User | POST | `/api/auth/register` |
| User | POST | `/api/auth/login` |
| Course | GET | `/api/courses` |
| Course | GET | `/api/courses/{id}` |
| Course | GET | `/api/courses/search?keyword=` |
| Course | POST | `/api/courses` |
| Course | PUT | `/api/courses/{id}` |
| Course | DELETE | `/api/courses/{id}` |
| Enrollment | POST | `/api/enrollments` |
| Enrollment | GET | `/api/enrollments/student/{studentId}` |
| Enrollment | GET | `/api/enrollments/check?studentId=&courseId=` |

Full details with request/response examples: [docs/API.md](docs/API.md)

---

## Testing

Backend tests are written with **JUnit 5** and **Mockito**. Run them in each service folder:

```bash
mvn test
```

| Service | Tests | Result |
|---------|-------|--------|
| Course Service | 10 | All passed |
| Enrollment Service | 8 | All passed |
| User Service | 10 | All passed |

They cover course creation and retrieval, successful enrollment, duplicate enrollment,
successful and unsuccessful login, and validation of form fields.
See [docs/TEST_CASES.md](docs/TEST_CASES.md) for the full list and the manual frontend test cases.

---

## Screenshots

### Login & Register

| Login | Student Registration |
|-------|----------------------|
| ![Login](screenshots/01-login.png) | ![Register](screenshots/02-register.png) |

### Student

**Course List** – browse and search all available courses

![Course List](screenshots/03-course-list.png)

| Course Details | My Enrollments |
|----------------|----------------|
| ![Course Details](screenshots/04-course-details.png) | ![My Enrollments](screenshots/05-my-enrollments.png) |

### Admin

| Admin Dashboard | Add New Course |
|-----------------|----------------|
| ![Admin Dashboard](screenshots/06-admin-dashboard.png) | ![Add Course](screenshots/07-course-form.png) |

---

## Future Improvements
- JWT based authentication
- Spring Cloud Gateway as a single entry point for all services
- Pagination for the course list
- Course images and ratings
