import { Link } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';

import loveHomeImage from '../assets/images/love_and_spark_intro_home.png';
import wineHomeImage from '../assets/images/wine_and_spark_intro_home.jpeg';

const serviceCards = [
  {
    to: '/love-and-spark',
    label: 'Love & Spark',
    description: '프리미엄 상담과 매칭 서비스 소개',
    image: loveHomeImage,
    alt: 'Love and Spark 서비스 소개 이미지',
    cta: 'Love and Spark 바로가기',
  },
  {
    to: '/wine-and-spark',
    label: 'Wine & Spark',
    description: '와인 파티에서 만나는 새로운 인연',
    image: wineHomeImage,
    alt: 'Wine and Spark 서비스 소개 이미지',
    cta: 'Wine and Spark 둘러보기',
  },
];

const HomePage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <h1 className="mobile-title">Spark에 오신 것을 환영합니다</h1>
        <p className="mobile-lead">
          Love and Spark와 Wine and Spark에서 맞춤형 매칭과 현장 설렘을 한 번에 경험하세요.
        </p>

        <div className="mobile-service-grid">
          {serviceCards.map(({ to, label, description, image, alt }) => (
            <Link key={to} to={to} className="mobile-service-card">
              <img src={image} alt={alt} className="mobile-service-card__image" />
              <div className="mobile-service-card__meta">
                <strong className="mobile-service-card__title">{label}</strong>
                <span className="mobile-service-card__description">{description}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <div className="mobile-cta">
          <Link
            to="/wine-and-spark/vote"
            className="spark-button mobile-cta__button mobile-cta__button--primary"
          >
            참가자 페이지 입장
          </Link>
        </div>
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
