import { useState } from 'react'
import './AddStudentForm.css'

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    const scoreNum = Number(score)

    if (!trimmed) {
      setError('Please enter a student name.')
      return
    }
    if (score === '' || isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      setError('Score must be between 0 and 100.')
      return
    }

    onAddStudent(trimmed, scoreNum)
    setName('')
    setScore('')
    setError('')
  }

  return (
    <div className="form-section">
      <div className="form-header">
        <span className="form-tag">Add Student</span>
      </div>
      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              className="form-input"
              type="text"
              placeholder="e.g. Riya Sharma"
              value={name}
              onChange={(e) => { setName(e.target.value); setError('') }}
            />
          </div>
          <div className="form-group form-group-score">
            <label className="form-label" htmlFor="student-score">Score (0–100)</label>
            <input
              id="student-score"
              className="form-input"
              type="number"
              placeholder="e.g. 78"
              min="0"
              max="100"
              value={score}
              onChange={(e) => { setScore(e.target.value); setError('') }}
            />
          </div>
          <button className="btn-add" type="submit">
            + Add
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}
      </form>
    </div>
  )
}

export default AddStudentForm
