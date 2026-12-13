
import { NavLink } from "react-router-dom";

const links = [
  { label: "Home", path: "/" },
  { label: "Public Events", path: "/public-events" },
  { label: "Private Events", path: "/private-events" },
  { label: "Contact", path: "/contact" },
];

export default function Navigation() {
  return (
    <aside className="side-bar navigation">
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
