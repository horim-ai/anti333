-- [선생님용] Supabase 데이터베이스 테이블 및 권한 설정 SQL
-- 사용 방법:
-- 1. Supabase 프로젝트 대시보드 접속 -> 좌측 메뉴 [SQL Editor] 클릭
-- 2. [New query] 클릭 후 아래 SQL 전체를 복사하여 붙여넣고 [Run] 실행

CREATE TABLE IF NOT EXISTS public.student_results (
  student_id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL DEFAULT '',
  score1 INTEGER NOT NULL DEFAULT 0,
  score2 INTEGER NOT NULL DEFAULT 0,
  score3 INTEGER NOT NULL DEFAULT 0,
  score4 INTEGER NOT NULL DEFAULT 0,
  avg_score INTEGER NOT NULL DEFAULT 0,
  completed_count INTEGER NOT NULL DEFAULT 0,
  is_final_submitted BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS(Row Level Security) 활성화 및 익명(anon) 학생/교사 읽기·쓰기 정책
ALTER TABLE public.student_results ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public select" ON public.student_results;
CREATE POLICY "Allow public select"
  ON public.student_results FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Allow public insert" ON public.student_results;
CREATE POLICY "Allow public insert"
  ON public.student_results FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update" ON public.student_results;
CREATE POLICY "Allow public update"
  ON public.student_results FOR UPDATE
  USING (true)
  WITH CHECK (true);
