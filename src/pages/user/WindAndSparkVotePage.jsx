import MainLayout from '../../components/layout/MainLayout.jsx';
import Button from '../../components/common/Button.jsx';

const WindAndSparkVotePage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <h1 className="mobile-title">Wind and Spark 투표</h1>
        <p className="mobile-description">
          모임에서 인상 깊었던 참가자를 선택하면, 서로가 맞선택 했을 때 바로 매칭됩니다.
        </p>

        <div className="mobile-card mobile-card--info">
          <h2 className="mobile-card__title">투표 안내</h2>
          <p className="mobile-card__body">
            최대 2명까지 선택할 수 있으며, 투표는 행사 종료 후 24시간 이내에 수정할 수 있어요.
          </p>
        </div>

        <ul className="mobile-list mobile-list--selectable">
          <li className="mobile-list__item">
            <div className="mobile-list__avatar">SJ</div>
            <div className="mobile-list__content">
              <strong>서지윤</strong>
              <p>공통 관심사: 러닝, 와인</p>
            </div>
            <Button type="button" variant="secondary" className="mobile-list__action">
              선택
            </Button>
          </li>
          <li className="mobile-list__item">
            <div className="mobile-list__avatar">MH</div>
            <div className="mobile-list__content">
              <strong>문해준</strong>
              <p>공통 관심사: 보드게임, 여행</p>
            </div>
            <Button type="button" variant="secondary" className="mobile-list__action">
              선택
            </Button>
          </li>
          <li className="mobile-list__item">
            <div className="mobile-list__avatar">YR</div>
            <div className="mobile-list__content">
              <strong>양라온</strong>
              <p>공통 관심사: 플라워 클래스, 자전거</p>
            </div>
            <Button type="button" variant="secondary" className="mobile-list__action">
              선택
            </Button>
          </li>
        </ul>

        <div className="mobile-form__actions">
          <Button type="button" className="mobile-form__submit">
            투표 제출
          </Button>
        </div>
      </section>
    </MainLayout>
  );
};

export default WindAndSparkVotePage;
