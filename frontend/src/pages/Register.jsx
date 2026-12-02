import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api'
import Message from '../components/Message'

function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const newErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!form.name.trim()) newErrors.name = 'Name is required'

    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!emailPattern.test(form.email)) newErrors.email = 'Please enter a valid email'

    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters'

    if (form.confirmPassword !== form.password) newErrors.confirmPassword = 'Passwords do not match'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!validate()) return

    setLoading(true)
    try {
      await registerUser({ name: form.name, email: form.email, password: form.password })
      navigate('/login', { state: { message: 'Registration successful! Please login.' } })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="form-box">
      <h2>Student Registration</h2>
      <p className="muted">Create an account to start learning.</p>

      <Message type="error" text={error} />

      <form onSubmit={handleSubmit} noValidate>
        <label>Full Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
        {errors.name && <p className="field-error">{errors.name}</p>}

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        {errors.email && <p className="field-error">{errors.email}</p>}

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
        {errors.password && <p className="field-error">{errors.password}</p>}

        <label>Confirm Password</label>
        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Type password again" />
        {errors.confirmPassword && <p className="field-error">{errors.confirmPassword}</p>}

        <button type="submit" className="btn btn-full" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p className="form-footer">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default Register
