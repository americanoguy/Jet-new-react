import { navData } from "../mock/data";
import "./nav.css";




const Nav = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={navData.logo} alt="logo" className="nav-logo" />
      </div>

      <ul className="nav-links">
        {navData.links.map((link) => (
          <li key={link.id}>
            <a href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
            <form >
               <select name="language" id="language-select">
                 {navData.languages.map(lang => (
                 <option key={lang.id} value={lang.id}>
                    {lang.langName}
                  </option>
                 ))}
                </select>
            </form>
        <button className="call-btn">{navData.button}</button>
      </div>
    </nav>
  );
};

export default Nav;
