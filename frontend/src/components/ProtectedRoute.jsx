import { Navigate } from 'react-router-dom'

// Shows the page only if the user is logged in (and has the right role, if one is given)
function ProtectedRoute({ user, role, children }) {
  if (!user) {
    return <Navigate to="/login" />
  }

  if (role && user.role !== role) {
    return <Navigate to="/courses" />
  }

  return children
}

export default ProtectedRoute
