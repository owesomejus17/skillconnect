// All the backend API calls are kept in this one file.

async function request(url, options = {}) {
  let response
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    })
  } catch (error) {
    throw new Error('Unable to connect to the server. Please try again later.')
  }

  // some responses may not have a body, so read it as text first
  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch (error) {
      data = null
    }
  }

  if (!response.ok) {
    const message = data && data.message ? data.message : 'Something went wrong (error ' + response.status + ')'
    throw new Error(message)
  }

  return data
}

// ---------- Auth (User Service) ----------
export function loginUser(credentials) {
  return request('/api/auth/login', { method: 'POST', body: JSON.stringify(credentials) })
}

export function registerUser(user) {
  return request('/api/auth/register', { method: 'POST', body: JSON.stringify(user) })
}

// ---------- Courses (Course Service) ----------
export function getAllCourses() {
  return request('/api/courses')
}

export function getCourseById(id) {
  return request('/api/courses/' + id)
}

export function searchCourses(keyword) {
  return request('/api/courses/search?keyword=' + encodeURIComponent(keyword))
}

export function addCourse(course) {
  return request('/api/courses', { method: 'POST', body: JSON.stringify(course) })
}

export function updateCourse(id, course) {
  return request('/api/courses/' + id, { method: 'PUT', body: JSON.stringify(course) })
}

export function deleteCourse(id) {
  return request('/api/courses/' + id, { method: 'DELETE' })
}

// ---------- Enrollments (Enrollment Service) ----------
export function enrollInCourse(studentId, courseId) {
  return request('/api/enrollments', { method: 'POST', body: JSON.stringify({ studentId, courseId }) })
}

export function getMyEnrollments(studentId) {
  return request('/api/enrollments/student/' + studentId)
}

export function checkEnrollment(studentId, courseId) {
  return request('/api/enrollments/check?studentId=' + studentId + '&courseId=' + courseId)
}
