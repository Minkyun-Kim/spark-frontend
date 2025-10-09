import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';

const NotFoundPage = () => {
  return (
    <MainLayout>
      <section className="mobile-section mobile-section--center">
        <h1 className="mobile-title">페이지를 찾을 수 없습니다</h1>
        <p className="mobile-description">
          요청하신 주소가 올바른지 다시 확인하시거나, 홈으로 이동해 필요한 정보를 찾아보세요.
        </p>
        <div className="mobile-section__actions">
          <Link to="/home" className="spark-button mobile-cta__button">
            홈으로 이동
          </Link>
        </div>
      </section>
    </MainLayout>
  );
};

export default NotFoundPage;
