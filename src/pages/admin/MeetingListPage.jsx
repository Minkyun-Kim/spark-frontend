import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import AdminModal from '../../components/admin/AdminModal.jsx';
import { adminApi } from '../../api/adminApi.js';

const MEETING_STATUS_LABEL = {
  SCHEDULED: '예정',
  FINISHED: '종료',
  CANCELLED: '취소',
};

const formatDateTime = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

const createInitialFormState = () => ({
  name: '',
  location: '',
  meetingDate: '',
  accessCode: '',
});

const MeetingListPage = () => {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formState, setFormState] = useState(createInitialFormState);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchMeetings = async () => {
      try {
        const data = await adminApi.listMeetings(controller.signal);
        if (isMounted) {
          setMeetings(data);
          setPageError('');
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        console.error('[MeetingListPage] listMeetings failed', error);
        if (isMounted) {
          setPageError(error.message ?? '모임 목록을 불러오지 못했습니다.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMeetings();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const sortedMeetings = useMemo(
    () =>
      meetings.slice().sort((a, b) => new Date(a.meetingDate).getTime() - new Date(b.meetingDate).getTime()),
    [meetings],
  );

  const handleOpenModal = () => {
    setFormState(createInitialFormState());
    setFormError('');
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    setSubmitting(false);
    setFormState(createInitialFormState());
    setFormError('');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateMeeting = async (event) => {
    event.preventDefault();

    if (!formState.name || !formState.meetingDate || !formState.accessCode) {
      setFormError('필수 항목을 모두 입력해주세요.');
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        name: formState.name.trim(),
        location: formState.location.trim() || null,
        meetingDate: formState.meetingDate,
        accessCode: formState.accessCode.trim(),
      };

      await adminApi.createMeeting(payload);
      const refreshed = await adminApi.listMeetings();
      setMeetings(refreshed);
      handleCloseModal();
    } catch (error) {
      console.error('[MeetingListPage] createMeeting failed', error);
      setFormError(error.message ?? '모임 생성 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteMeeting = async (meetingId, meetingName) => {
    const confirmed = window.confirm(`'${meetingName}' 모임을 삭제하시겠습니까? 삭제 후 되돌릴 수 없습니다.`);
    if (!confirmed) {
      return;
    }

    setDeletingId(meetingId);
    try {
      await adminApi.deleteMeeting(meetingId);
      const refreshed = await adminApi.listMeetings();
      setMeetings(refreshed);
      setPageError('');
    } catch (error) {
      console.error('[MeetingListPage] deleteMeeting failed', error);
      setPageError(error.message ?? '모임을 삭제하지 못했습니다.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout>
      <div className="admin-page">
        {pageError && (
          <div className="admin-alert" role="alert">
            {pageError}
          </div>
        )}
        <header className="admin-page__header">
          <div>
            <h1>모임 관리</h1>
            <p>Wind and Spark 행사를 생성하고 운영 현황을 한눈에 확인하세요.</p>
          </div>
          <Button onClick={handleOpenModal}>+ 새 모임 생성</Button>
        </header>

        <section className="admin-card">
          <div className="admin-card__header">
            <h2>모임 목록</h2>
            <span className="admin-card__meta">{sortedMeetings.length}개 모임</span>
          </div>

          {loading ? (
            <div className="admin-card__empty">모임 데이터를 불러오는 중입니다...</div>
          ) : sortedMeetings.length === 0 ? (
            <div className="admin-card__empty">
              아직 생성된 모임이 없습니다. <button onClick={handleOpenModal}>첫 모임을 만들어보세요.</button>
            </div>
          ) : (
            <div className="admin-table__wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>모임 이름</th>
                    <th>모임 날짜</th>
                    <th>상태</th>
                    <th>액션</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMeetings.map((meeting) => (
                    <tr key={meeting.meetingId}>
                      <td>
                        <div className="admin-table__primary">
                          <span className="admin-table__title">{meeting.name}</span>
                          <span className="admin-table__subtitle">ID: {meeting.meetingId}</span>
                        </div>
                      </td>
                      <td>{formatDateTime(meeting.meetingDate)}</td>
                      <td>
                        <span className={`admin-badge admin-badge--${meeting.status.toLowerCase()}`}>
                          {MEETING_STATUS_LABEL[meeting.status] ?? meeting.status}
                        </span>
                      </td>
                      <td className="admin-table__actions">
                        <Link
                          to={`/admin/meetings/${meeting.meetingId}`}
                          className="spark-button spark-button--ghost admin-table__action"
                        >
                          상세 보기
                        </Link>
                        <Button
                          variant="danger"
                          className="admin-table__action"
                          onClick={() => handleDeleteMeeting(meeting.meetingId, meeting.name)}
                          disabled={deletingId === meeting.meetingId}
                        >
                          {deletingId === meeting.meetingId ? '삭제 중...' : '삭제'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <AdminModal
        title="새 모임 생성"
        isOpen={showCreateModal}
        onClose={handleCloseModal}
        footer={
          <div className="admin-modal__actions">
            <Button type="button" variant="secondary" onClick={handleCloseModal} disabled={submitting}>
              취소
            </Button>
            <Button type="submit" form="create-meeting-form" disabled={submitting}>
              {submitting ? '생성 중...' : '저장'}
            </Button>
          </div>
        }
      >
        <form id="create-meeting-form" className="admin-form" onSubmit={handleCreateMeeting}>
          <Input
            name="name"
            label="모임 이름"
            placeholder="예: 11월 강남 와인 파티"
            value={formState.name}
            onChange={handleChange}
            required
          />
          <Input
            name="location"
            label="장소"
            placeholder="예: 서울 강남구 스파크 라운지"
            value={formState.location}
            onChange={handleChange}
          />
          <Input
            type="datetime-local"
            name="meetingDate"
            label="모임 날짜"
            value={formState.meetingDate}
            onChange={handleChange}
            required
          />
          <Input
            name="accessCode"
            label="접속 코드"
            placeholder="예: WIND1108"
            value={formState.accessCode}
            onChange={handleChange}
            required
          />
          {formError && <p className="admin-form__error">{formError}</p>}
        </form>
      </AdminModal>
    </AdminLayout>
  );
};

export default MeetingListPage;
