import AdminLayout from '../../components/layout/AdminLayout.jsx';

const MeetingListPage = () => {
  return (
    <AdminLayout>
      <section>
        <h2>모임 목록</h2>
        <p>'Wind and Spark' 모임 일정을 관리하는 영역입니다.</p>
        <div className="placeholder-table">모임 데이터 테이블</div>
      </section>
    </AdminLayout>
  );
};

export default MeetingListPage;
