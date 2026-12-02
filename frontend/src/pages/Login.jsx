import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginUser } from '../api'
import Message from '../components/Message'

function Login({ onLogin }) {
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // message passed from the register page
  const successMessage = location.state ? location.state.message : ''

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const newErrors = {}
    if (!form.email.trim()) newErrors.email = 'Email is required'
    if (!form.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!validate()) return

    setLoading(true)
    try {
      const user = await loginUser(form)
      onLogin(user)
      navigate(user.role === 'ADMIN' ? '/admin' : '/courses')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-box">
      <h2>Login</h2>
      <p className="muted">Welcome back! Please login to continue.</p>

      <Message type="success" text={successMessage} />
      <Message type="error" text={error} />

      <form onSubmit={handleSubmit} noValidate>
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        {errors.email && <p className="field-error">{errors.email}</p>}

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Your password" />
        {errors.password && <p className="field-error">{errors.password}</p>}

        <button type="submit" className="btn btn-full" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="form-footer">
        New student? <Link to="/register">Create an account</Link>
      </p>
    </div>
  )
}

export default Login
