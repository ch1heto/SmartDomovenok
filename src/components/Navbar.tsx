import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="logo">
          Нейроагроном
        </NavLink>

        <nav className="main-nav">
          <ul>
            <li><NavLink to="/docs">Документация</NavLink></li>
            <li><NavLink to="/control">Управление</NavLink></li>
            <li><NavLink to="/charts">Графики</NavLink></li>
            <li><NavLink to="/model">3D модель</NavLink></li>
            <li><NavLink to="/assistant">Помощник</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
