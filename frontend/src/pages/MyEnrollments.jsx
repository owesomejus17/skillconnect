import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllCourses, getMyEnrollments } from '../api'
import Message from '../components/Message'

function MyEnrollments({ user }) {
  const [enrollments, setEnrollments] = useState([])
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        // enrollments only have courseId, so we also load courses to show the names
        const enrollmentData = await getMyEnrollments(user.id)
        const courseData = await getAllCourses()
        setEnrollments(enrollmentData)
        setCourses(courseData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [user])

  function findCourse(courseId) {
    return courses.find((c) => c.id === courseId)
  }

  if (loading) return <p className="muted">Loading your enrollments...</p>

  return (
    <div>
      <h2 className="page-title">My Enrollments</h2>
      <Message type="error" text={error} />

      {enrollments.length === 0 && !error ? (
        <p className="muted">
          You have not enrolled in any course yet. <Link to="/courses">Browse courses</Link>
        </p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Course</th>
              <th>Category</th>
              <th>Trainer</th>
              <th>Enrolled On</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment, index) => {
              const course = findCourse(enrollment.courseId)
              return (
                <tr key={enrollment.id}>
                  <td>{index + 1}</td>
                  <td>
                    {course
                      ? <Link to={'/courses/' + course.id}>{course.title}</Link>
                      : <span className="muted">Course removed</span>}
                  </td>
                  <td>{course ? course.category : '-'}</td>
                  <td>{course ? course.trainer : '-'}</td>
                  <td>{enrollment.enrollmentDate}</td>
                  <td><span className="status">{enrollment.status}</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default MyEnrollments
