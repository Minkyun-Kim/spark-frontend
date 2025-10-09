import { Link } from 'react-router-dom';
import '../../styles/admin.css';

const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h1 className="admin-logo">Spark Admin</h1>
        <nav>
          <ul>
            <li><Link to="/admin/dashboard">Dashboard</Link></li>
            <li><Link to="/admin/meetings">Meetings</Link></li>
            <li><Link to="/admin/profiles">Profiles</Link></li>
          </ul>
        </nav>
      </aside>
      <div className="admin-content">
        <header className="admin-header">관리자 영역</header>
        <main>{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
