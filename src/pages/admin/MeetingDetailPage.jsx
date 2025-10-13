import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout.jsx';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import AdminModal from '../../components/admin/AdminModal.jsx';
import { adminApi } from '../../api/adminApi.js';

const STATUS_LABEL = {
  SCHEDULED: '예정',
  FINISHED: '종료',
  CANCELLED: '취소',
};

const GENDER_LABEL = {
  MALE: '남성',
  FEMALE: '여성',
  OTHER: '기타',
  UNKNOWN: '미입력',
};

const VOTE_STATUS_LABEL = {
  NOT_SUBMITTED: '미투표',
  SUBMITTED: '투표 완료',
  ABSTAINED: '기권',
};

const buildMatchKey = (participantIdA, participantIdB) => {
  if (participantIdA == null || participantIdB == null) return null;
  const [first, second] = [Number(participantIdA), Number(participantIdB)].sort((a, b) => a - b);
  return `${first}-${second}`;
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

const buildInitialParticipantForm = () => ({
  participantId: null,
  name: '',
  phoneNumber: '',
  gender: 'FEMALE',
  participantNumber: '',
  serviceFee: '',
  selectablePartnerCount: '2',
});

const MeetingDetailPage = () => {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [participantModalOpen, setParticipantModalOpen] = useState(false);
  const [participantForm, setParticipantForm] = useState(buildInitialParticipantForm);
  const [participantSubmitting, setParticipantSubmitting] = useState(false);
  const [participantError, setParticipantError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchMeeting = async () => {
      try {
        const detail = await adminApi.getMeetingDetail(meetingId, controller.signal);
        if (isMounted) {
          setMeeting(detail);
          setPageError('');
        }
      } catch (fetchError) {
        if (fetchError.name === 'AbortError') {
          return;
        }
        console.error('[MeetingDetailPage] getMeetingDetail failed', fetchError);
        if (isMounted) {
          setPageError(fetchError.message ?? '모임 정보를 불러오지 못했습니다.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMeeting();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [meetingId]);

  const participantsById = useMemo(() => {
    if (!meeting?.participants) return {};
    return meeting.participants.reduce((acc, participant) => {
      acc[participant.participantId] = participant;
      return acc;
    }, {});
  }, [meeting]);

  const sortedParticipants = useMemo(() => {
    if (!meeting?.participants) return [];
    const genderPriority = {
      MALE: 0,
      FEMALE: 1,
      OTHER: 2,
      UNKNOWN: 3,
    };
    return meeting.participants
      .slice()
      .sort((participantA, participantB) => {
        const normalizedGenderA = (participantA.gender ?? 'UNKNOWN').toUpperCase();
        const normalizedGenderB = (participantB.gender ?? 'UNKNOWN').toUpperCase();
        const genderRankA = genderPriority[normalizedGenderA] ?? genderPriority.UNKNOWN;
        const genderRankB = genderPriority[normalizedGenderB] ?? genderPriority.UNKNOWN;
        if (genderRankA !== genderRankB) {
          return genderRankA - genderRankB;
        }

        const numberA =
          participantA.participantNumber == null
            ? Number.MAX_SAFE_INTEGER
            : Number(participantA.participantNumber);
        const numberB =
          participantB.participantNumber == null
            ? Number.MAX_SAFE_INTEGER
            : Number(participantB.participantNumber);
        if (numberA !== numberB) {
          return numberA - numberB;
        }
        return (participantA.name ?? '').localeCompare(participantB.name ?? '');
      });
  }, [meeting]);

  const votesByVoterId = useMemo(() => {
    if (!meeting?.votes) return {};
    return meeting.votes.reduce((acc, vote) => {
      if (!acc[vote.voterId]) {
        acc[vote.voterId] = [];
      }
      acc[vote.voterId].push(vote.votedId);
      return acc;
    }, {});
  }, [meeting]);

  const votesByTargetId = useMemo(() => {
    if (!meeting?.votes) return {};
    return meeting.votes.reduce((acc, vote) => {
      if (!acc[vote.votedId]) {
        acc[vote.votedId] = [];
      }
      acc[vote.votedId].push(vote.voterId);
      return acc;
    }, {});
  }, [meeting]);

  const voteStatusesByParticipantId = useMemo(() => {
    if (!meeting?.voteStatuses) return {};
    return meeting.voteStatuses.reduce((acc, voteStatus) => {
      acc[voteStatus.participantId] = voteStatus.status;
      return acc;
    }, {});
  }, [meeting]);

  const matchKeySet = useMemo(() => {
    if (!meeting?.matches) return new Set();
    return meeting.matches.reduce((acc, match) => {
      const key = buildMatchKey(match.participant1Id, match.participant2Id);
      if (key) {
        acc.add(key);
      }
      return acc;
    }, new Set());
  }, [meeting]);

  const mutualMatches = useMemo(() => {
    if (!meeting?.matches?.length) return [];
    return meeting.matches
      .map((match) => {
        const participantA = participantsById[match.participant1Id];
        const participantB = participantsById[match.participant2Id];
        if (!participantA || !participantB) {
          return null;
        }

        const formatMatchParticipant = (label, participant) => {
          const numberText =
            participant.participantNumber != null ? `${participant.participantNumber}호` : '번호 미지정';
          const nameText = participant.name ?? '-';
          return `${label} ${numberText} ${nameText}`;
        };

        const getGenderKey = (participant) => (participant?.gender ?? 'UNKNOWN').toString().toUpperCase();
        const isMale = (participant) => getGenderKey(participant) === 'MALE';
        const isFemale = (participant) => getGenderKey(participant) === 'FEMALE';

        const maleParticipant = isMale(participantA) ? participantA : isMale(participantB) ? participantB : null;
        const femaleParticipant = isFemale(participantA) ? participantA : isFemale(participantB) ? participantB : null;

        const orderedParticipants = [];
        if (maleParticipant) {
          orderedParticipants.push({ participant: maleParticipant, label: '남자' });
        }
        if (femaleParticipant) {
          orderedParticipants.push({ participant: femaleParticipant, label: '여자' });
        }

        const includedIds = new Set(orderedParticipants.map((entry) => entry.participant.participantId));
        [participantA, participantB].forEach((participant) => {
          if (!includedIds.has(participant.participantId)) {
            const genderKey = getGenderKey(participant);
            orderedParticipants.push({
              participant,
              label: GENDER_LABEL[genderKey] ?? '참가자',
            });
          }
        });

        const key = buildMatchKey(match.participant1Id, match.participant2Id);
        if (!key) {
          return null;
        }

        const lines = orderedParticipants.map(({ participant, label }) =>
          formatMatchParticipant(label, participant),
        );
        const maleNumberRaw = maleParticipant?.participantNumber;
        let maleNumber = Number.MAX_SAFE_INTEGER;
        if (maleNumberRaw != null && maleNumberRaw !== '') {
          const parsedMaleNumber = Number(maleNumberRaw);
          maleNumber = Number.isNaN(parsedMaleNumber) ? Number.MAX_SAFE_INTEGER : parsedMaleNumber;
        }
        return {
          key,
          text: lines.join(', '),
          lines,
          maleNumber,
        };
      })
      .filter(Boolean)
      .sort((matchA, matchB) => matchA.maleNumber - matchB.maleNumber)
      .map(({ maleNumber, ...rest }) => rest);
  }, [meeting, participantsById]);

  const openParticipantModal = (participant = null) => {
    if (participant) {
      setParticipantForm({
        participantId: participant.participantId,
        name: participant.name ?? '',
        phoneNumber: participant.phoneNumber ?? '',
        gender: participant.gender ?? 'UNKNOWN',
        participantNumber: String(participant.participantNumber ?? ''),
        serviceFee:
          participant.serviceFee == null || Number.isNaN(Number(participant.serviceFee))
            ? ''
            : String(participant.serviceFee),
        selectablePartnerCount: String(participant.selectablePartnerCount ?? '2'),
      });
    } else {
      setParticipantForm(buildInitialParticipantForm());
    }
    setParticipantError('');
    setParticipantModalOpen(true);
  };

  const closeParticipantModal = () => {
    setParticipantModalOpen(false);
    setParticipantSubmitting(false);
  };

  const handleParticipantChange = (event) => {
    const { name, value } = event.target;
    setParticipantForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleParticipantSubmit = async (event) => {
    event.preventDefault();
    if (!meeting) return;

    const trimmedName = participantForm.name.trim();
    const trimmedPhoneNumber = participantForm.phoneNumber.trim();
    const participantNumberRaw = String(participantForm.participantNumber ?? '').trim();
    const serviceFeeRaw = String(participantForm.serviceFee ?? '').trim();
    const selectablePartnerCountRaw = String(participantForm.selectablePartnerCount ?? '').trim();

    if (!trimmedName || !participantNumberRaw || !trimmedPhoneNumber) {
      setParticipantError('참가자 정보를 모두 입력해주세요.');
      return;
    }

    if (serviceFeeRaw === '') {
      setParticipantError('서비스 요금을 입력해주세요.');
      return;
    }

    setParticipantSubmitting(true);
    setParticipantError('');

    const parsedParticipantNumber = Number(participantNumberRaw);
    const parsedSelectablePartnerCount = Number(selectablePartnerCountRaw === '' ? '2' : selectablePartnerCountRaw);
    const parsedServiceFee = Number(serviceFeeRaw);

    if (
      Number.isNaN(parsedParticipantNumber) ||
      !Number.isInteger(parsedParticipantNumber) ||
      parsedParticipantNumber <= 0 ||
      Number.isNaN(parsedServiceFee) ||
      !Number.isInteger(parsedServiceFee) ||
      parsedServiceFee < 0 ||
      Number.isNaN(parsedSelectablePartnerCount) ||
      !Number.isInteger(parsedSelectablePartnerCount) ||
      parsedSelectablePartnerCount <= 0
    ) {
      setParticipantError('참가자 번호, 선택 가능 인원, 서비스 요금을 올바르게 입력해주세요.');
      setParticipantSubmitting(false);
      return;
    }

    const payload = {
      name: trimmedName,
      phoneNumber: trimmedPhoneNumber,
      participantNumber: parsedParticipantNumber,
      serviceFee: parsedServiceFee,
      gender: participantForm.gender,
      selectablePartnerCount: parsedSelectablePartnerCount,
    };

    try {
      if (participantForm.participantId) {
        await adminApi.updateParticipant(meetingId, participantForm.participantId, payload);
      } else {
        await adminApi.addParticipant(meetingId, payload);
      }
      const refreshed = await adminApi.getMeetingDetail(meetingId);
      setMeeting(refreshed);
      setPageError('');
      closeParticipantModal();
    } catch (submitError) {
      console.error('[MeetingDetailPage] participant submit failed', submitError);
      setParticipantError('참가자 저장 중 문제가 발생했습니다.');
    } finally {
      setParticipantSubmitting(false);
    }
  };

  const handleRemoveParticipant = async (participantId) => {
    if (!meeting) return;
    const target = participantsById[participantId];
    const confirmed = window.confirm(`'${target?.name || '참가자'}' 정보를 삭제하시겠습니까? 삭제 후 복구할 수 없습니다.`);
    if (!confirmed) {
      return;
    }
    try {
      const { success } = await adminApi.removeParticipant(meetingId, participantId);
      if (success === false) {
        throw new Error('삭제 결과가 성공으로 돌아오지 않았습니다.');
      }
      const refreshed = await adminApi.getMeetingDetail(meetingId);
      setMeeting(refreshed);
      setPageError('');
    } catch (removeError) {
      console.error('[MeetingDetailPage] remove participant failed', removeError);
      setPageError(removeError.message ?? '참가자를 삭제하지 못했습니다.');
    }
  };

  const handleDeleteMeeting = async () => {
    if (!meeting) return;
    const confirmed = window.confirm(
      `'${meeting.name}' 모임을 삭제하시겠습니까? 삭제 시 모든 참가자 및 매칭 데이터가 함께 제거됩니다.`,
    );
    if (!confirmed) {
      return;
    }

    setDeleting(true);
    try {
      await adminApi.deleteMeeting(meetingId);
      navigate('/admin/meetings', { replace: true });
    } catch (deleteError) {
      console.error('[MeetingDetailPage] deleteMeeting failed', deleteError);
      setPageError(deleteError.message ?? '모임을 삭제하지 못했습니다.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="admin-page">
          <div className="admin-card admin-card--center">모임 정보를 불러오는 중입니다...</div>
        </div>
      </AdminLayout>
    );
  }

  if (pageError && !meeting) {
    return (
      <AdminLayout>
        <div className="admin-page">
          <div className="admin-card admin-card--center">
            <p>{pageError}</p>
            <Link to="/admin/meetings" className="spark-button spark-button--secondary">
              목록으로 돌아가기
            </Link>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!meeting) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="admin-page">
        {pageError && (
          <div className="admin-alert" role="alert">
            {pageError}
          </div>
        )}
        <header className="admin-page__header admin-page__header--detail">
          <div>
            <Link to="/admin/meetings" className="spark-button spark-button--ghost">
              ← 모임 목록으로
            </Link>
            <h1>{meeting.name}</h1>
            <p>모임 정보를 확인하고 참가자 관리를 진행하세요.</p>
          </div>
          <div className="admin-header__meta">
            <span className={`admin-badge admin-badge--${meeting.status.toLowerCase()}`}>
              {STATUS_LABEL[meeting.status] ?? meeting.status}
            </span>
            <Button variant="secondary" onClick={() => openParticipantModal(null)}>
              + 참가자 추가
            </Button>
            <Button variant="danger" onClick={handleDeleteMeeting} disabled={deleting}>
              {deleting ? '삭제 중...' : '모임 삭제'}
            </Button>
          </div>
        </header>

        <section className="admin-card">
          <div className="admin-card__header">
            <h2>모임 정보</h2>
          </div>
          <div className="admin-grid admin-grid--info">
            <div>
              <span className="admin-grid__label">모임 이름</span>
              <strong className="admin-grid__value">{meeting.name}</strong>
            </div>
            <div>
              <span className="admin-grid__label">모임 날짜</span>
              <strong className="admin-grid__value">{formatDateTime(meeting.meetingDate)}</strong>
            </div>
            <div>
              <span className="admin-grid__label">장소</span>
              <strong className="admin-grid__value">{meeting.location || '-'}</strong>
            </div>
            <div>
              <span className="admin-grid__label">접속 코드</span>
              <strong className="admin-grid__value">{meeting.accessCode}</strong>
            </div>
          </div>
        </section>

        {mutualMatches.length > 0 && (
          <section className="admin-card">
            <div className="admin-card__header">
              <h2>상호 매칭 커플</h2>
              <span className="admin-card__meta">{mutualMatches.length}쌍</span>
            </div>
            <ul className="admin-match-summary">
              {mutualMatches.map((match) => (
                <li key={match.key} className="admin-match-summary__item">
                  <span className="admin-match-summary__icon" aria-hidden="true">
                    ✨
                  </span>
                  <div className="admin-match-summary__text">
                    <span className="admin-match-summary__label">매칭 성공</span>
                    <div className="admin-match-summary__lines">
                      {match.lines.map((line, index) => (
                        <span key={`${match.key}-${index}`} className="admin-match-summary__line">
                          {line}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="admin-card">
          <div className="admin-card__header">
            <h2>참가자 관리</h2>
            <span className="admin-card__meta">{sortedParticipants.length}명 참가</span>
          </div>

          {sortedParticipants.length === 0 ? (
            <div className="admin-card__empty">
              등록된 참가자가 없습니다.{' '}
              <button type="button" onClick={() => openParticipantModal(null)}>
                참가자를 추가해보세요.
              </button>
            </div>
          ) : (
            <div className="admin-table__wrapper">
              <table className="admin-table meeting-participants-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>이름</th>
                    <th>전화번호</th>
                    <th>서비스 요금</th>
                    <th>성별</th>
                    <th>선택 가능 인원</th>
                    <th>내가 선택한 이성</th>
                    <th>나를 선택한 이성</th>
                    <th>액션</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedParticipants.map((participant) => {
                    const normalizedGender = (participant.gender ?? 'UNKNOWN').toString().toUpperCase();
                    const genderKey = ['MALE', 'FEMALE', 'OTHER', 'UNKNOWN'].includes(normalizedGender)
                      ? normalizedGender
                      : 'UNKNOWN';
                    const genderClass = `meeting-participants__row--${genderKey.toLowerCase()}`;
                    const rowClassName = ['meeting-participants__row', genderClass].filter(Boolean).join(' ');
                    const voteStatusKey = voteStatusesByParticipantId[participant.participantId] ?? null;
                    const selectedPartnerEntries = (votesByVoterId[participant.participantId] ?? [])
                      .map((selectedId, index) => {
                        const selectedParticipant = participantsById[selectedId];
                        const selectedNumberRaw = selectedParticipant?.participantNumber;
                        const selectedNumber =
                          selectedNumberRaw == null || selectedNumberRaw === ''
                            ? null
                            : Number(selectedNumberRaw);
                        const matchKey = buildMatchKey(participant.participantId, selectedId);
                        return {
                          key: matchKey ?? `${participant.participantId}-${selectedId}-${index}`,
                          selectedNumber,
                          isMatchedSelection: Boolean(selectedParticipant && matchKey && matchKeySet.has(matchKey)),
                        };
                      })
                      .sort((entryA, entryB) => {
                        const numberA = entryA.selectedNumber == null ? Number.MAX_SAFE_INTEGER : entryA.selectedNumber;
                        const numberB = entryB.selectedNumber == null ? Number.MAX_SAFE_INTEGER : entryB.selectedNumber;
                        if (numberA !== numberB) {
                          return numberA - numberB;
                        }
                        return 0;
                      });
                    const selectedByPartnerEntries = (votesByTargetId[participant.participantId] ?? [])
                      .map((voterId, index) => {
                        const voterParticipant = participantsById[voterId];
                        const voterNumberRaw = voterParticipant?.participantNumber;
                        const voterNumber =
                          voterNumberRaw == null || voterNumberRaw === '' ? null : Number(voterNumberRaw);
                        const matchKey = buildMatchKey(participant.participantId, voterId);
                        return {
                          key: matchKey ?? `${voterId}-${participant.participantId}-selected-by-${index}`,
                          selectedNumber: voterNumber,
                          isMatchedSelection: Boolean(voterParticipant && matchKey && matchKeySet.has(matchKey)),
                        };
                      })
                      .sort((entryA, entryB) => {
                        const numberA = entryA.selectedNumber == null ? Number.MAX_SAFE_INTEGER : entryA.selectedNumber;
                        const numberB = entryB.selectedNumber == null ? Number.MAX_SAFE_INTEGER : entryB.selectedNumber;
                        if (numberA !== numberB) {
                          return numberA - numberB;
                        }
                        return 0;
                      });
                    let selectionCellContent;
                    if (voteStatusKey === 'NOT_SUBMITTED') {
                      const numberLabel =
                        participant.participantNumber != null && participant.participantNumber !== ''
                          ? `${participant.participantNumber}번`
                          : '번호 미지정';
                      selectionCellContent = (
                        <div className="meeting-participants__selection-list">
                          <span className="meeting-participants__selection meeting-participants__selection--not-submitted">
                            {`${VOTE_STATUS_LABEL.NOT_SUBMITTED}`}
                          </span>
                        </div>
                      );
                    } else if (voteStatusKey === 'ABSTAINED') {
                      const numberLabel =
                        participant.participantNumber != null && participant.participantNumber !== ''
                          ? `${participant.participantNumber}번`
                          : '번호 미지정';
                      selectionCellContent = (
                        <div className="meeting-participants__selection-list">
                          <span className="meeting-participants__selection meeting-participants__selection--abstained">
                            {`${VOTE_STATUS_LABEL.ABSTAINED}`}
                          </span>
                        </div>
                      );
                    } else if (selectedPartnerEntries.length > 0) {
                      selectionCellContent = (
                        <div className="meeting-participants__selection-list">
                          {selectedPartnerEntries.map((entry) => {
                            const selectionClassName = [
                              'meeting-participants__selection',
                              entry.isMatchedSelection && 'meeting-participants__selection--matched',
                            ]
                              .filter(Boolean)
                              .join(' ');
                            const displayValue =
                              entry.selectedNumber != null ? entry.selectedNumber : '번호 미지정';
                            return (
                              <span key={entry.key} className={selectionClassName}>
                                {displayValue}
                              </span>
                            );
                          })}
                        </div>
                      );
                    } else {
                      selectionCellContent = (
                        <div className="meeting-participants__selection-list">
                          <span className="meeting-participants__selection meeting-participants__selection--no-selection">
                            선택 없음
                          </span>
                        </div>
                      );
                    }
                    let selectedByCellContent;
                    if (selectedByPartnerEntries.length > 0) {
                      selectedByCellContent = (
                        <div className="meeting-participants__selection-list">
                          {selectedByPartnerEntries.map((entry) => {
                            const selectionClassName = [
                              'meeting-participants__selection',
                              entry.isMatchedSelection && 'meeting-participants__selection--matched',
                            ]
                              .filter(Boolean)
                              .join(' ');
                            const displayValue =
                              entry.selectedNumber != null ? entry.selectedNumber : '번호 미지정';
                            return (
                              <span key={entry.key} className={selectionClassName}>
                                {displayValue}
                              </span>
                            );
                          })}
                        </div>
                      );
                    } else {
                      selectedByCellContent = (
                        <div className="meeting-participants__selection-list">
                          <span className="meeting-participants__selection meeting-participants__selection--no-selection">
                            선택 없음
                          </span>
                        </div>
                      );
                    }
                    return (
                      <tr key={participant.participantId} className={rowClassName}>
                        <td>{participant.participantNumber ?? '-'}</td>
                        <td>{participant.name}</td>
                        <td>{participant.phoneNumber || '-'}</td>
                        <td>{participant.serviceFee ?? '-'}</td>
                        <td>{GENDER_LABEL[genderKey] ?? genderKey}</td>
                        <td>{participant.selectablePartnerCount}</td>
                        <td>{selectionCellContent}</td>
                        <td>{selectedByCellContent}</td>
                        <td className="admin-table__actions">
                          <Button
                            variant="secondary"
                            onClick={() => openParticipantModal(participant)}
                            className="admin-table__action"
                          >
                            수정
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => handleRemoveParticipant(participant.participantId)}
                            className="admin-table__action"
                          >
                            삭제
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {meeting.status === 'FINISHED' && (
          <section className="admin-card">
            <div className="admin-card__header">
              <h2>투표 및 매칭 결과</h2>
              <span className="admin-card__meta">
                투표 {meeting.votes.length}건 · 매칭 {meeting.matches.length}쌍
              </span>
            </div>
            <div className="admin-grid admin-grid--results">
              <div className="admin-result">
                <h3>투표 현황</h3>
                {meeting.votes.length === 0 ? (
                  <p className="admin-card__empty">투표 데이터가 없습니다.</p>
                ) : (
                  <table className="admin-table admin-table--compact">
                    <thead>
                      <tr>
                        <th>투표자</th>
                        <th>선택한 참가자</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meeting.votes.map((vote, index) => (
                        <tr key={`${vote.voterId}-${vote.votedId}-${index}`}>
                          <td>{participantsById[vote.voterId]?.name ?? vote.voterId}</td>
                          <td>{participantsById[vote.votedId]?.name ?? vote.votedId}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <div className="admin-result">
                <h3>매칭 결과</h3>
                {meeting.matches.length === 0 ? (
                  <p className="admin-card__empty">매칭된 커플이 없습니다.</p>
                ) : (
                  <table className="admin-table admin-table--compact">
                    <thead>
                      <tr>
                        <th>참가자 A</th>
                        <th>참가자 B</th>
                      </tr>
                    </thead>
                    <tbody>
                      {meeting.matches.map((match, index) => (
                        <tr key={`${match.participant1Id}-${match.participant2Id}-${index}`}>
                          <td>{participantsById[match.participant1Id]?.name ?? match.participant1Id}</td>
                          <td>{participantsById[match.participant2Id]?.name ?? match.participant2Id}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      <AdminModal
        title={participantForm.participantId ? '참가자 수정' : '새 참가자 추가'}
        isOpen={participantModalOpen}
        onClose={closeParticipantModal}
        footer={
          <div className="admin-modal__actions">
            <Button type="button" variant="secondary" onClick={closeParticipantModal} disabled={participantSubmitting}>
              취소
            </Button>
            <Button type="submit" form="participant-form" disabled={participantSubmitting}>
              {participantSubmitting ? '저장 중...' : '저장'}
            </Button>
          </div>
        }
      >
        <form id="participant-form" className="admin-form" onSubmit={handleParticipantSubmit}>
          <Input
            name="name"
            label="이름"
            placeholder="예: 김나영"
            value={participantForm.name}
            onChange={handleParticipantChange}
            required
          />
          <Input
            name="phoneNumber"
            label="전화번호"
            placeholder="예: 010-1234-5678"
            value={participantForm.phoneNumber}
            onChange={handleParticipantChange}
            required
          />
          <Input
            name="participantNumber"
            type="number"
            min="1"
            label="참가자 번호"
            placeholder="예: 1"
            value={participantForm.participantNumber}
            onChange={handleParticipantChange}
            required
          />

          <div className="spark-field">
            <span className="spark-field__label">성별</span>
            <div className="admin-radio-group">
              <label className="admin-radio">
                <input
                  type="radio"
                  name="gender"
                  value="MALE"
                  checked={participantForm.gender === 'MALE'}
                  onChange={handleParticipantChange}
                  required
                />
                <span>남성</span>
              </label>
              <label className="admin-radio">
                <input
                  type="radio"
                  name="gender"
                  value="FEMALE"
                  checked={participantForm.gender === 'FEMALE'}
                  onChange={handleParticipantChange}
                  required
                />
                <span>여성</span>
              </label>
            </div>
          </div>

          <Input
            name="selectablePartnerCount"
            type="number"
            min="1"
            label="선택 가능 인원"
            placeholder="예: 2"
            value={participantForm.selectablePartnerCount}
            onChange={handleParticipantChange}
          />
          <Input
            name="serviceFee"
            type="number"
            min="0"
            label="서비스 요금"
            placeholder="예: 10000"
            value={participantForm.serviceFee}
            onChange={handleParticipantChange}
            required
          />
          {participantError && <p className="admin-form__error">{participantError}</p>}
        </form>
      </AdminModal>
    </AdminLayout>
  );
};

export default MeetingDetailPage;
