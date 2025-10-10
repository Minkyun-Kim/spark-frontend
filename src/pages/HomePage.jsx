import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';

const HomePage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <h1 className="mobile-title">Spark에 오신 것을 환영합니다</h1>
        <p className="mobile-lead">
          Love and Spark와 Wine and Spark에서 맞춤형 매칭과 현장 설렘을 한 번에 경험하세요.
        </p>
        <div className="mobile-cta">
          <Link to="/love-and-spark" className="spark-button mobile-cta__button">
            Love &amp; Spark 살펴보기
          </Link>
          <Link
            to="/wine-and-spark"
            className="spark-button spark-button--secondary mobile-cta__button"
          >
            Wine &amp; Spark 알아보기
          </Link>
        </div>
      </section>
      <section>
        <Link
            to="/wine-and-spark/vote"
            className="spark-button spark-button--ghost mobile-cta__button"
        >
          참가자 페이지 입장
        </Link>
      </section>

      {/*<section className="mobile-section">*/}
      {/*  <h2 className="mobile-section__title">Spark 서비스 하이라이트</h2>*/}
      {/*  <div className="mobile-card-list">*/}
      {/*    <article className="mobile-card">*/}
      {/*      <h3 className="mobile-card__title">맞춤형 매칭</h3>*/}
      {/*      <p className="mobile-card__body">*/}
      {/*        프로필 선호도와 활동 데이터를 기반으로 가장 잘 맞는 인연을 찾아드립니다.*/}
      {/*      </p>*/}
      {/*    </article>*/}
      {/*    <article className="mobile-card">*/}
      {/*      <h3 className="mobile-card__title">실시간 일정 안내</h3>*/}
      {/*      <p className="mobile-card__body">*/}
      {/*        모임 일정, 투표 마감 등 주요 알림을 모바일에서 바로 확인하세요.*/}
      {/*      </p>*/}
      {/*    </article>*/}
      {/*    <article className="mobile-card">*/}
      {/*      <h3 className="mobile-card__title">안전한 만남</h3>*/}
      {/*      <p className="mobile-card__body">*/}
      {/*        철저한 검증과 상담을 통해 안전하고 신뢰할 수 있는 만남 문화를 지향합니다.*/}
      {/*      </p>*/}
      {/*    </article>*/}
      {/*  </div>*/}
      {/*</section>*/}
    </MainLayout>
  );
};

export default HomePage;
