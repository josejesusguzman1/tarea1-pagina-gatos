export default function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">
            <span className="logo-icon">🐱</span>
            Descubre Todo Sobre tu Gato
          </h1>
          <ul className="nav-links">
            <li>
              <a href="#inicio" className="nav-link">Inicio</a>
            </li>
            <li>
              <a href="#caracteristicas" className="nav-link">Características</a>
            </li>
            <li>
              <a href="#cuidados" className="nav-link">Cuidados</a>
            </li>
            <li>
              <a href="#historia" className="nav-link">Historia</a>
            </li>
          </ul>
        </div>
      </nav>
      <div className="header-banner">
        <p className="banner-text">Sube una foto de tu gato y descubre toda su información.</p>
      </div>
    </header>
  );
}
