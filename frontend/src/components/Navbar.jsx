import { Link, NavLink, useNavigate } from 'react-router-dom'

function Navbar({ user, onLogout }) {
  const navigate = useNavigate()

  function logout() {
    onLogout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">SkillConnect</Link>

      {user && (
        <div className="nav-links">
          <NavLink to="/courses">Courses</NavLink>

          {user.role === 'STUDENT' && <NavLink to="/my-enrollments">My Enrollments</NavLink>}
          {user.role === 'ADMIN' && <NavLink to="/admin">Admin Dashboard</NavLink>}

          <span className="nav-user">Hi, {user.name} ({user.role.toLowerCase()})</span>
          <button className="btn btn-small btn-light" onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
