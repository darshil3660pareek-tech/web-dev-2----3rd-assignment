import './Header.css'

function Header({ total, passing, failing }) {
  return (
    <header className="header">
      <div className="header-eyebrow">Web Dev II — React Lab</div>
      <h1 className="header-title">Student<br />Scoreboard</h1>
      <div className="header-stats">
        <div className="stat">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Students</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-number pass-color">{passing}</span>
          <span className="stat-label">Passing</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-number fail-color">{failing}</span>
          <span className="stat-label">Failing</span>
        </div>
      </div>
      <div className="header-rule" />
    </header>
  )
}

export default Header
