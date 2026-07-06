import { useState } from 'react'
import programs from './programs.js'
import ProgramCard from './ProgramCard.jsx'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'desktop', label: 'Desktop / Swing' },
  { key: 'web', label: 'Web / JSP-Servlet' },
  { key: 'beans', label: 'JavaBeans' },
]

export default function App() {
  const [filter, setFilter] = useState('all')

  const visible = programs.filter((p) => filter === 'all' || p.type === filter)

  return (
    <div className="wrap">
      <header>
        <p className="eyebrow">Department of Computer Applications</p>
        <h1>Advance Java — Lab Program Catalog</h1>
        <p className="sub">
          Ten working programs from the Advance Java practical syllabus — Swing desktop apps,
          Servlets, JSP, JDBC, and JavaBeans. Each entry is a self-contained project you can
          download, unzip, and run.
        </p>
        <div className="catalog-tab">
          CATALOG&nbsp;NO.&nbsp;<strong>AJ-2026</strong>
          <br />
          {programs.length} ENTRIES ON FILE
        </div>
      </header>

      <div className="controls">
        <span className="label">Filter by type</span>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`chip-filter ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p) => (
          <ProgramCard program={p} key={p.name} />
        ))}
      </div>

      <footer>
        <span>Advance Java Lab · Compiled for class distribution</span>
        <span>Each archive contains full source, README, and build notes</span>
      </footer>
    </div>
  )
}
