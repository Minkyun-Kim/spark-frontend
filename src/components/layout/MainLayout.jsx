import { Link } from 'react-router-dom';

const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <header className="site-header">
        <div className="brand">Spark</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/love-and-spark">Love & Spark</Link>
          <Link to="/wind-and-spark">Wind & Spark</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">© {new Date().getFullYear()} Spark</footer>
    </div>
  );
};

export default MainLayout;
