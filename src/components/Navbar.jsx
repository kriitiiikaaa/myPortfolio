import { NavLink } from "react-router-dom";

function Navbar() {
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
  ];

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <NavLink to="/" className="nav-logo">
          Kritika<span>.</span>
        </NavLink>

        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <NavLink to="/contact" className="nav-contact">
          Let's Talk <span>↗</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
