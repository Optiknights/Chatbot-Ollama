export default function StatsPanel() {
  return (
    <div className="stats-panel">
      <div className="metric-card">
        <div className="metric-label">Tickets Resolved</div>
        <div className="metric-value">250</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Automation Rate</div>
        <div className="metric-row">
          <div className="metric-value">75%</div>
          <div className="progress">
            <span style={{ width: '75%' }} />
          </div>
        </div>
      </div>
      <div className="chart-card">
        <div className="metric-label">Weekly Volume</div>
        <div className="bars">
          <span style={{ height: '40%' }} />
          <span style={{ height: '62%' }} />
          <span style={{ height: '56%' }} />
          <span style={{ height: '86%' }} />
        </div>
      </div>
    </div>
  );
}
