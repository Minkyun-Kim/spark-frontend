import MainLayout from '../components/layout/MainLayout.jsx';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <MainLayout>
      <section>
        <h1>페이지를 찾을 수 없습니다</h1>
        <p>요청하신 주소가 올바른지 다시 확인해주세요.</p>
        <Link to="/home">메인으로 돌아가기</Link>
      </section>
    </MainLayout>
  );
};

export default NotFoundPage;
