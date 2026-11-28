/**
 * Google Apps Script Web App 통신 유틸리티
 */

const SHEET_URL_KEY = 'algostep_teacher_sheet_url';
export const DEFAULT_SHEET_URL = 'https://script.google.com/macros/s/AKfycbws_brJHyXLQAsFeZ3vB22_I2TApV3kpppJvV9-RaUVs7BClk2KVjEw6pq8r6W8KVs/exec';

export const getSheetUrl = () => {
  return localStorage.getItem(SHEET_URL_KEY) || DEFAULT_SHEET_URL;
};

export const setSheetUrl = (url) => {
  if (url) {
    localStorage.setItem(SHEET_URL_KEY, url.trim());
  } else {
    localStorage.removeItem(SHEET_URL_KEY);
  }
};

/**
 * 학습 결과를 구글 스프레드시트로 전송
 * @param {Object} studentData 학생 전체 상태 객체
 * @param {boolean} isFinalSubmitted 최종 제출 버튼을 눌렀는지 여부
 * @returns {Promise<boolean>}
 */
export const sendToGoogleSheet = async (studentData, isFinalSubmitted = false) => {
  const sheetUrl = getSheetUrl();
  if (!sheetUrl) {
    console.warn('Google Sheet URL is not configured.');
    return { success: false, reason: 'NO_URL' };
  }

  const lessons = studentData.lessonsProgress || {};
  const s1 = lessons[1]?.score || 0;
  const s2 = lessons[2]?.score || 0;
  const s3 = lessons[3]?.score || 0;
  const s4 = lessons[4]?.score || 0;
  const scores = [s1, s2, s3, s4];
  const avg = Math.round(scores.reduce((a, b) => a + b, 0) / 4);
  const completedCount = Object.values(lessons).filter(l => l.completed).length;

  const payload = {
    studentId: studentData.studentId,
    studentName: studentData.studentName,
    score1: s1,
    score2: s2,
    score3: s3,
    score4: s4,
    avgScore: avg,
    completedCount: completedCount,
    isFinalSubmitted: isFinalSubmitted,
    clientTimestamp: new Date().toISOString()
  };

  try {
    // Google Apps Script는 mode: 'no-cors' 및 Content-Type: 'text/plain'으로 요청 시 브라우저 CORS 문제 없이 수신함
    await fetch(sheetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    return { success: true };
  } catch (err) {
    console.error('Failed to send data to Google Sheet', err);
    return { success: false, reason: err.message };
  }
};
