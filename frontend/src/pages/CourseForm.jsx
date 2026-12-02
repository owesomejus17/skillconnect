import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { addCourse, getCourseById, updateCourse } from '../api'
import Message from '../components/Message'

const emptyCourse = {
  title: '',
  category: '',
  description: '',
  duration: '',
  trainer: '',
  fee: ''
}

// Same form is used for adding and editing a course
function CourseForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditMode = Boolean(id)

  const [form, setForm] = useState(emptyCourse)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // in edit mode, load the existing course into the form
  useEffect(() => {
    if (!isEditMode) return

    getCourseById(id)
      .then((course) => setForm({ ...course, description: course.description || '' }))
      .catch((err) => setError(err.message))
  }, [id, isEditMode])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    const newErrors = {}
    if (!form.title.trim()) newErrors.title = 'Title is required'
    if (!form.category.trim()) newErrors.category = 'Category is required'
    if (!form.duration.trim()) newErrors.duration = 'Duration is required'
    if (!form.trainer.trim()) newErrors.trainer = 'Trainer name is required'

    if (form.fee === '' || form.fee === null) newErrors.fee = 'Fee is required'
    else if (Number(form.fee) < 0) newErrors.fee = 'Fee cannot be negative'

    if (form.description.length > 1000) newErrors.description = 'Description can have at most 1000 characters'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!validate()) return

    const courseData = { ...form, fee: Number(form.fee) }

    setSaving(true)
    try {
      if (isEditMode) {
        await updateCourse(id, courseData)
        navigate('/admin', { state: { message: 'Course updated successfully' } })
      } else {
        await addCourse(courseData)
        navigate('/admin', { state: { message: 'Course added successfully' } })
      }
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="form-box form-wide">
      <Link to="/admin" className="back-link">&larr; Back to dashboard</Link>
      <h2>{isEditMode ? 'Edit Course' : 'Add New Course'}</h2>

      <Message type="error" text={error} />

      <form onSubmit={handleSubmit} noValidate>
        <label>Course Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Java Programming Basics" />
        {errors.title && <p className="field-error">{errors.title}</p>}

        <div className="form-row">
          <div>
            <label>Category</label>
            <input type="text" name="category" value={form.category} onChange={handleChange} placeholder="e.g. Programming" />
            {errors.category && <p className="field-error">{errors.category}</p>}
          </div>
          <div>
            <label>Trainer</label>
            <input type="text" name="trainer" value={form.trainer} onChange={handleChange} placeholder="Trainer name" />
            {errors.trainer && <p className="field-error">{errors.trainer}</p>}
          </div>
        </div>

        <div className="form-row">
          <div>
            <label>Duration</label>
            <input type="text" name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 6 weeks" />
            {errors.duration && <p className="field-error">{errors.duration}</p>}
          </div>
          <div>
            <label>Fee (₹)</label>
            <input type="number" name="fee" value={form.fee} onChange={handleChange} placeholder="e.g. 1999" min="0" />
            {errors.fee && <p className="field-error">{errors.fee}</p>}
          </div>
        </div>

        <label>Description</label>
        <textarea name="description" rows="4" value={form.description} onChange={handleChange} placeholder="What will students learn?" />
        {errors.description && <p className="field-error">{errors.description}</p>}

        <button type="submit" className="btn btn-full" disabled={saving}>
          {saving ? 'Saving...' : isEditMode ? 'Update Course' : 'Add Course'}
        </button>
      </form>
    </div>
  )
}

export default CourseForm
