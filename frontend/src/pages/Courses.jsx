import { useEffect, useState } from 'react'
import { getAllCourses, searchCourses } from '../api'
import CourseCard from '../components/CourseCard'
import Message from '../components/Message'

function Courses() {
  const [courses, setCourses] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadCourses()
  }, [])

  async function loadCourses() {
    setLoading(true)
    setError('')
    try {
      const data = await getAllCourses()
      setCourses(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await searchCourses(keyword)
      setCourses(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function clearSearch() {
    setKeyword('')
    loadCourses()
  }

  return (
    <div>
      <h2 className="page-title">Available Courses</h2>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search by course name or category..."
        />
        <button type="submit" className="btn">Search</button>
        <button type="button" className="btn btn-grey" onClick={clearSearch}>Clear</button>
      </form>

      <Message type="error" text={error} />

      {loading ? (
        <p className="muted">Loading courses...</p>
      ) : courses.length === 0 ? (
        <p className="muted">No courses found.</p>
      ) : (
        <div className="course-grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Courses
