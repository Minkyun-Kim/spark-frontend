import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/admin.css';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = useMemo(
    () => [
      { to: '/admin/dashboard', label: 'Dashboard' },
      { to: '/admin/meetings', label: 'Meetings' },
      { to: '/admin/profiles', label: 'Profiles' },
    ],
    [],
  );

  const closeSidebar = () => setSidebarOpen(false);
  const handleToggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className={`admin-layout ${sidebarOpen ? 'admin-layout--sidebar-open' : ''}`}>
      <aside id="admin-sidebar" className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__inner">
          <div className="admin-sidebar__header">
            <h1 className="admin-logo">Spark Admin</h1>
            <button type="button" className="admin-sidebar__close" onClick={closeSidebar}>
              닫기
            </button>
          </div>
          <nav>
            <ul>
              {navigation.map((item) => {
                const isActive = location.pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={isActive ? 'active' : undefined}
                      onClick={closeSidebar}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
      <div
        className={`admin-sidebar__backdrop ${sidebarOpen ? 'admin-sidebar__backdrop--visible' : ''}`}
        onClick={closeSidebar}
        role="presentation"
      />
      <div className="admin-content">
        <header className="admin-header">
          <button
            type="button"
            className="admin-mobile-menu"
            aria-controls="admin-sidebar"
            aria-expanded={sidebarOpen}
            onClick={handleToggleSidebar}
          >
            메뉴
          </button>
          <span className="admin-header__title">관리자 영역</span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
