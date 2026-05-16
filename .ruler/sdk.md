---
title: SDK 코딩 규칙
stack: frontend
category: 패키지별
extends: [base.md]
scope: packages/sdk
---

# SDK Rules — packages/sdk

> `base.md` 를 상속한다. 하지만 **`frontend.md` 의 React 규칙은 SDK 에 적용되지 않는다.**
>
> SDK 는 **호스트 사이트(=고객의 웹사이트)에 임베드되어 동작**한다. 일반 frontend 와 본질적으로 다른 제약이 있다 — **다른 사람의 페이지를 망가뜨리지 않는 것이 1순위**.
>
> 이 파일의 모든 절대 규칙은 `vision.md §3.2 SDK 경량성` + `§5 절대선` + `§6.3 SDK 특수 제약` 의 구현 가드레일이다.

## 절대 규칙 (Hard Limits) — 위반 시 빌드 실패

### 의존성 / 번들 크기

- **외부 의존성 0개** — `package.json` 의 `dependencies` 는 항상 비어 있다 (devDependencies 는 빌드 도구만).
- 번들 크기 **< 15KB gzip** — `size-limit` 으로 강제, 초과 시 빌드 실패.
- Tree-shaking 가능한 ES Module 작성. Side effect 명시 (`"sideEffects": false`).
- 듀얼 빌드: **ESM** (npm 패키지) + **IIFE** (CDN `<script>` 태그용).

### 프레임워크 / 런타임

- **React / Vue / Angular / Svelte 등 어떤 프레임워크도 import 금지.** ESLint 규칙으로 차단.
- **Node.js API 금지** (`fs`, `path`, `process`, `Buffer` 등). 브라우저 API 만.
- TypeScript strict, 컴파일 타깃 **ES2018** (Safari 12+ 호환).

### 호스트 격리 (Host Isolation)

- **window 전역은 단 하나만 노출** — `window.LockOn`. 다른 전역 변수 절대 추가 금지.
- 호스트 페이지의 **CSS 와 충돌 금지** — DOM 요소를 만들 일이 있으면 **Shadow DOM** 또는 모든 클래스 `lockon-` prefix.
- **호스트 CSP 호환 필수**:
  - `eval`, `new Function`, `setTimeout(string)` 절대 금지
  - inline `<script>` 주입 금지
  - 외부 리소스 로딩 시 nonce·hash 가이드 제공
- 호스트의 **prototype 수정 금지** (`Array.prototype.X = ...` 등).
- 호스트의 `console`, `XMLHttpRequest`, `fetch` 등 전역을 **monkey-patch 하지 않는다**.

## 프라이버시 절대선 (vision.md §5 와 연동) — 자동 VIOLATION

- **입력 필드 값 캡처 금지** — `<input>`, `<textarea>`, `[contenteditable]` 의 `value`/`textContent` 는 **절대 읽지 않는다**.
- **키스트로크 캡처 금지** — `keydown`/`keypress`/`keyup` 리스너 등록 금지 (단축키 트리거가 정말 필요하면 키 코드만 보고 입력 내용은 절대 안 본다).
- **민감 텍스트 자동 마스킹** — 클릭 타깃 텍스트에 이메일·전화·주민번호·신용카드 정규식이 매칭되면 좌표만 보내고 텍스트는 폐기.
- **opt-out API 필수** — `window.LockOn.optOut()` 호출 시 즉시 모든 수집 중단 + 로컬 큐 폐기.
- **DNT(Do Not Track) 헤더 + `Sec-GPC` 자동 존중** — 기본 동작은 opt-out.

## 성능 (Performance)

### 절대 기준

- 호스트 페이지 **LCP 영향 +50ms 미만**.
- 메인 스레드 점유 **평균 < 5%**, 단일 작업 **< 16ms** (60fps 유지).
- 첫 페이지뷰 이벤트 수신까지 **< 200ms** (수집 시작 지연 한계).

### 구현 룰

- **모든 passive 가능한 이벤트 리스너는 `passive: true`** (스크롤·터치 차단 금지).
- `mousemove` 는 **50ms throttle**, `scroll` 은 **100ms throttle** + `rAF` 결합.
- 무거운 작업은 **`requestIdleCallback` 우선**, fallback `setTimeout(0, ...)`.
- 이벤트 **배치 전송** (10초 또는 50건, 둘 중 먼저 도달). `sendBeacon` 우선, fallback `fetch(keepalive: true)`.
- 큐가 백프레셔 임계 도달 시 **샘플링 자동 강화** (낮은 우선순위 이벤트 드롭).
- DOM 조회는 **캐시**, `querySelector` 매 이벤트 호출 금지.

## 호스트 환경 호환

- **SPA 라우팅 자동 감지** — `history.pushState`/`replaceState` hook + `popstate` + MutationObserver 결합.
- **Shadow DOM 내부 이벤트** — opt-in API 제공 (`window.LockOn.trackShadowRoot(shadowRoot)`).
- **iframe** — same-origin 만 자동 추적, cross-origin 은 명시적 opt-in.
- **passive 미지원 구형 브라우저** — feature detect 후 fallback.

## 에러 처리 (Silent Fail)

- **호스트 페이지에 절대 throw 하지 않는다.** 모든 public API 는 try/catch 로 감싼다.
- 내부 에러는 **자체 텔레메트리 채널**로 보고 (host `console` 사용 금지).
- 정상 동작 중 `console.log`/`console.warn` 금지 — **빌드 단계에서 strip**.
- 의도적 디버그 모드는 `window.LockOn.debug = true` 시에만 활성화 (개발자 도구용).

## 네이밍

| 대상 | 규칙 | 예시 |
|------|------|------|
| public namespace | `LockOn` 단 하나 | `window.LockOn.track(...)` |
| public 함수 | camelCase, 동사 시작 | `init`, `track`, `optOut` |
| 내부 모듈 파일 | **kebab-case** | `event-batcher.ts`, `track-selector.ts` |
| DOM 클래스 / data 속성 | **`lockon-` prefix 필수** | `data-lockon-id`, `.lockon-overlay` |
| Custom Event | **`lockon:` prefix** | `lockon:ready`, `lockon:session-start` |
| 내부 storage key | **`__lockon_` prefix** | `__lockon_session_id` |

## 빌드 / 검증 — 빌드 파이프라인 강제

- [ ] **번들 크기**: `size-limit` 으로 < 15KB gzip 검사. 초과 시 빌드 실패.
- [ ] **외부 dependency 0개**: `dependencies` 가 비었는지 pre-build 검사.
- [ ] **금지 import 검사**: ESLint 규칙으로 `react`, `vue`, `@angular/*`, `node:*`, `@lockon/dashboard`, `@lockon/ui` 등 import 차단.
- [ ] **금지 전역 검사**: `eval`, `Function`, `new Function`, inline event handler 정적 검사.
- [ ] **브라우저 호환 검사**: ES2018 컴파일 검증 (Safari 12+).
- [ ] **CSP 테스트**: 엄격한 CSP 환경(strict-dynamic)에서 동작 e2e 테스트.
- [ ] **console strip**: 프로덕션 빌드는 `console.*` 호출이 0건이어야 함.

## 테스트

- **호스트 환경 매트릭스 필수** — React 18 / Vue 3 / 순수 HTML / Shopify(또는 동급) / WordPress 5개 환경에서 동작 확인.
- **Shadow DOM 테스트** 필수.
- **CSP `strict-dynamic` 환경** 통과 필수.
- **SPA 라우팅 시나리오** (push/replace/popstate/SoftNav) 모두 커버.
- **opt-out / DNT / Sec-GPC** 각각 테스트.
- **번들 크기 회귀 테스트** — PR 마다 size-limit 차이를 코멘트로 자동 표시.

## AI 행동 규칙

- 새 기능 추가 시 **번들 크기 영향 측정**부터 한다. 추정 금지.
- 외부 라이브러리 도입은 **무조건 vision.md §9 Open Question 으로 에스컬레이션**. 임의 추가는 자동 VIOLATION.
- `frontend.md` 의 React 규칙은 SDK 에 적용되지 않는다. 혼동 금지.
- 호스트 페이지를 망가뜨릴 수 있는 변경(prototype 수정, 전역 추가, CSS 주입, monkey-patch 등)은 모두 자동 VIOLATION.
- 정규식이나 5줄짜리 유틸로 해결 가능하면 **외부 라이브러리 검토조차 하지 않는다**.

## 패턴 (DO / DON'T)

### 전역 노출

```ts
// DON'T — 호스트 페이지 오염
window.lockonTrack = track;
window.LockOnSession = session;

// DO — 단일 namespace
window.LockOn = { track, optOut, debug: false };
```

### 이벤트 리스너

```ts
// DON'T — 스크롤 차단 위험, throttle 없음
window.addEventListener('mousemove', handleMouse);
window.addEventListener('scroll', handleScroll);

// DO
window.addEventListener('mousemove', throttle(handleMouse, 50), { passive: true });
window.addEventListener('scroll', rafThrottle(handleScroll), { passive: true });
```

### 외부 의존성

```ts
// DON'T — 번들 크기·CSP 리스크. SDK 에서 의존성 추가는 VIOLATION
import lodash from 'lodash';
import { z } from 'zod';

// DO — 필요한 함수만 직접 구현 (5줄짜리 throttle 등)
const throttle = <T extends (...args: unknown[]) => void>(fn: T, ms: number) => {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last < ms) return;
    last = now;
    fn(...args);
  };
};
```

### 입력 값 접근

```ts
// DON'T — 절대 VIOLATION
const value = (event.target as HTMLInputElement).value;
trackInputValue(value);

// DO — 좌표·셀렉터만
const target = event.target as Element;
const rect = target.getBoundingClientRect();
trackClick({
  x: rect.x,
  y: rect.y,
  selector: getStableSelector(target),
});
```

### 에러 처리

```ts
// DON'T — 호스트 페이지를 깨뜨릴 수 있음
function init(config: Config) {
  validateConfig(config); // throws
  startTracking();
}

// DO — 항상 silent fail + 내부 텔레메트리
function init(config: unknown) {
  try {
    const parsed = parseConfig(config);
    if (!parsed.ok) {
      reportInternal('invalid_config', parsed.error);
      return;
    }
    startTracking(parsed.value);
  } catch (e) {
    reportInternal('init_failed', e);
  }
}
```

### 전송

```ts
// DON'T — 페이지 종료 시 데이터 손실
fetch('/collect', { method: 'POST', body });

// DO — sendBeacon 우선 + keepalive fallback
const send = (body: string) => {
  if (navigator.sendBeacon && navigator.sendBeacon(endpoint, body)) return;
  fetch(endpoint, { method: 'POST', body, keepalive: true }).catch(() => {});
};
```

### 기타 금지/권장

| DON'T | DO |
|-------|-----|
| `console.log` 디버깅 코드 커밋 | 빌드에서 strip (terser drop_console) |
| 호스트 `window.fetch` monkey-patch | `fetch` 호출 시 자체 wrapper |
| inline `<script>` 주입 | Shadow DOM 또는 외부 파일 |
| 호스트 CSS 변수 변경 | 격리된 Shadow DOM 안에서만 변경 |
| keydown 리스너로 입력값 추론 | 키 이벤트 리스너 자체 등록 금지 |
| `import { z } from 'zod'` 등 외부 라이브러리 | 5줄짜리 자체 구현 또는 Open Question |
