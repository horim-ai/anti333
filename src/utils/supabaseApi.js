import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL_KEY = 'algostep_supabase_url';
const SUPABASE_ANON_KEY = 'algostep_supabase_anon_key';

export const getSupabaseConfig = () => {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  const localUrl = localStorage.getItem(SUPABASE_URL_KEY) || '';
  const localKey = localStorage.getItem(SUPABASE_ANON_KEY) || '';

  return {
    url: (localUrl || envUrl).trim(),
    anonKey: (localKey || envKey).trim(),
    source: localUrl ? 'local' : envUrl ? 'env' : 'none'
  };
};

export const setSupabaseConfig = (url, anonKey) => {
  if (url && url.trim()) {
    localStorage.setItem(SUPABASE_URL_KEY, url.trim());
  } else {
    localStorage.removeItem(SUPABASE_URL_KEY);
  }
  if (anonKey && anonKey.trim()) {
    localStorage.setItem(SUPABASE_ANON_KEY, anonKey.trim());
  } else {
    localStorage.removeItem(SUPABASE_ANON_KEY);
  }
};

export const getSupabaseClient = () => {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey) return null;
  try {
    return createClient(url, anonKey);
  } catch (e) {
    console.error('Invalid Supabase client config:', e);
    return null;
  }
};

/**
 * 학생 학습 결과를 Supabase student_results 테이블에 upsert (학번 기준 덮어쓰기)
 */
export const sendToSupabase = async (studentData, isFinalSubmitted = false) => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, reason: 'NO_CONFIG' };
  }

  const lessons = studentData.lessonsProgress || {};
  const s1 = lessons[1]?.score || 0;
  const s2 = lessons[2]?.score || 0;
  const s3 = lessons[3]?.score || 0;
  const s4 = lessons[4]?.score || 0;
  const avg = Math.round((s1 + s2 + s3 + s4) / 4);
  const completedCount = [1, 2, 3, 4].filter(id => lessons[id]?.completed).length;

  const row = {
    student_id: String(studentData.studentId),
    student_name: String(studentData.studentName || ''),
    score1: s1,
    score2: s2,
    score3: s3,
    score4: s4,
    avg_score: avg,
    completed_count: completedCount,
    is_final_submitted: Boolean(isFinalSubmitted),
    updated_at: new Date().toISOString()
  };

  try {
    const { error } = await supabase
      .from('student_results')
      .upsert(row, { onConflict: 'student_id' });

    if (error) {
      return { success: false, reason: error.message };
    }
    return { success: true };
  } catch (err) {
    return { success: false, reason: err.message };
  }
};

/**
 * 교사용 결과 페이지에서 Supabase 전체 학생 결과 조회
 */
export const fetchFromSupabase = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      reason: 'Supabase Project URL 및 Anon Key가 설정되지 않았습니다. [연동 설정]에서 먼저 입력해 주세요.',
      data: []
    };
  }

  try {
    const { data, error } = await supabase
      .from('student_results')
      .select('*')
      .order('student_id', { ascending: true });

    if (error) {
      return { success: false, reason: error.message, data: [] };
    }

    const formatted = (data || []).map((row) => ({
      studentId: row.student_id,
      studentName: row.student_name || '-',
      score1: row.score1 || 0,
      score2: row.score2 || 0,
      score3: row.score3 || 0,
      score4: row.score4 || 0,
      avgScore: row.avg_score || 0,
      completedCount: row.completed_count || 0,
      completedText: `${row.completed_count || 0}/4`,
      statusText: row.is_final_submitted ? '최종제출완료' : (row.completed_count === 4 ? '단원완료' : '학습진행중'),
      timestamp: row.updated_at ? new Date(row.updated_at).toLocaleString('ko-KR') : '-'
    }));

    return { success: true, data: formatted };
  } catch (err) {
    return { success: false, reason: err.message, data: [] };
  }
};
