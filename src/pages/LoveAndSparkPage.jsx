import MainLayout from '../components/layout/MainLayout.jsx';

const LoveAndSparkPage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <span className="mobile-pill">연애 컨시어지</span>
        <h1 className="mobile-title">Love and Spark</h1>
        <p className="mobile-lead">
          프리미엄 상담과 데이터 기반 매칭으로 진짜 인연을 만나보는 스마트 소개팅 서비스입니다.
        </p>
        <div className="mobile-chip-row">
          <span className="mobile-chip">1:1 전담 매니저</span>
          <span className="mobile-chip">심층 성향 분석</span>
          <span className="mobile-chip">맞춤 데이트 제안</span>
        </div>
      </section>

      <section className="mobile-section">
        <h2 className="mobile-section__title">이렇게 진행돼요</h2>
        <ol className="mobile-steps">
          <li className="mobile-step">
            <strong className="mobile-step__title">1. 프리미엄 상담</strong>
            <p className="mobile-step__body">
              취향, 라이프스타일, 가치관을 바탕으로 매칭 목표를 함께 설계합니다.
            </p>
          </li>
          <li className="mobile-step">
            <strong className="mobile-step__title">2. AI 매칭 + 전문가 검수</strong>
            <p className="mobile-step__body">
              AI로 후보를 추천하고 매니저가 직접 검수하여 최적의 인연을 선별합니다.
            </p>
          </li>
          <li className="mobile-step">
            <strong className="mobile-step__title">3. 데이트 피드백</strong>
            <p className="mobile-step__body">
              만남 이후 피드백을 반영해 더 정교한 매칭을 이어갑니다.
            </p>
          </li>
        </ol>
      </section>

      <section className="mobile-section">
        <h2 className="mobile-section__title">서비스 포인트</h2>
        <div className="mobile-card-list">
          <article className="mobile-card">
            <h3 className="mobile-card__title">인증된 회원</h3>
            <p className="mobile-card__body">
              신원 확인과 다단계 검증을 통과한 회원만 Love and Spark를 이용합니다.
            </p>
          </article>
          <article className="mobile-card">
            <h3 className="mobile-card__title">세심한 피드백</h3>
            <p className="mobile-card__body">
              매니저가 직접 피드백을 분석하고 다음 만남 전략까지 제안해 드립니다.
            </p>
          </article>
          <article className="mobile-card">
            <h3 className="mobile-card__title">모바일 일정 관리</h3>
            <p className="mobile-card__body">
              다음 만남 일정, 준비 사항 등을 모바일에서 간편하게 확인하세요.
            </p>
          </article>
        </div>
      </section>
    </MainLayout>
  );
};

export default LoveAndSparkPage;
