export default function SpecificCare({ cat }) {
  if (!cat) return null;

  return (
    <div className="care-section" id="cuidados">
      <div className="care-header">
        <h3 className="care-title">💬 Cuidados Específicos</h3>
      </div>

      <div className="care-content">
        <div className="care-items">
          {cat.care.map((item, index) => (
            <div key={index} className="care-item">
              <div className="care-icon">{item.icon}</div>
              <p className="care-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
