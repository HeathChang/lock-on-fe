---
title: 기본 코딩 규칙
stack: frontend
category: 공통
extends: []
---

# Base Coding Rules

> 모든 코드에 적용되는 기본 규칙이다. 다른 ruler 파일은 이 규칙을 상속한다.
>
> **lock-on-fe 는 모노레포 (V1 모놀리스)** — 다음 패키지로 구성된다:
> - `packages/sdk` — 호스트 사이트 임베드용 (vanilla TS, zero-dep)
> - `packages/dashboard` — 로그인 후 분석 UI (React 18)
> - `packages/landing` — 마케팅·가입·온보딩 (SSR/정적)
> - `packages/shared` — 이벤트 스키마·타입 (모든 패키지 공통)
> - `packages/ui` — 디자인 시스템 (dashboard·landing 공유)
>
> **패키지별 추가 규칙:**
> - `packages/sdk` → `sdk.md` (전혀 다른 제약. React import 금지 등)
> - `packages/dashboard`, `packages/landing` → `frontend.md`
> - `packages/shared`, `packages/ui` → 이 파일(`base.md`) 만
> - 공통 보안 → `security.md`
> - Git → `git.md`

## 기본 원칙

- 모든 응답/설명은 **한국어**로 작성한다.
- 추측하지 않는다 — 불확실하면 질문한다.
- 가정이 필요하면 `"다음과 같이 가정하고 진행합니다"`를 명시한다.
- 규칙 위반이 불가피한 경우 **이유를 주석으로 명시**한다.

## TypeScript

### 절대 금지

- `any` 타입 → `unknown` + 런타임 타입 가드 사용
- `@ts-ignore` / `@ts-expect-error` 남발 → 근본 원인 해결
- 숫자 `enum` → `as const` + union type 사용

### 필수

- `strict: true` 환경을 전제로 작성한다.
- 제네릭은 의미 있는 이름(`TItem`, `TResponse`)을 사용한다.

## 네이밍

| 대상 | 규칙 | 예시 |
|------|------|------|
| 변수 / 함수 | camelCase | `getUserName` |
| 컴포넌트 / 타입 | PascalCase | `UserProfile` |
| 상수 | SCREAMING_SNAKE_CASE | `MAX_RETRY` |
| boolean | is/has/can/should 접두어 | `isLoading` |

## 함수

- 함수명은 **동사로 시작**한다 (`getUser`, `validateInput`).
- 가능한 한 **순수 함수**로 작성한다.
- 중첩 조건문 대신 **Early Return**을 사용한다.
- 매개변수가 3개 초과면 **객체 파라미터**로 변경한다.

## 모노레포 / 패키지 경계

- 패키지 간 import 는 **`@lockon/<package>`** 절대 경로만 사용 (`../../packages/...` 금지).
- `packages/sdk` 는 **다른 내부 패키지를 import 하지 않는다.** 단 `@lockon/shared` 의 **타입만** 허용 (`import type ...`).
- `packages/dashboard`, `packages/landing` 은 `@lockon/sdk` 를 **직접 import 하지 않는다** — SDK 는 호스트가 박는 것이지 내부 코드가 쓰지 않는다 (단, "Lock-On 자체 페이지" 에 SDK 를 박는 dogfooding 은 호스트 동등 취급 — `<script>` 로딩 방식).
- `packages/shared` 는 **순수 타입·상수·zod 스키마만** 둔다. DOM·React·런타임 부작용 금지.
- `packages/ui` 는 디자인 토큰·기본 컴포넌트만. 비즈니스 로직·API 호출 금지.

## AI 행동 규칙

- 작업 시작 전 관련 ruler 파일을 먼저 읽는다. 패키지를 식별해서 적용 룰을 결정한다.
- 파일이 200줄을 넘으면 분리를 검토한다.
- 사용하지 않는 import는 즉시 제거한다.

## 패턴 (DO / DON'T)

### any 타입

```ts
// DON'T
function parse(data: any) { return data.id; }

// DO
function parse(data: unknown): string {
  if (typeof data === 'object' && data !== null && 'id' in data) {
    return String(data.id);
  }
  throw new Error('invalid data');
}
```

### Early Return

```ts
// DON'T
function check(user) {
  if (user) {
    if (user.active) {
      if (user.verified) { return true; }
    }
  }
  return false;
}

// DO
function check(user) {
  if (!user) return false;
  if (!user.active) return false;
  if (!user.verified) return false;
  return true;
}
```

### 기타 금지/권장

| DON'T | DO |
|-------|-----|
| `console.log` / `console.warn` 디버깅용 커밋 | 전용 logger 유틸 또는 삭제 후 커밋 (SDK 는 빌드 단계 strip — `sdk.md` 참조) |
| 하드코딩된 API URL, 시크릿, 토큰 | 환경 변수 (`import.meta.env.*`) |
| 주석 처리된 코드 블록 | 삭제 (git history에 남음) |
| 설명 없는 `TODO` | `TODO(username, 2026-05): 이유/티켓 링크` |
