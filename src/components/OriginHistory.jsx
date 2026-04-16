export default function OriginHistory({ cat }) {
  if (!cat) return null;

  return (
    <div className="origin-history-section" id="historia">
      <div className="two-column">
        <div className="origin-card">
          <div className="card-title">
            <span className="title-icon">🌍</span>
            <h3>Origen</h3>
          </div>
          <p className="origin-text">{cat.origin}</p>
        </div>

        <div className="history-card">
          <div className="card-title">
            <span className="title-icon">📚</span>
            <h3>Historia y Origen</h3>
          </div>
          <p className="history-text">{cat.history}</p>
        </div>
      </div>
    </div>
  );
}
