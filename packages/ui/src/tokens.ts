// Lock-On 디자인 토큰 — vision.md §4.4 시각화 룰 + WCAG 2.1 AA 색맹 친화.
//
// 핵심 원칙:
// 1. 색은 단일 색조 농도(blue) 위주. 색에만 의존 금지.
// 2. "유의미하지 않음" 은 회색으로 빠진다 (insignificant). vision.md §4.3.
// 3. 프러스트레이션은 적색 강조 (Rage/Dead Click 마커 한정).

export const colors = {
  // 텍스트
  textMain: '#111827',
  textMuted: '#6B7280',
  textInverse: '#FFFFFF',

  // 배경
  bgMain: '#FFFFFF',
  bgSubtle: '#F9FAFB',
  bgInsetGray: '#E5E7EB',

  // 어텐션 (단일 색조 농도 — 히트맵·CI 강조)
  attention0: '#EFF6FF',
  attention1: '#DBEAFE',
  attention2: '#93C5FD',
  attention3: '#3B82F6',
  attention4: '#1D4ED8',
  attention5: '#1E3A8A',

  // 신뢰도 / 유의성 (vision.md §4.3 UI 룰)
  significant: '#10B981', // 통계적으로 유의 → 강조 색
  insignificant: '#9CA3AF', // p ≥ 0.05 → 회색 처리
  warning: '#F59E0B', // "데이터 부족" 배지

  // 프러스트레이션 (Rage/Dead Click 마커 한정)
  frustration: '#DC2626',
} as const;

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
} as const;

export const radius = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '1rem',
  full: '9999px',
} as const;

export const typography = {
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", system-ui, sans-serif',
  size: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem',
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

export const shadow = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
} as const;

export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
