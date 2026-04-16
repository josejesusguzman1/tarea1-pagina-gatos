export default function CatBreedCard({ cat, userImage }) {
  if (!cat) return null;

  return (
    <div className="breed-card-section" id="caracteristicas">
      <div className="breed-card-header">
        <h3 className="breed-title">🐱 Raza del Gato</h3>
      </div>
      
      <div className="breed-card">
        <div className="breed-image-container">
          <img
            src={userImage || cat.image}
            alt={cat.name}
            className="breed-image"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/400x400?text=Gato';
            }}
          />
        </div>

        <div className="breed-info">
          <h2 className="breed-name">{cat.name}</h2>
          <p className="breed-description">{cat.description}</p>
        </div>
      </div>
    </div>
  );
}
