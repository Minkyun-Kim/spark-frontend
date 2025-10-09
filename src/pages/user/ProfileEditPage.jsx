import MainLayout from '../../components/layout/MainLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';

const ProfileEditPage = () => {
  return (
    <MainLayout>
      <section className="mobile-section">
        <h1 className="mobile-title">프로필 수정</h1>
        <p className="mobile-description">
          만남 전 확인되는 핵심 정보와 매칭 선호도를 최신 상태로 유지하세요.
        </p>
        <form className="mobile-form">
          <Input label="닉네임" placeholder="스파크 회원" />
          <Input label="직업" placeholder="예: 프로덕트 디자이너" />
          <Input label="관심사" placeholder="예: 러닝, 와인, 전시 관람" />
          <label className="spark-field">
            <span className="spark-field__label">한 줄 자기소개</span>
            <textarea
              rows="3"
              className="spark-textarea"
              placeholder="간단한 소개 메시지를 입력하세요."
            />
          </label>
          <Input label="연락 가능 시간" placeholder="평일 19:00 이후, 주말 오후" />
          <div className="mobile-form__actions">
            <Button type="submit" className="mobile-form__submit">
              저장하기
            </Button>
            <Button type="button" variant="secondary" className="mobile-form__submit">
              이전으로 돌아가기
            </Button>
          </div>
        </form>
      </section>
    </MainLayout>
  );
};

export default ProfileEditPage;
