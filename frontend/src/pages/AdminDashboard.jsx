import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { deleteCourse, getAllCourses } from '../api'
import Message from '../components/Message'

function AdminDashboard() {
  const location = useLocation()

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  // message coming from the add / edit course page
  const [success, setSuccess] = useState(location.state ? location.state.message : '')

  useEffect(() => {
    loadCourses()
  }, [])

  async function loadCourses() {
    try {
      const data = await getAllCourses()
      setCourses(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(course) {
    if (!window.confirm('Are you sure you want to delete "' + course.title + '"?')) return

    setError('')
    setSuccess('')
    try {
      await deleteCourse(course.id)
      setCourses(courses.filter((c) => c.id !== course.id))
      setSuccess('Course "' + course.title + '" deleted successfully')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Admin Dashboard</h2>
        <Link to="/admin/add-course" className="btn">+ Add New Course</Link>
      </div>

      <p className="muted">Total courses: {courses.length}</p>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {loading ? (
        <p className="muted">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="muted">No courses added yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Trainer</th>
              <th>Duration</th>
              <th>Fee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.title}</td>
                <td>{course.category}</td>
                <td>{course.trainer}</td>
                <td>{course.duration}</td>
                <td>₹{course.fee}</td>
                <td className="actions">
                  <Link to={'/admin/edit-course/' + course.id} className="btn btn-small">Edit</Link>
                  <button className="btn btn-small btn-red" onClick={() => handleDelete(course)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default AdminDashboard
