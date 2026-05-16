// Lock-On 이벤트 스키마 — vision.md §4.1 데이터 수집 카탈로그의 SSOT.
//
// SDK 는 zod 자체를 import 하지 않는다 (외부 의존성 0). 대신:
//   import type { LockOnEvent } from '@lockon/shared/events'
// 으로 추론된 TS 타입만 사용한다. 런타임 검증은 dashboard·be 책임.

import { z } from 'zod';

// ── 공통 빌딩 블록 ─────────────────────────────

/** viewport 정규화 좌표 (0~1). 반응형 페이지 간 비교를 위해. */
export const NormalizedPoint = z.object({
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
});

/** Track Selector — DOM 변경에 안정적인 의미 영역 식별자. */
export const TrackSelector = z.object({
  xpath: z.string(),
  attrs: z.record(z.string()).optional(),
  /** PII 마스킹된 텍스트만 포함. 입력 필드 값은 절대 미수집. */
  text: z.string().optional(),
});

/** 모든 이벤트 공통 메타. */
const EventMeta = z.object({
  sessionId: z.string().uuid(),
  pageUrl: z.string().url(),
  /** unix ms. */
  ts: z.number().int(),
  viewport: z.object({ w: z.number().int(), h: z.number().int() }),
});

// ── A. 마우스 행동 ─────────────────────────────

export const MouseMoveEvent = EventMeta.extend({
  type: z.literal('mousemove'),
  /** 50ms throttle 된 좌표 배치. dt 는 ts 로부터의 delta ms. */
  points: z.array(NormalizedPoint.extend({ dt: z.number().int().min(0) })),
});

export const HoverHesitationEvent = EventMeta.extend({
  type: z.literal('hover_hesitation'),
  point: NormalizedPoint,
  selector: TrackSelector,
  /** 호버 정지 시간 ms. */
  dwellMs: z.number().int().min(1000),
});

// ── B. 클릭 행동 ───────────────────────────────

export const ClickEvent = EventMeta.extend({
  type: z.literal('click'),
  point: NormalizedPoint,
  selector: TrackSelector,
});

export const RageClickEvent = EventMeta.extend({
  type: z.literal('rage_click'),
  point: NormalizedPoint,
  count: z.number().int().min(3),
  windowMs: z.number().int(),
});

export const DeadClickEvent = EventMeta.extend({
  type: z.literal('dead_click'),
  point: NormalizedPoint,
  selector: TrackSelector,
});

// ── C. 스크롤 행동 ─────────────────────────────

export const ScrollEvent = EventMeta.extend({
  type: z.literal('scroll'),
  /** 페이지 최대 깊이 %, 0~1. */
  depth: z.number().min(0).max(1),
  /** 하향 후 같은 영역으로 되돌아왔는가. */
  reversal: z.boolean(),
  /** 평균 스크롤 속도 px/sec. */
  velocityPxSec: z.number().optional(),
});

export const SectionVisibleEvent = EventMeta.extend({
  type: z.literal('section_visible'),
  selector: TrackSelector,
  /** 영역이 viewport 안에 머문 누적 시간 ms (idle 제외). */
  visibleMs: z.number().int(),
});

// ── D. 어텐션 / 인게이지먼트 ───────────────────

export const PageviewEvent = EventMeta.extend({
  type: z.literal('pageview'),
  referrer: z.string().optional(),
  device: z.object({
    type: z.enum(['mobile', 'tablet', 'desktop']),
    ua: z.string(),
  }),
});

export const PageEndEvent = EventMeta.extend({
  type: z.literal('page_end'),
  /** 페이지 체류 시간 ms (idle 제외). */
  activeMs: z.number().int().min(0),
  idleMs: z.number().int().min(0),
  tabSwitchCount: z.number().int().min(0),
});

// ── E. 프러스트레이션 / 이탈 ───────────────────

export const ExitIntentEvent = EventMeta.extend({
  type: z.literal('exit_intent'),
  /** 마우스 상단 이탈 속도. */
  velocity: z.number(),
});

export const UTurnEvent = EventMeta.extend({
  type: z.literal('u_turn'),
  /** 진입 후 뒤로가기까지 ms (< 3000). */
  msFromEnter: z.number().int().max(3000),
});

export const ErrorEncounterEvent = EventMeta.extend({
  type: z.literal('error_encounter'),
  kind: z.enum(['js_error', 'http_4xx', 'http_5xx']),
  message: z.string().optional(),
});

// ── 통합 union ─────────────────────────────────

export const LockOnEvent = z.discriminatedUnion('type', [
  MouseMoveEvent,
  HoverHesitationEvent,
  ClickEvent,
  RageClickEvent,
  DeadClickEvent,
  ScrollEvent,
  SectionVisibleEvent,
  PageviewEvent,
  PageEndEvent,
  ExitIntentEvent,
  UTurnEvent,
  ErrorEncounterEvent,
]);

export type LockOnEvent = z.infer<typeof LockOnEvent>;
export type NormalizedPoint = z.infer<typeof NormalizedPoint>;
export type TrackSelector = z.infer<typeof TrackSelector>;
export type EventType = LockOnEvent['type'];
