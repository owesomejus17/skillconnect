import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import MyEnrollments from './pages/MyEnrollments'
import AdminDashboard from './pages/AdminDashboard'
import CourseForm from './pages/CourseForm'

// read the logged in user from localStorage (so login stays after page refresh)
function getSavedUser() {
  const saved = localStorage.getItem('user')
  return saved ? JSON.parse(saved) : null
}

function App() {
  const [user, setUser] = useState(getSavedUser())

  function handleLogin(loggedInUser) {
    localStorage.setItem('user', JSON.stringify(loggedInUser))
    setUser(loggedInUser)
  }

  function handleLogout() {
    localStorage.removeItem('user')
    setUser(null)
  }

  function homePage() {
    if (!user) return '/login'
    return user.role === 'ADMIN' ? '/admin' : '/courses'
  }

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />

      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to={homePage()} />} />
          <Route path="/login" element={user ? <Navigate to={homePage()} /> : <Login onLogin={handleLogin} />} />
          <Route path="/register" element={user ? <Navigate to={homePage()} /> : <Register />} />

          {/* pages for any logged in user */}
          <Route path="/courses" element={
            <ProtectedRoute user={user}><Courses /></ProtectedRoute>
          } />
          <Route path="/courses/:id" element={
            <ProtectedRoute user={user}><CourseDetails user={user} /></ProtectedRoute>
          } />

          {/* student pages */}
          <Route path="/my-enrollments" element={
            <ProtectedRoute user={user} role="STUDENT"><MyEnrollments user={user} /></ProtectedRoute>
          } />

          {/* admin pages */}
          <Route path="/admin" element={
            <ProtectedRoute user={user} role="ADMIN"><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/add-course" element={
            <ProtectedRoute user={user} role="ADMIN"><CourseForm /></ProtectedRoute>
          } />
          <Route path="/admin/edit-course/:id" element={
            <ProtectedRoute user={user} role="ADMIN"><CourseForm /></ProtectedRoute>
          } />

          <Route path="*" element={<h2 className="page-title">Page not found</h2>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
