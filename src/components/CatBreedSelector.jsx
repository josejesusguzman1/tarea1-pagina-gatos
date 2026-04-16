export default function CatBreedSelector({ cats, currentCatId, onSelectCat }) {
  return (
    <div className="breed-selector-section">
      <div className="selector-header">
        <h3 className="selector-title">🐱 Elige otra Raza</h3>
      </div>
      
      <div className="breed-buttons-grid">
        {cats.map((cat) => (
          <button
            key={cat.id}
            className={`breed-button ${currentCatId === cat.id ? 'active' : ''}`}
            onClick={() => onSelectCat(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
