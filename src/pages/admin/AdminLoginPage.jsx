import AdminLayout from '../../components/layout/AdminLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';

const AdminLoginPage = () => {
  return (
    <AdminLayout>
      <section>
        <h2>관리자 로그인</h2>
        <p>관리자 계정으로 대시보드에 접근하세요.</p>
        <form className="auth-form">
          <Input label="이메일" type="email" placeholder="admin@spark.com" required />
          <Input label="비밀번호" type="password" placeholder="*******" required />
          <Button variant="primary">로그인</Button>
        </form>
      </section>
    </AdminLayout>
  );
};

export default AdminLoginPage;
