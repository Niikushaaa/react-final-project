import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext.jsx";

function Header() {
  const { theme, language, text, toggleTheme, toggleLanguage } = useAppContext();

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        ReactApp
      </NavLink>

      <nav className="navigation">
        <NavLink to="/">{text.navHome}</NavLink>
        <NavLink to="/users">{text.navUsers}</NavLink>
        <NavLink to="/favorites">{text.navFavorites}</NavLink>
        <NavLink to="/about">{text.navAbout}</NavLink>
      </nav>

      <div className="header-actions">
        <button type="button" className="secondary-btn" onClick={toggleLanguage}>
          {language === "ka" ? "EN" : "KA"}
        </button>

        <button type="button" className="secondary-btn" onClick={toggleTheme}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}

export default Header;
