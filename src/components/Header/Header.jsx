import { Link, NavLink } from 'react-router-dom'; 
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">FRAME</div>
      <nav className="header__nav">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/exposition">Экспозиция</NavLink>
        <NavLink to="/events">События</NavLink>
        <NavLink to="/media">Медиа</NavLink>
        <NavLink to="/history">История</NavLink>
        <NavLink to="/tickets">Билеты</NavLink>
      </nav>
      <Link to="/about" className="btn btn--orange">Подробнее</Link>
    </header>
  );
};

export default Header;