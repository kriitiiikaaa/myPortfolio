function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Kritika<span>.</span>
      </a>
      <div className="nav-links">
        <a href="#about">About me</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contacts</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Connect ↗
      </a>
    </nav>
  );
}
export default Navbar;
