

export default function StateCard({value,label}) {
  return (
    <div className="stat-card">
        <p className="stat-label">{label}</p>
        <p className="stat-label">{value}</p>
    </div>
  )
}
