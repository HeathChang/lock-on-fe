---
title: 보안
stack: frontend
category: 공통
extends: [base.md]
---

# Security Rules — 모든 패키지 공통

> `base.md` 를 상속한다. 모든 패키지에 적용된다.
> **SDK 특화 보안 규칙(window 노출 정책, 호스트 CSP 호환, end-user 입력 캡처 절대 금지 등)은 `sdk.md` 의 "프라이버시 절대선" 섹션을 참조.**

## 절대선 (Absolute Lines) — vision.md §5 와 연동

다음 위반은 자동 VIOLATION (모든 패키지 공통):

- **end-user 의 입력 필드 텍스트·키스트로크·비밀번호를 어떤 형태로도 수집하지 않는다.**
- **개인 식별 정보(PII: 이메일·전화·주민번호·신용카드 등)를 저장·전송하지 않는다.**
- **Lock-On 자체 사용자의 비밀번호는 평문 저장 금지** — argon2/bcrypt 해시.
- **데이터 호스팅 리전 결정(`vision.md §9`) 전까지 임의 외부 서비스로 수집 데이터 전송 금지.**

## 입력 값 처리

- 사용자 입력은 **항상 검증** (클라이언트 + 서버 양쪽).
- `dangerouslySetInnerHTML`은 **원칙적 금지**. 불가피하면 DOMPurify 등으로 새니타이즈.
- URL 파라미터·쿼리스트링 값은 사용 전 **타입/범위 검증**.

## 민감 정보

- API 키·시크릿·토큰을 **코드에 하드코딩 금지**.
- `.env`는 커밋 금지 (`.gitignore` 필수).
- 클라이언트 노출 env (`VITE_*`, `NEXT_PUBLIC_*`)에 민감 정보 금지.

## 인증 / 인가

- 인증 토큰은 **httpOnly 쿠키** 우선 (localStorage 저장 지양).
- 권한 체크는 **서버에서도 반드시** 수행 (프론트 단독 의존 금지).
- API 요청 시 인증 헤더는 interceptor 레벨에서 처리.

## 의존성

- 새 패키지 추가 시 다운로드 수, 마지막 업데이트, 알려진 취약점 확인.
- `npm audit` 경고를 무시하지 않는다.
- **`packages/sdk` 는 외부 의존성 0개** — `sdk.md` 의 절대 규칙. dependencies 가 비어있는지 빌드 단계 검증.

## SDK 보안 요약 (상세는 sdk.md)

`packages/sdk` 작업 시 다음을 1차 확인:

- `<input>` / `<textarea>` / `[contenteditable]` 값을 절대 읽지 않는다.
- `keydown`/`keypress`/`keyup` 리스너 등록 금지.
- 단일 namespace `window.LockOn` 만 노출.
- `eval`, `new Function`, inline `<script>` 주입 절대 금지 (호스트 CSP 호환).
- `window.LockOn.optOut()` API 와 DNT/`Sec-GPC` 자동 존중.

## 데이터 호스팅·보존 (vision.md §2-A 차별점)

- 국내 호스팅 우선 (개인정보보호법 호환).
- 데이터 기본 보존 14일, 호스트 요청 시 즉시 삭제 가능해야 한다.
- 보존 기간 변경은 `vision.md` 갱신을 통해서만 (직접 변경 금지).

## AI 행동 규칙

- 코드에 민감 정보가 포함되면 **즉시 경고**.
- 외부 입력값을 그대로 렌더링하면 XSS 위험 알림.
- `dangerouslySetInnerHTML` 사용 시 새니타이즈 여부 확인.
- SDK 패키지 작업 시 `sdk.md` 의 프라이버시 절대선을 항상 1차 확인.
- 의존성 추가 요청 시 — 특히 SDK 패키지면 거부하고 Open Question 으로 에스컬레이션.

## 패턴 (DO / DON'T)

### dangerouslySetInnerHTML

```tsx
// DON'T — 외부 입력 그대로 주입
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// DO — 가능하면 텍스트로, 불가피하면 새니타이즈
import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userInput) }} />
```

### 토큰 저장

```ts
// DON'T — XSS로 탈취 가능
localStorage.setItem('token', token);

// DO — 서버에서 httpOnly + Secure + SameSite 쿠키로 발급
// 클라이언트 코드에는 토큰 접근 자체가 필요 없음
```

### end-user 입력 (SDK 전용)

```ts
// DON'T — 절대 VIOLATION
element.addEventListener('input', e => {
  send({ value: (e.target as HTMLInputElement).value });
});

// DO — 좌표·셀렉터만, 값은 절대 미수집
element.addEventListener('click', e => {
  const rect = (e.target as Element).getBoundingClientRect();
  send({ x: rect.x, y: rect.y, selector: getStableSelector(e.target as Element) });
});
```

### 기타 금지/권장

| DON'T | DO |
|-------|-----|
| `eval`, `Function` 생성자 | 정적 파싱 (`JSON.parse`, 라이브러리) |
| 동적 `script` 태그 주입 | 빌드 타임 의존성 + CSP |
| 하드코딩된 API 키 | 환경 변수 + 서버 프록시 |
| SDK 에 외부 라이브러리 임의 추가 | Open Question 으로 에스컬레이션 |
