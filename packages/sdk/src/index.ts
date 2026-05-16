// Lock-On SDK — 호스트 사이트 임베드 진입점.
// 실 캡처 모듈(마우스/스크롤/클릭/프러스트레이션)은 sub-goal #3~#5 에서 구현.
// 이 파일은 V1 골격 + size-limit 빌드 검증용.

import type { LockOnEvent } from '@lockon/shared/events';

export interface LockOnConfig {
  /** 사이트 식별자. 호스트가 발급받은 공개 키. */
  siteKey: string;
  /** 이벤트 수신 엔드포인트. 기본값은 https://collect.lock-on.kr/v1/ingest. */
  endpoint?: string;
  /** 디버그 로그 활성 (개발자 도구용). 프로덕션에선 false. */
  debug?: boolean;
}

interface LockOnNamespace {
  /** SDK 초기화 — 가장 먼저 호출. 호스트 페이지 throw 절대 금지. */
  init(config: LockOnConfig): void;
  /** 명시적 페이지 변경 추적 (SPA 라우팅 자동 감지의 보조). */
  trackPage(): void;
  /** 수집 완전 중단 + 로컬 큐 폐기. end-user 권리. */
  optOut(): void;
  /** Shadow DOM 내부 이벤트 추적 opt-in. */
  trackShadowRoot(root: ShadowRoot): void;
  /** 디버그 모드 토글. */
  debug: boolean;
}

const noopEvent = (_e: LockOnEvent) => undefined;

const LockOn: LockOnNamespace = {
  init(_config) {
    // TODO sub-goal #SDK-1 — 초기화 + 세션 시작 + 캡처 모듈 부착.
    void noopEvent;
  },
  trackPage() {
    // TODO sub-goal #SDK-6 — SPA 라우팅 명시적 호출.
  },
  optOut() {
    // TODO sub-goal #SDK-1 — DNT/Sec-GPC 와 동일 효과.
  },
  trackShadowRoot(_root) {
    // TODO sub-goal #SDK-6 — Shadow DOM opt-in.
  },
  debug: false,
};

// 단일 전역 노출. sdk.md §호스트 격리.
if (typeof window !== 'undefined') {
  (window as unknown as { LockOn: LockOnNamespace }).LockOn = LockOn;
}

export default LockOn;
export type { LockOnEvent };
