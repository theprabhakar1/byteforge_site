import "./Navigation.css";

function Navigation() {
  return (
    <nav className="navbar">

      <div className="logo">
        ByteForge
      </div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

    </nav>
  );
}

export default Navigation;