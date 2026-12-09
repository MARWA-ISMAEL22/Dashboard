export default function BarChart({ title, data, total }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {data.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label}</span>
          <div className="bar-track">
            <div
              className="bar"
              style={{ width: total ? `${(item.value / total) * 100}%` : "0%" }}
            />
          </div>
          <span className="bar-value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}
