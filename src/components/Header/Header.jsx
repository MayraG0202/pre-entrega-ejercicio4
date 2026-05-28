import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1>Vivero ValenCi-Tienda Online</h1>

      <nav>
        <ul className="nav-list">
          <li>Inicio</li>
          <li>Productos</li>
          <li>Contacto</li>
          <li>Carrito</li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;