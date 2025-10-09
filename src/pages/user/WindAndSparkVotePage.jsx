import MainLayout from '../../components/layout/MainLayout.jsx';
import Button from '../../components/common/Button.jsx';

const WindAndSparkVotePage = () => {
  return (
    <MainLayout>
      <section>
        <h2>Wind and Spark 투표</h2>
        <p>모임을 마무리하며 매칭을 원하는 이성을 선택하세요.</p>
        <div className="vote-card">
          <p>투표 대상 목록이 여기에 표시됩니다.</p>
          <Button variant="primary">투표 제출</Button>
        </div>
      </section>
    </MainLayout>
  );
};

export default WindAndSparkVotePage;
