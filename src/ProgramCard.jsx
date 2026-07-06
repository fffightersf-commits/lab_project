export default function ProgramCard({ program }) {
  const { no, name, kind, desc, tags, size, file } = program

  return (
    <div className="card">
      <div className="card-top">
        <span className="prog-no">PROGRAM&nbsp;{no}</span>
      </div>
      <h2>{name}</h2>
      <div className="kind">{kind}</div>
      <p className="desc">{desc}</p>
      <div className="tags">
        {tags.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>
      <div className="card-foot">
        <span className="filesize">{size} · .zip</span>
        <a className="stamp-btn" href={`/downloads/${file}`} download>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
          </svg>
          Download
        </a>
      </div>
    </div>
  )
}
