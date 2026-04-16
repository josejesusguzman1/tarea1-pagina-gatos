export default function FunFacts({ cat }) {
  if (!cat) return null;

  return (
    <div className="fun-facts-section">
      <div className="fun-facts-container">
        <div className="fun-facts-icon">💡</div>
        <h3 className="fun-facts-title">Datos Curiosos</h3>
        <p className="fun-facts-text">
          <strong>Sabías que...</strong> {cat.funFact}
        </p>
      </div>
    </div>
  );
}
