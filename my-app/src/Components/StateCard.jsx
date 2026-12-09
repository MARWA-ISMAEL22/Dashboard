export default function StateCard({
  value,
  label,
  icon: Icon,
  tone = "orange",
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <p className="stat-label">{label}</p>
        {Icon && (
          <span className={`stat-icon ${tone}`} aria-hidden="true">
            <Icon size={20} strokeWidth={1.8} />
          </span>
        )}
      </div>
      <p className="stat-value">{value}</p>
    </div>
  );
}
