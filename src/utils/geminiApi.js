/**
 * Google Gemini API 연동 유틸리티 (서답형 문항 자동 피드백)
 */

const GEMINI_KEY_STORAGE = 'algostep_gemini_api_key';

export const getGeminiApiKey = () => {
  const envKey = import.meta.env.VITE_GEMINI_API_KEY || '';
  const localKey = localStorage.getItem(GEMINI_KEY_STORAGE) || '';
  return (localKey || envKey).trim();
};

export const setGeminiApiKey = (key) => {
  if (key && key.trim()) {
    localStorage.setItem(GEMINI_KEY_STORAGE, key.trim());
  } else {
    localStorage.removeItem(GEMINI_KEY_STORAGE);
  }
};

/**
 * Gemini 2.5 Flash 모델을 호출하여 학생의 서답형 답안에 대한 교육적 피드백 생성
 */
export const getGeminiEssayFeedback = async ({ question, rubric, studentAnswer }) => {
  const trimmedAnswer = (studentAnswer || '').trim();
  if (!trimmedAnswer || trimmedAnswer.length < 5) {
    return {
      success: false,
      isFallback: false,
      message: '답안을 5글자 이상 성실히 작성한 후 피드백을 요청해 주세요.'
    };
  }

  const apiKey = getGeminiApiKey();

  // API 키가 없는 경우 스마트 키워드 기반 기본 피드백 제공
  if (!apiKey) {
    return createSmartFallbackFeedback(rubric, trimmedAnswer);
  }

  const prompt = `당신은 다정하고 친절한 중학교 정보 교사 '호림T'의 AI 조교입니다.
학생이 작성한 서답형 문항 답안을 읽고, 중학생 눈높이에 맞게 격려와 구체적인 보완점을 JSON으로 응답해 주세요.

[문항]: ${question}
[채점 기준 및 핵심 키워드]: ${rubric}
[학생 답안]: ${trimmedAnswer}

반드시 아래 JSON 형식으로만 응답하세요 (마크다운 코드블록 없이 순수 JSON만):
{
  "level": "우수" 또는 "보통" 또는 "보완필요",
  "praise": "학생 답안에서 잘한 점과 칭찬할 내용 (1~2문장, 친근한 말투)",
  "advice": "더 완벽한 답안이 되기 위한 보완 팁 또는 핵심 개념 연결 (1~2문장)"
}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(rawText);

    return {
      success: true,
      isGemini: true,
      level: parsed.level || '우수',
      praise: parsed.praise || '핵심 내용을 잘 이해하고 작성했습니다!',
      advice: parsed.advice || '다음 차시에서도 논리적인 사고를 이어가 보세요.'
    };
  } catch (err) {
    console.error('Gemini API error:', err);
    const fallback = createSmartFallbackFeedback(rubric, trimmedAnswer);
    return {
      ...fallback,
      warning: `제미나이 API 호출 중 오류가 발생하여 기본 분석 피드백을 제공합니다. (${err.message})`
    };
  }
};

function createSmartFallbackFeedback(rubric, answer) {
  const keywords = rubric.split(/[,.\s]+/).filter(w => w.length >= 2);
  const matched = keywords.filter(kw => answer.includes(kw));
  const ratio = keywords.length > 0 ? matched.length / Math.min(keywords.length, 4) : 0;

  if (answer.length >= 20 && ratio >= 0.4) {
    return {
      success: true,
      isGemini: false,
      level: '우수',
      praise: '단원의 핵심 개념을 포함하여 구체적이고 논리적으로 잘 서술했습니다! 👏',
      advice: '제미나이 API 키를 ⚙️ 설정에 등록하면 AI의 더욱 상세한 맞춤형 피드백을 받을 수 있습니다.'
    };
  }
  return {
    success: true,
    isGemini: false,
    level: '보통',
    praise: '문제를 이해하고 스스로 생각하여 답안을 작성한 점이 좋습니다!',
    advice: `핵심 기준(${rubric})을 참고하여 조금 더 구체적인 단계나 용어를 추가해 보세요.`
  };
}
