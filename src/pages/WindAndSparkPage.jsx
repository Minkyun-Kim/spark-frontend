import MainLayout from '../components/layout/MainLayout.jsx';

const WindAndSparkPage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <span className="mobile-pill mobile-pill--accent">오프라인 이벤트</span>
        <h1 className="mobile-title">Wind and Spark</h1>
        <p className="mobile-lead">
          설레는 현장에서 취향이 맞는 이성을 만나고, 투표를 통해 매칭까지 이어지는 데이팅 파티입니다.
        </p>
        <div className="mobile-chip-row">
          <span className="mobile-chip">현장 매칭</span>
          <span className="mobile-chip">라운드 토크</span>
          <span className="mobile-chip">실시간 투표</span>
        </div>
      </section>

      <section className="mobile-section">
        <h2 className="mobile-section__title">진행 타임라인</h2>
        <ul className="mobile-timeline">
          <li className="mobile-timeline__item">
            <span className="mobile-timeline__time">오전</span>
            <div className="mobile-timeline__detail">
              <strong>참가자 등록 &amp; 아이스브레이킹</strong>
              <p>체크인 후 가벼운 게임으로 자연스럽게 분위기를 풀어요.</p>
            </div>
          </li>
          <li className="mobile-timeline__item">
            <span className="mobile-timeline__time">오후</span>
            <div className="mobile-timeline__detail">
              <strong>라운드 토크 &amp; 스페셜 미션</strong>
              <p>테이블을 순환하며 다양한 참가자와 대화하고, 미션으로 공감대를 쌓습니다.</p>
            </div>
          </li>
          <li className="mobile-timeline__item">
            <span className="mobile-timeline__time">마감</span>
            <div className="mobile-timeline__detail">
              <strong>Wind Vote</strong>
              <p>마음에 드는 상대를 투표하고, 매칭 결과를 앱에서 바로 확인하세요.</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="mobile-section">
        <h2 className="mobile-section__title">참가자 후기</h2>
        <div className="mobile-card-list">
          <article className="mobile-card mobile-card--quote">
            <p className="mobile-card__body">
              &ldquo;스태프 분들이 동선을 잘 안내해 주셔서 처음 만난 사람들과도 편하게 대화할 수 있었어요.&rdquo;
            </p>
            <span className="mobile-card__meta">30대 직장인 A님</span>
          </article>
          <article className="mobile-card mobile-card--quote">
            <p className="mobile-card__body">
              &ldquo;투표 결과를 바로 확인할 수 있어 설렘이 배로 컸습니다. 후속 만남까지 이어졌어요!&rdquo;
            </p>
            <span className="mobile-card__meta">20대 대학원생 B님</span>
          </article>
        </div>
      </section>
    </MainLayout>
  );
};

export default WindAndSparkPage;
