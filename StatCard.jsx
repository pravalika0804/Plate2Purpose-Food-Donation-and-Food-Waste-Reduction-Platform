function StatCard({ icon, title, value, subtitle, trend, color = "green" }) {
  return (
    <div className={`platform-stat-card stat-${color}`}>
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-info">
        <span className="stat-card-title">{title}</span>
        <h3 className="stat-card-value">{value}</h3>
        {subtitle && <p className="stat-card-sub">{subtitle}</p>}
        {trend && <span className="stat-card-trend">{trend}</span>}
      </div>
    </div>
  );
}

export default StatCard;

