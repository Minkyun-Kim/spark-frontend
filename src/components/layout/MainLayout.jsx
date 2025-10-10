import { NavLink } from 'react-router-dom';
import '../../styles/mobile.css';

const MainLayout = ({ children }) => {
  const navItems = [
    { to: '/home', label: 'Home' },
    { to: '/love-and-spark', label: 'Love & Spark' },
    { to: '/wine-and-spark', label: 'Wine & Spark' },
  ];

  return (
    <div className="mobile-app">
      <header className="mobile-header">
        <div>
          <div className="mobile-brand">Spark</div>
          <p className="mobile-tagline">새로운 인연, 손안에서 시작해요.</p>
        </div>
        <span className="mobile-session">모바일 서비스</span>
      </header>
      <main className="mobile-content">{children}</main>
      <nav className="mobile-nav">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `mobile-nav__link${isActive ? ' mobile-nav__link--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default MainLayout;
