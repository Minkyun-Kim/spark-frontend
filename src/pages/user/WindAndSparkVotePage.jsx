import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import { meetingPublicApi } from '../../api/meetingPublicApi.js';
import loveHomeImage from '../../assets/images/love_and_spark_intro_home.png';

const Stage = {
  AUTH: 'AUTH',
  VOTE: 'VOTE',
  COMPLETE: 'COMPLETE',
};

const STAGE_LABELS = {
  [Stage.AUTH]: '인증',
  [Stage.VOTE]: '투표',
  [Stage.COMPLETE]: '완료',
};

const STAGE_ORDER = [Stage.AUTH, Stage.VOTE, Stage.COMPLETE];

const WindAndSparkVotePage = () => {
  const [activeMeetings, setActiveMeetings] = useState([]);
  const [meetingsLoading, setMeetingsLoading] = useState(true);
  const [meetingsError, setMeetingsError] = useState('');

  const [authForm, setAuthForm] = useState({
    meetingId: '',
    participantNumber: '',
    gender: '',
    name: '',
    accessCode: '',
  });
  const [authenticating, setAuthenticating] = useState(false);
  const [authError, setAuthError] = useState('');

  const [participantInfo, setParticipantInfo] = useState(null);
  const [participantNumbers, setParticipantNumbers] = useState(null);
  const [participantNumbersError, setParticipantNumbersError] = useState('');
  const [stage, setStage] = useState(Stage.AUTH);
  const selectableCount = participantInfo?.selectablePartnerCount ?? 0;
  const [stagePulse, setStagePulse] = useState(false);

  const [selectedPartners, setSelectedPartners] = useState([]);
  const [hasSelectedNone, setHasSelectedNone] = useState(false);
  const [voteError, setVoteError] = useState('');
  const [submittingVote, setSubmittingVote] = useState(false);

  useEffect(() => {
    setStagePulse(true);
    const timer = setTimeout(() => setStagePulse(false), 700);
    return () => clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    const controller = new AbortController();
    setMeetingsLoading(true);
    setMeetingsError('');

    meetingPublicApi
      .listActiveMeetings(controller.signal)
      .then((meetings) => {
        setActiveMeetings(meetings ?? []);
        if (!authForm.meetingId && meetings?.length) {
          setAuthForm((prev) => ({
            ...prev,
            meetingId: String(meetings[0].meetingId),
            participantNumber: '',
            gender: '',
          }));
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setMeetingsError(error.message ?? '진행 중인 모임을 불러오지 못했습니다.');
        }
      })
      .finally(() => {
        setMeetingsLoading(false);
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const meetingId = Number(authForm.meetingId);
    if (!meetingId) {
      setParticipantNumbers(null);
      setParticipantNumbersError('');
      return;
    }

    const controller = new AbortController();
    setParticipantNumbersError('');

    meetingPublicApi
      .getParticipantNumbers(meetingId, controller.signal)
      .then((numbers) => {
        setParticipantNumbers(numbers);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setParticipantNumbers(null);
          setParticipantNumbersError(error.message ?? '참가자 번호를 불러오지 못했습니다.');
        }
      });

    return () => controller.abort();
  }, [authForm.meetingId]);

  const candidateNumbers = useMemo(() => {
    if (!participantInfo || !participantNumbers) {
      return [];
    }

    let candidates = [];

    if (participantInfo.gender === 'MALE') {
      candidates = participantNumbers.femaleParticipantNumbers ?? [];
    } else if (participantInfo.gender === 'FEMALE') {
      candidates = participantNumbers.maleParticipantNumbers ?? [];
    }

    if (!Array.isArray(candidates)) {
      return [];
    }

    return [...candidates].sort((a, b) => a - b);
  }, [participantInfo, participantNumbers]);

  const currentStageIndex = Math.max(STAGE_ORDER.indexOf(stage), 0);
  const participantNickname = participantInfo?.nickname ?? '';

  const stageMeta = useMemo(() => {
    const nicknamePrefix = stage === Stage.VOTE && participantNickname ? `${participantNickname}님, ` : '';
    const selectableText =
      selectableCount > 0
        ? `최대 ${selectableCount}명까지 선택 가능한 단계예요.`
        : '원하는 만큼 자유롭게 선택할 수 있는 단계예요.';
    const badgeText = `STEP ${currentStageIndex + 1}`;

    switch (stage) {
      case Stage.AUTH:
        return {
          icon: '🔐',
          iconLabel: '참가자 인증 단계',
          title: '참가자 인증을 완료해 주세요',
          description: '모임과 참가자 정보를 정확히 입력하면 투표를 시작할 수 있어요.',
          className: 'mobile-stage-banner--auth',
          badge: badgeText,
        };
      case Stage.VOTE:
        return {
          icon: '🗳️',
          iconLabel: '투표 단계',
          title: '이제 마음에 드는 상대를 선택할 차례예요',
          description: `${nicknamePrefix}${selectableText}`,
          className: 'mobile-stage-banner--vote',
          badge: badgeText,
        };
      case Stage.COMPLETE:
        return {
          icon: '🎉',
          iconLabel: '투표 완료 단계',
          title: '투표가 성공적으로 제출되었어요',
          description: '맞선택이 되면 진행팀이 개별로 연락드릴게요. 참여해 주셔서 감사합니다!',
          className: 'mobile-stage-banner--complete',
          badge: badgeText,
        };
      default:
        return {
          icon: 'ℹ️',
          iconLabel: '진행 단계',
          title: '진행 상황을 확인하세요',
          description: '',
          className: 'mobile-stage-banner--auth',
          badge: badgeText,
        };
    }
  }, [currentStageIndex, participantNickname, selectableCount, stage]);

  const stageBannerClassName = ['mobile-stage-banner', stageMeta.className, stagePulse && 'mobile-stage-banner--pulse']
    .filter(Boolean)
    .join(' ');
  const stageLabelText = STAGE_LABELS[stage] ?? '단계';
  const stageBadgeText = stageMeta.badge ?? `STEP ${currentStageIndex + 1}`;
  const stageIcon = stageMeta.icon ?? 'ℹ️';
  const stageIconLabel = stageMeta.iconLabel ?? `${stageLabelText} 단계`;
  const stageTitle = stageMeta.title ?? '';
  const stageDescription = stageMeta.description ?? '';

  const handleAuthInputChange = (field) => (event) => {
    setAuthError('');
    setVoteError('');
    const value = event.target.value;
    setAuthForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'meetingId') {
        next.participantNumber = '';
        next.gender = '';
      }
      if (field === 'gender') {
        next.participantNumber = '';
      }
      return next;
    });

    if (field === 'meetingId' || field === 'gender') {
      setParticipantInfo(null);
      setSelectedPartners([]);
      setHasSelectedNone(false);
      setStage(Stage.AUTH);
    }
  };

  const validateAuthForm = () => {
    if (!authForm.meetingId) {
      return '참가할 모임을 선택해주세요.';
    }
    if (!authForm.gender) {
      return '성별을 선택해주세요.';
    }
    if (!authForm.participantNumber) {
      return '참가자 번호를 입력해주세요.';
    }
    if (!authForm.name.trim()) {
      return '이름을 입력해주세요.';
    }
    if (!authForm.accessCode.trim()) {
      return '입장 코드를 입력해주세요.';
    }
    return '';
  };

  const handleAuthenticate = async (event) => {
    event.preventDefault();
    const validationError = validateAuthForm();
    if (validationError) {
      setAuthError(validationError);
      return;
    }

    const meetingId = Number(authForm.meetingId);
    const participantNumber = Number(authForm.participantNumber);
    if (Number.isNaN(participantNumber) || participantNumber <= 0) {
      setAuthError('참가자 번호를 입력해주세요.');
      return;
    }
    const payload = {
      meetingId: meetingId,
      participantNumber: participantNumber,
      gender: authForm.gender,
      name: authForm.name.trim(),
      accessCode: authForm.accessCode.trim(),
    };

    setAuthenticating(true);
    setAuthError('');
    setVoteError('');

    try {
      const authResult = await meetingPublicApi.authenticateParticipant(payload);
      if (!authResult || authResult.message !== true) {
        setAuthError('참가자 인증에 실패했습니다. 입력 정보를 다시 확인해주세요.');
        return;
      }

      const [info, numbers] = await Promise.all([
        meetingPublicApi.getParticipantInfo({
          meetingId,
          participantNumber,
          name: payload.name,
          gender: payload.gender,
        }),
        meetingPublicApi.getParticipantNumbers(meetingId),
      ]);

      setParticipantInfo({
        ...info,
        participantId: info?.participantId ?? authResult?.participantId ?? null,
      });
      setParticipantNumbers(numbers);
      setSelectedPartners([]);
      setHasSelectedNone(false);
      setStage(Stage.VOTE);
    } catch (error) {
      setAuthError(error.message ?? '참가자 인증에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setAuthenticating(false);
    }
  };

  const handleTogglePartner = (partnerNumber) => {
    if (!participantInfo) {
      return;
    }

    setHasSelectedNone(false);
    setSelectedPartners((prev) => {
      if (prev.includes(partnerNumber)) {
        setVoteError('');
        return prev.filter((value) => value !== partnerNumber);
      }

      if (participantInfo.selectablePartnerCount && prev.length >= participantInfo.selectablePartnerCount) {
        setVoteError(`최대 ${participantInfo.selectablePartnerCount}명까지 선택할 수 있어요.`);
        return prev;
      }

      setVoteError('');
      return [...prev, partnerNumber];
    });
  };

  const handleSelectNone = () => {
    setSelectedPartners([]);
    setVoteError('');
    setHasSelectedNone(true);
  };

  const handleSubmitVote = async () => {
    if (!participantInfo) {
      return;
    }

    if (!participantInfo.participantId) {
      setVoteError('참가자 정보를 불러오지 못했습니다. 다시 인증해 주세요.');
      return;
    }

    const targetGender =
      participantInfo.gender === 'MALE'
        ? 'FEMALE'
        : participantInfo.gender === 'FEMALE'
          ? 'MALE'
          : null;

    const votedParticipants = selectedPartners.map((partnerNumber) => {
      let gender = targetGender;

      if (!gender && participantNumbers) {
        if (participantNumbers.maleParticipantNumbers?.includes(partnerNumber)) {
          gender = 'MALE';
        } else if (participantNumbers.femaleParticipantNumbers?.includes(partnerNumber)) {
          gender = 'FEMALE';
        }
      }

      return {
        gender,
        participantNumber: partnerNumber,
      };
    });

    if (votedParticipants.some((participant) => !participant.gender)) {
      setVoteError('선택한 참가자의 정보를 확인할 수 없습니다. 다시 시도해주세요.');
      return;
    }

    setSubmittingVote(true);
    setVoteError('');

    try {
      const abstain = selectedPartners.length === 0;
      await meetingPublicApi.submitVote({
        meetingId: participantInfo.meetingId,
        participantId: participantInfo.participantId,
        voterGender: participantInfo.gender,
        voterParticipantNumber: participantInfo.participantNumber,
        votedParticipants,
        abstain,
      });

      setStage(Stage.COMPLETE);
    } catch (error) {
      setVoteError(error.message ?? '투표 제출에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setSubmittingVote(false);
    }
  };

  const canSubmitVote =
    stage === Stage.VOTE &&
    !submittingVote &&
    (!selectableCount || selectedPartners.length <= selectableCount);

  return (
    <MainLayout>
      <section className="mobile-section">
        <h1 className="mobile-title">Wine and Spark 투표</h1>
        <p className="mobile-description">
          모임에서 인상 깊었던 참가자를 선택하면, 서로가 맞선택 했을 때 바로 매칭됩니다.
        </p>
        <div className="mobile-stage">
          <div className={stageBannerClassName} role="status" aria-live="polite">
            <span className="mobile-stage-banner__icon" role="img" aria-label={stageIconLabel}>
              {stageIcon}
            </span>
            <div className="mobile-stage-banner__content">
              <p className="mobile-stage-banner__label">
                {stageBadgeText}
                <span className="mobile-stage-banner__label-divider" aria-hidden="true">
                  ·
                </span>
                {stageLabelText}
              </p>
              <h2 className="mobile-stage-banner__title">{stageTitle}</h2>
              {stageDescription && <p className="mobile-stage-banner__description">{stageDescription}</p>}
            </div>
          </div>
          <ol className="mobile-stage-steps" aria-label="Wine and Spark 투표 진행 단계">
            {STAGE_ORDER.map((stageKey, index) => {
              const isCompleted = index < currentStageIndex;
              const isActive = index === currentStageIndex;
              const stepClassName = [
                'mobile-stage-step',
                isCompleted && 'mobile-stage-step--completed',
                isActive && 'mobile-stage-step--active',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <li key={stageKey} className={stepClassName} aria-current={isActive ? 'step' : undefined}>
                  <span className="mobile-stage-step__dot">{isCompleted ? '✓' : index + 1}</span>
                  <span className="mobile-stage-step__label">{STAGE_LABELS[stageKey]}</span>
                </li>
              );
            })}
          </ol>
        </div>

        {stage === Stage.AUTH && (
          <div className="mobile-card mobile-card--info">
            <h2 className="mobile-card__title">참가자 인증 안내</h2>
            <p className="mobile-card__body">
              투표를 시작하려면 아래에서 모임과 참가자 정보를 정확히 입력한 뒤 인증을 완료해 주세요. 진행팀이
              안내한 참가자 번호와 입장 코드를 그대로 입력해야 다음 단계로 이동할 수 있습니다.
            </p>
          </div>
        )}

        {stage === Stage.AUTH && (
          <div className="mobile-card">
            <h2 className="mobile-card__title">참가자 인증</h2>
            <form className="mobile-form" onSubmit={handleAuthenticate}>
              <label className="spark-field">
                <span className="spark-field__label">참여 모임</span>
                <select
                  className="spark-input"
                  value={authForm.meetingId}
                  onChange={handleAuthInputChange('meetingId')}
                  disabled={meetingsLoading || activeMeetings.length === 0}
                >
                  <option value="">모임을 선택하세요</option>
                  {activeMeetings.map((meeting) => (
                    <option key={meeting.meetingId} value={meeting.meetingId}>
                      {meeting.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="spark-field">
                <span className="spark-field__label">성별</span>
                <div className="mobile-radio-group">
                  <label className="mobile-radio">
                    <input
                      type="radio"
                      name="auth-gender"
                      value="MALE"
                      checked={authForm.gender === 'MALE'}
                      onChange={handleAuthInputChange('gender')}
                      required
                    />
                    <span>남성</span>
                  </label>
                  <label className="mobile-radio">
                    <input
                      type="radio"
                      name="auth-gender"
                      value="FEMALE"
                      checked={authForm.gender === 'FEMALE'}
                      onChange={handleAuthInputChange('gender')}
                      required
                    />
                    <span>여성</span>
                  </label>
                </div>
              </div>

              <Input
                type="number"
                inputMode="numeric"
                label="참가자 번호"
                placeholder="배정받은 번호를 입력해 주세요."
                value={authForm.participantNumber}
                onChange={handleAuthInputChange('participantNumber')}
                min="1"
                required
              />
              {participantNumbersError && <p className="spark-error-message">{participantNumbersError}</p>}
              <Input
                label="본명"
                placeholder="김와스"
                value={authForm.name}
                onChange={handleAuthInputChange('name')}
                required
              />
              <Input
                label="입장 코드"
                placeholder="모임 진행팀이 안내한 코드를 입력하세요."
                value={authForm.accessCode}
                onChange={handleAuthInputChange('accessCode')}
                required
              />

              {(authError || meetingsError) && (
                <p className="spark-error-message">{authError || meetingsError}</p>
              )}

              <div className="mobile-form__actions">
                <Button type="submit" className="mobile-form__submit" disabled={authenticating}>
                  {authenticating ? '인증 중...' : '입장'}
                </Button>
              </div>
            </form>
          </div>
        )}

        {stage === Stage.VOTE && participantInfo && (
          <>
            <div className="mobile-card mobile-card--info">
              <h2 className="mobile-card__title">참가자 인증이 완료되었어요!</h2>
              <p className="mobile-card__body">
                이제 마음에 드는 상대를 선택해 주세요. 서로가 맞선택하면 매칭이 성사됩니다.
              </p>
            </div>
            <div className="mobile-card">
              <h2 className="mobile-card__title">이성 선택</h2>
              <p className="mobile-card__body">
                {participantInfo.nickname ? `${participantInfo.nickname}님은 ` : ''}
                {selectableCount > 0
                  ? `최대 ${selectableCount}명까지 선택할 수 있어요.`
                  : '선택 가능한 인원에 제한이 없어요.'}
              </p>

              <div className="mobile-chip-row">
                <button
                  type="button"
                  className={`mobile-chip${hasSelectedNone ? ' mobile-chip--selected' : ''}`}
                  onClick={handleSelectNone}
                >
                  선택 없음
                </button>
                {candidateNumbers.map((partnerNumber) => {
                  const isSelected = selectedPartners.includes(partnerNumber);
                  return (
                    <button
                      key={partnerNumber}
                      type="button"
                      className={`mobile-chip${isSelected ? ' mobile-chip--selected' : ''}`}
                      onClick={() => handleTogglePartner(partnerNumber)}
                    >
                      {partnerNumber}번
                    </button>
                  );
                })}
              </div>

              {voteError && <p className="spark-error-message">{voteError}</p>}
              <p className="mobile-card__meta">
                현재 선택: {selectedPartners.length}명
                {selectableCount > 0 ? ` / ${selectableCount}명` : ' (제한 없음)'}
              </p>

              <div className="mobile-form__actions">
                <Button
                  type="button"
                  className="mobile-form__submit"
                  onClick={handleSubmitVote}
                  disabled={!canSubmitVote}
                >
                  {submittingVote ? '제출 중...' : '최종 제출'}
                </Button>
              </div>
            </div>
          </>
        )}

        {stage === Stage.COMPLETE && (
          <>
            <div className="mobile-card mobile-card--info">
              <h2 className="mobile-card__title">투표가 제출되었어요!</h2>
              <p className="mobile-card__body">
                소중한 선택에 감사드립니다. 결과는 매칭이 완료되는 대로 개별 안내드릴게요.
              </p>
            </div>
            <div className="mobile-card">
              <h3 className="mobile-card__title">Love and Spark 안내</h3>
              <Link to="/love-and-spark" className="mobile-service-card">
                <img
                  src={loveHomeImage}
                  alt="Love and Spark 서비스 소개 이미지"
                  className="mobile-service-card__image"
                />
                <div className="mobile-service-card__meta">
                  <strong className="mobile-service-card__title">Love and Spark 둘러보기</strong>
                  <span className="mobile-service-card__description">
                    더 많은 만남이 궁금하다면 Love and Spark를 확인해 보세요. 새로운 연애의 시작을 도와드릴게요.
                  </span>
                </div>
              </Link>
            </div>
          </>
        )}
      </section>
    </MainLayout>
  );
};

export default WindAndSparkVotePage;
