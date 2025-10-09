import MainLayout from '../../components/layout/MainLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';

const ProfileEditPage = () => {
  return (
    <MainLayout>
      <section>
        <h2>프로필 수정</h2>
        <p>'Love and Spark' 회원 정보와 매칭 선호도를 업데이트하세요.</p>
        <form className="profile-form">
          <Input label="닉네임" placeholder="스파크 회원" />
          <Input label="소개" placeholder="간단한 자기소개를 입력하세요" />
          <Button variant="primary">저장하기</Button>
        </form>
      </section>
    </MainLayout>
  );
};

export default ProfileEditPage;
