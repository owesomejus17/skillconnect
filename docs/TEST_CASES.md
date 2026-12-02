# SkillConnect – Test Cases

## 1. Backend Unit / API Tests (JUnit 5 + Mockito)

Run tests inside each service folder with:

```bash
mvn test
```

### Course Service – 10 tests

| # | Test class | Test | Expected | Result |
|---|-----------|------|----------|--------|
| 1 | CourseControllerTest | `createCourse_shouldReturn201` – POST valid course | 201 Created, course returned with id | Pass |
| 2 | CourseControllerTest | `createCourse_withMissingFields_shouldReturn400` – POST empty fields / negative fee | 400 Bad Request with message | Pass |
| 3 | CourseControllerTest | `getCourseById_shouldReturnCourse` – GET /api/courses/5 | 200 OK with course data | Pass |
| 4 | CourseControllerTest | `getCourseById_whenMissing_shouldReturn404` | 404 Not Found | Pass |
| 5 | CourseControllerTest | `getAllCourses_shouldReturnList` | 200 OK, list of 2 courses | Pass |
| 6 | CourseServiceTest | `addCourse_shouldSaveCourse` | Course saved through repository | Pass |
| 7 | CourseServiceTest | `getCourseById_shouldReturnCourse_whenFound` | Course returned | Pass |
| 8 | CourseServiceTest | `getCourseById_shouldThrowException_whenNotFound` | ResourceNotFoundException | Pass |
| 9 | CourseServiceTest | `updateCourse_shouldChangeFields` | Fields updated | Pass |
| 10 | CourseServiceTest | `searchCourses_shouldSearchByTitleOrCategory` | Matching courses returned | Pass |

### Enrollment Service – 8 tests

| # | Test class | Test | Expected | Result |
|---|-----------|------|----------|--------|
| 1 | EnrollmentControllerTest | `enroll_shouldReturn201` | 201 Created, status ENROLLED | Pass |
| 2 | EnrollmentControllerTest | `enroll_twice_shouldReturn409` | 409 Conflict | Pass |
| 3 | EnrollmentControllerTest | `enroll_withoutCourseId_shouldReturn400` | 400 "Course id is required" | Pass |
| 4 | EnrollmentControllerTest | `getEnrollmentsByStudent_shouldReturnList` | 200 OK with list | Pass |
| 5 | EnrollmentServiceTest | `enrollStudent_shouldSaveEnrollment` (successful enrollment) | Enrollment saved with today's date | Pass |
| 6 | EnrollmentServiceTest | `enrollStudent_shouldFail_whenAlreadyEnrolled` | AlreadyEnrolledException, nothing saved | Pass |
| 7 | EnrollmentServiceTest | `enrollStudent_shouldFail_whenCourseDoesNotExist` (Course Service says 404) | ResourceNotFoundException | Pass |
| 8 | EnrollmentServiceTest | `getEnrollmentsByStudent_shouldReturnList` | 2 enrollments | Pass |

### User Service – 10 tests

| # | Test class | Test | Expected | Result |
|---|-----------|------|----------|--------|
| 1 | AuthControllerTest | `login_withValidCredentials_shouldReturn200` (successful login) | 200 OK, role returned, no password | Pass |
| 2 | AuthControllerTest | `login_withWrongPassword_shouldReturn401` (unsuccessful login) | 401 Unauthorized | Pass |
| 3 | AuthControllerTest | `register_shouldReturn201` | 201 Created, role STUDENT | Pass |
| 4 | AuthControllerTest | `register_withInvalidEmail_shouldReturn400` | 400 "Please enter a valid email" | Pass |
| 5 | AuthControllerTest | `register_withShortPassword_shouldReturn400` | 400 "Password must be at least 6 characters" | Pass |
| 6 | UserServiceTest | `register_shouldCreateStudent` | Saved with lowercase email, role STUDENT | Pass |
| 7 | UserServiceTest | `register_shouldFail_whenEmailAlreadyExists` | EmailAlreadyExistsException | Pass |
| 8 | UserServiceTest | `login_shouldSucceed_withCorrectPassword` | User returned | Pass |
| 9 | UserServiceTest | `login_shouldFail_withWrongPassword` | InvalidCredentialsException | Pass |
| 10 | UserServiceTest | `login_shouldFail_whenUserNotFound` | InvalidCredentialsException | Pass |

**Total: 28 tests – 28 passed, 0 failed.**

---

## 2. Manual Frontend Test Cases

| # | Page | Steps | Expected Result |
|---|------|-------|-----------------|
| 1 | Register | Submit the form with all fields empty | Error under each field |
| 2 | Register | Enter email `abc` | "Please enter a valid email" |
| 3 | Register | Password `123` | "Password must be at least 6 characters" |
| 4 | Register | Confirm password different | "Passwords do not match" |
| 5 | Register | Valid details | Redirected to login with success message |
| 6 | Register | Register again with same email | "Email is already registered" |
| 7 | Login | Wrong password | "Invalid email or password" |
| 8 | Login | Correct student login | Redirected to Courses page |
| 9 | Login | Admin login | Redirected to Admin Dashboard |
| 10 | Courses | Search "web" | Only Web Development courses shown |
| 11 | Course Details | Click "Enroll Now" | Success message, button changes to "Already Enrolled" |
| 12 | My Enrollments | Open page after enrolling | Enrolled course listed with date and status |
| 13 | Admin – Add Course | Submit empty form | Validation errors shown |
| 14 | Admin – Add Course | Fill valid data | Redirected to dashboard, "Course added successfully" |
| 15 | Admin – Edit Course | Change fee and save | "Course updated successfully", new fee shown |
| 16 | Admin – Delete | Click delete and confirm | Course removed from table |
| 17 | Access control | Student opens `/admin` in URL | Redirected to Courses page |
| 18 | Access control | Logged out user opens `/courses` | Redirected to Login page |
