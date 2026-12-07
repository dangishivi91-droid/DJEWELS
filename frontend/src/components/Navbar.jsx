import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { api } from "../api";

const navigationLinks = [
  { label: "Home", to: "/home" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await api.logout();
    } catch (e) {
      // Ignore logout errors - still clear local state
    }
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("authToken");
    setMenuOpen(false);
    navigate("/");
  }

  function handleSearch(event) {
    event.preventDefault();
    const query = searchText.trim();
    if (!query) return;

    navigate(`/products?search=${encodeURIComponent(query)}`);
    setSearchText("");
    setMenuOpen(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <style>{`
        .site-navbar{position:relative;z-index:10;width:100%;background:#fff;border-bottom:1px solid #e8eaf0;font-family:Arial,Helvetica,sans-serif}
        .site-navbar__inner{width:min(1120px,calc(100% - 40px));min-height:72px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px}
        .site-navbar__brand{color:#172554;font-size:1.35rem;font-weight:750;letter-spacing:-.04em;text-decoration:none;white-space:nowrap}
        .site-navbar__links{display:flex;align-items:center;gap:6px;margin:0;padding:0;list-style:none}
        .site-navbar__link{display:block;padding:10px 11px;border-radius:8px;color:#475569;font-size:.92rem;font-weight:600;text-decoration:none}
        .site-navbar__link:hover,.site-navbar__link.active{background:#eff6ff;color:#1d4ed8}
        .site-navbar__search-item{margin-left:8px}
        .site-navbar__search{display:flex;align-items:center;gap:6px;padding:4px;border:1px solid #cbd5e1;border-radius:9px;background:#fff}
        .site-navbar__search-input{width:150px;min-width:0;padding:7px 8px;border:0;outline:0;color:#0f172a;font:inherit;font-size:.9rem}
        .site-navbar__search-input::placeholder{color:#94a3b8}
        .site-navbar__search-button{padding:8px 10px;border:0;border-radius:6px;background:#1d4ed8;color:#fff;cursor:pointer;font:inherit;font-size:.85rem;font-weight:700}
        .site-navbar__search-button:hover{background:#1e40af}
        .site-navbar__logout{padding:10px 12px;border:0;border-radius:8px;background:#1d4ed8;color:#fff;cursor:pointer;font:inherit;font-size:.9rem;font-weight:700}
        .site-navbar__logout:hover{background:#1e40af}
        .site-navbar__toggle{display:none;width:42px;height:42px;align-items:center;justify-content:center;border:1px solid #dbe2ea;border-radius:9px;background:#fff;color:#172554;cursor:pointer;font-size:1.35rem}
        @media(max-width:900px){
          .site-navbar__inner{width:calc(100% - 32px);min-height:64px;flex-wrap:wrap;gap:0}
          .site-navbar__toggle{display:inline-flex}
          .site-navbar__links{display:none;width:100%;flex-direction:column;align-items:stretch;gap:4px;padding:0 0 14px}
          .site-navbar__links.is-open{display:flex}
          .site-navbar__link{padding:12px}
          .site-navbar__search-item{margin:6px 0}
          .site-navbar__search{width:100%;box-sizing:border-box}
          .site-navbar__search-input{flex:1;width:auto;padding:9px}
          .site-navbar__search-button{padding:9px 13px}
          .site-navbar__logout{align-self:flex-start;margin:4px 0 0 12px}
        }
      `}</style>

      <nav className="site-navbar" aria-label="Main navigation">
        <div className="site-navbar__inner">
          <NavLink className="site-navbar__brand" to="/home" onClick={closeMenu}>
            MyWebsite
          </NavLink>

          <button
            className="site-navbar__toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <ul
            id="main-navigation-links"
            className={`site-navbar__links${menuOpen ? " is-open" : ""}`}
          >
            {navigationLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `site-navbar__link${isActive ? " active" : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}

            <li className="site-navbar__search-item">
              <form className="site-navbar__search" onSubmit={handleSearch} role="search">
                <input
                  className="site-navbar__search-input"
                  type="search"
                  aria-label="Search products"
                  placeholder="Search products..."
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  required
                />
                <button className="site-navbar__search-button" type="submit">
                  Search
                </button>
              </form>
            </li>

            <li>
              <button className="site-navbar__logout" type="button" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
