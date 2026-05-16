---
title: 프론트엔드 (React)
stack: frontend
category: 패키지별
extends: [base.md]
scope: packages/dashboard, packages/landing
---

# Frontend Rules (React) — packages/dashboard · packages/landing

> `base.md` 규칙을 상속한다. **`packages/dashboard` 와 `packages/landing` 에만 적용된다.**
> `packages/sdk` 는 vanilla TS — `sdk.md` 참조. **React 규칙은 SDK 에 적용되지 않는다.**
> `packages/shared`, `packages/ui` 는 `base.md` 만 따른다.

## 컴포넌트 기본 원칙

- **함수 컴포넌트만** 사용한다. 클래스형 금지.
- 한 컴포넌트 파일이 **200줄 초과 시** 분리를 검토한다.
- `default export`는 **Page 컴포넌트**에서만 허용한다. 그 외는 named export.

## 컴포넌트 역할 분리

### Presentational — `{Name}.ui.tsx`

- UI 렌더링만 담당한다.
- 비즈니스 로직, API 호출, 전역 상태 접근 금지.
- Props로만 데이터를 받는다.

### Container — `{Name}.container.tsx`

- 비즈니스 로직, Hook 사용, 데이터 가공 담당.
- UI를 직접 렌더링하지 않고 Presentational에 위임한다.

### Page — `{Name}.page.tsx`

- 라우트 단위 책임만 갖는다.
- path param / query 검증, redirect 처리.

## Hooks

- 커스텀 훅은 `useXxx` 형태로 작성한다.
- 훅에서 **JSX 반환 금지**.
- 하나의 훅은 **데이터 / 상태 / 액션** 중 하나의 관심사만 담당.

## 상태 관리

| 상태 유형 | 도구 |
|-----------|------|
| 서버 상태 | React Query / RTK Query (`fetch` 직접 사용 금지) |
| 로컬 UI 상태 | useState / useReducer |
| 공유 UI 상태 | Context (최소 범위 Provider) |

- UI 상태와 서버 상태를 같은 store에 섞지 않는다.

## 접근성 필수

- `<img>` → `alt` 필수 (장식용은 `alt=""`)
- `<input>` → `<label>` 또는 `aria-label`
- 클릭 영역은 `<button>` / `<a>` 사용 (`div + onClick` 금지)
- 아이콘 버튼 → `aria-label` 필수
- WCAG 2.1 AA — 색에만 의존 금지, 키보드 전용 사용 가능

## 패키지별 추가 룰

### packages/dashboard — 분석 UI

> `vision.md §4` 와 직접 연동. 위반은 Reviewer BLOCKER.

- **모든 Insight Card 컴포넌트는 신뢰도 배지(n, CI, p-value)를 반드시 표시한다.** 누락 시 빌드 실패시키는 ESLint 규칙 도입 검토. `vision.md §4.3` 참조.
- **히트맵은 Canvas/WebGL** 로 렌더링한다 (DOM 오버레이 금지 — 1만+ 요소에서 성능 저하).
- **통계 용어는 한국어 라벨 + 한 줄 설명 툴팁** 부착 ("p-value=0.04 → 우연일 확률 4%").
- **단일 색조 농도** 우선, 색에만 의존 금지 (패턴·라벨 병행) — 색맹 친화.
- 한 화면당 Insight Card **최대 3개**, 나머지는 드릴다운 (`vision.md §4.5`).
- 권고문은 **동사로 시작** ("CTA 위치를 상단으로 이동 검토").
- 키보드 단축키 (`?` 도움말, `j/k` 카드 이동, `c` 비교 토글) 표준화.
- 통계적으로 유의하지 않은 변화는 **회색 처리** — 컬러 강조 금지.

### packages/landing — 마케팅·가입·온보딩

> `vision.md §3.1` 사용자 가치 KPI 와 직접 연동.

- **정적/SSR 우선** — LCP < 1.5s 강제 (`vision.md §3.2`).
- 마케팅 페이지에 **무거운 라이브러리 금지** (Recharts/D3 등 dashboard 전용은 import 차단).
- Above-the-fold 는 **텍스트 + CSS 만으로 1초 안에 의미 전달**.
- 인터랙티브 라이브 데모는 **lazy-load** (initial LCP 영향 금지).
- 회원가입 폼은 **키보드만으로 완주 가능**해야 한다.
- 가격 페이지는 3개 플랜을 **한 화면 안에** 비교 가능하게.

## AI 행동 규칙

- 컴포넌트 생성 시 역할(UI / Container / Page)을 먼저 결정한다.
- 성능 최적화는 **측정 후** 적용한다. 추측 기반 `memo` / `useMemo` 금지.
- dashboard 작업 시 `vision.md §4.3 설득력 레이어`·`§4.5 3원칙` 위반 여부를 항상 자가 검토.
- landing 작업 시 `vision.md §3.1` 의 "이해 30초 / 결정 1분" KPI 를 자가 검토.

## 패턴 (DO / DON'T)

### 클릭 요소

```tsx
// DON'T — 키보드 접근 불가, 시맨틱 부재
<div onClick={handleClick}>저장</div>

// DO
<button type="button" onClick={handleClick}>저장</button>
```

### Props 타입

```tsx
// DON'T
type Props = { data: any };

// DO
type Props = { data: UserDto };
```

### Insight Card 신뢰도 배지 (dashboard)

```tsx
// DON'T — 신뢰도 메타 누락. 노이즈를 강조하는 색 표시
<InsightCard
  headline="전환율 5%p 상승"
  highlight="green"
/>

// DO — 항상 신뢰도 동반. 유의하지 않으면 회색 자동 처리
<InsightCard
  headline="전환율 5%p 상승"
  stat={{ value: 0.05, ci95: 0.03, pValue: 0.04, n: 820 }}
  recommendation="CTA 색상 변경 안을 다른 페이지로 확장 검토"
/>
// stat 없거나 pValue >= 0.05 면 자동 회색 카드
```

### 히트맵 렌더링 (dashboard)

```tsx
// DON'T — DOM 오버레이, 1만 클릭 시 프리즈
{clicks.map(c => <div className="dot" style={{left: c.x, top: c.y}} />)}

// DO — Canvas/WebGL
<HeatmapCanvas points={clicks} width={width} height={height} />
```

### 기타 금지/권장

| DON'T | DO |
|-------|-----|
| 색상·간격·폰트 크기 하드코딩 | 디자인 토큰 (`packages/ui`) |
| props drilling 3단계 이상 | Context / 컴포넌트 재구성 |
| `fetch` 직접 호출 | React Query |
| 클래스 컴포넌트 | 함수 컴포넌트 + Hooks |
| DOM 기반 히트맵 (1만+ 요소) | Canvas/WebGL |
| landing 에 chart 라이브러리 import | dashboard 전용 — landing 빌드에서 차단 |
