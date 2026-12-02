import { Link } from 'react-router-dom'

function CourseCard({ course }) {
  return (
    <div className="card">
      <span className="badge">{course.category}</span>
      <h3>{course.title}</h3>
      <p className="muted">By {course.trainer}</p>
      <p className="muted">Duration: {course.duration}</p>
      <div className="card-footer">
        <span className="fee">₹{course.fee}</span>
        <Link to={'/courses/' + course.id} className="btn btn-small">View Details</Link>
      </div>
    </div>
  )
}

export default CourseCard
