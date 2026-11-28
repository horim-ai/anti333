/**
 * LocalStorage 기반 학생 학습 상태 관리 유틸리티
 * 중요: 학생 이름은 수집/저장하지 않으며, 오직 4자리 학번(studentId)으로만 식별합니다.
 */

const STORAGE_KEY_PREFIX = 'algostep_student_';
const ACTIVE_SESSION_KEY = 'algostep_current_student_id';

export const getStudentData = (studentId) => {
  if (!studentId || studentId.length !== 4) return null;
  const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${studentId}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse student data', e);
    return null;
  }
};

export const saveStudentData = (studentId, data) => {
  if (!studentId || studentId.length !== 4) return false;
  try {
    const existing = getStudentData(studentId) || {
      studentId,
      createdAt: new Date().toISOString(),
      currentLesson: 1,
      lessonsProgress: {
        1: { completed: false, score: 0, tries: 0 },
        2: { completed: false, score: 0, tries: 0 },
        3: { completed: false, score: 0, tries: 0 },
        4: { completed: false, score: 0, tries: 0 }
      }
    };
    const updated = {
      ...existing,
      ...data,
      lastUpdatedAt: new Date().toISOString()
    };
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${studentId}`, JSON.stringify(updated));
    return true;
  } catch (e) {
    console.error('Failed to save student data', e);
    return false;
  }
};

export const getActiveStudentId = () => {
  return localStorage.getItem(ACTIVE_SESSION_KEY);
};

export const setActiveStudentId = (studentId) => {
  if (studentId) {
    localStorage.setItem(ACTIVE_SESSION_KEY, studentId);
  } else {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  }
};

export const clearStudentSession = () => {
  localStorage.removeItem(ACTIVE_SESSION_KEY);
};
