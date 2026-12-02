import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { checkEnrollment, enrollInCourse, getCourseById } from '../api'
import Message from '../components/Message'

function CourseDetails({ user }) {
  const { id } = useParams()

  const [course, setCourse] = useState(null)
  const [enrolled, setEnrolled] = useState(false)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    async function loadCourse() {
      try {
        const data = await getCourseById(id)
        setCourse(data)

        if (user.role === 'STUDENT') {
          const result = await checkEnrollment(user.id, id)
          setEnrolled(result.enrolled)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadCourse()
  }, [id, user])

  async function handleEnroll() {
    setError('')
    setSuccess('')
    setEnrolling(true)
    try {
      await enrollInCourse(user.id, course.id)
      setEnrolled(true)
      setSuccess('You have successfully enrolled in ' + course.title + '!')
    } catch (err) {
      setError(err.message)
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) return <p className="muted">Loading course...</p>

  if (!course) {
    return (
      <div>
        <Message type="error" text={error} />
        <Link to="/courses">&larr; Back to courses</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/courses" className="back-link">&larr; Back to courses</Link>

      <div className="details-box">
        <span className="badge">{course.category}</span>
        <h2>{course.title}</h2>
        <p>{course.description || 'No description available.'}</p>

        <table className="info-table">
          <tbody>
            <tr><td>Trainer</td><td>{course.trainer}</td></tr>
            <tr><td>Duration</td><td>{course.duration}</td></tr>
            <tr><td>Fee</td><td>₹{course.fee}</td></tr>
          </tbody>
        </table>

        <Message type="success" text={success} />
        <Message type="error" text={error} />

        {user.role === 'STUDENT' && (
          enrolled ? (
            <button className="btn btn-green" disabled>Already Enrolled</button>
          ) : (
            <button className="btn" onClick={handleEnroll} disabled={enrolling}>
              {enrolling ? 'Enrolling...' : 'Enroll Now'}
            </button>
          )
        )}

        {user.role === 'ADMIN' && (
          <Link to={'/admin/edit-course/' + course.id} className="btn">Edit Course</Link>
        )}
      </div>
    </div>
  )
}

export default CourseDetails
