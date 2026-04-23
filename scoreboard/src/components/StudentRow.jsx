import { useState } from 'react'
import './StudentRow.css'

function StudentRow({ student, index, onUpdateScore }) {
  const [editValue, setEditValue] = useState(student.score)
  const [editing, setEditing] = useState(false)

  const isPassing = student.score >= 40

  const handleUpdate = () => {
    const val = Number(editValue)
    if (!isNaN(val) && val >= 0 && val <= 100) {
      onUpdateScore(student.id, val)
      setEditing(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate()
    if (e.key === 'Escape') {
      setEditValue(student.score)
      setEditing(false)
    }
  }

  return (
    <tr className="student-row" style={{ animationDelay: `${index * 0.05}s` }}>
      <td className="td-index">{String(index + 1).padStart(2, '0')}</td>
      <td className="td-name">{student.name}</td>
      <td className="td-score">
        {editing ? (
          <input
            className="score-input"
            type="number"
            min="0"
            max="100"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className="score-display">{student.score}</span>
        )}
      </td>
      <td className="td-status">
        <span className={`badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          {isPassing ? 'Pass' : 'Fail'}
        </span>
      </td>
      <td className="td-action">
        {editing ? (
          <div className="action-group">
            <button className="btn btn-save" onClick={handleUpdate}>Save</button>
            <button className="btn btn-cancel" onClick={() => { setEditValue(student.score); setEditing(false) }}>✕</button>
          </div>
        ) : (
          <button className="btn btn-edit" onClick={() => setEditing(true)}>Edit</button>
        )}
      </td>
    </tr>
  )
}

export default StudentRow
