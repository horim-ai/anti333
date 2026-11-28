/**
 * LocalStorage 기반 학생 학습 상태 관리 유틸리티
 * 학생 식별: 4자리 학번(studentId)과 학생 이름(studentName)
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
      studentName: data.studentName || '',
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
      studentName: data.studentName || existing.studentName || '',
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

/**
 * 현재 브라우저(LocalStorage)에 저장된 모든 학생 학습 데이터 조회 (학번 오름차순)
 */
export const getAllStudentsData = () => {
  const results = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
      try {
        const parsed = JSON.parse(localStorage.getItem(key));
        if (parsed && parsed.studentId) {
          results.push(parsed);
        }
      } catch (e) {
        console.error('Failed to parse student record:', key, e);
      }
    }
  }
  return results.sort((a, b) => String(a.studentId).localeCompare(String(b.studentId)));
};

/**
 * 특정 학생 데이터 삭제 (교사용 관리 기능)
 */
export const deleteStudentData = (studentId) => {
  if (!studentId) return;
  localStorage.removeItem(`${STORAGE_KEY_PREFIX}${studentId}`);
};

