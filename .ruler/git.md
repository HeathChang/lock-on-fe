---
title: Git 워크플로우
stack: frontend
category: 워크플로우
extends: [base.md]
---

# Git & PR Workflow

> `base.md`를 상속한다. 브랜치 전략, 커밋 메시지, PR 프로세스 규칙이다.
> **lock-on-fe 는 모노레포 — scope 기반 커밋 메시지를 사용한다.**

## 브랜치 전략

| 브랜치 | 용도 | 머지 대상 |
|--------|------|-----------|
| `main` / `master` | 프로덕션 배포 | — |
| `develop` | 개발 통합 | `main` |
| `feature/*` | 기능 개발 | `develop` |
| `fix/*` | 버그 수정 | `develop` |
| `hotfix/*` | 긴급 수정 | `main` + `develop` |

- 브랜치명은 **소문자 kebab-case**.
- **패키지 prefix 권장**: `feature/<package>-<목적>` — 예: `feature/sdk-rage-click`, `feature/dashboard-insight-card`.
- `main`, `develop`에 직접 push 금지 — 반드시 PR.

## 커밋 메시지 (Conventional Commits)

```
<type>(<scope>): <subject>

[optional body]
```

| type | 용도 |
|------|------|
| feat | 새 기능 |
| fix | 버그 수정 |
| refactor | 리팩토링 |
| perf | 성능 개선 |
| style | 코드 스타일 |
| test | 테스트 |
| docs | 문서 |
| chore | 빌드/설정/의존성 |

### 모노레포 scope

V1 lock-on-fe 는 모노레포. **커밋 메시지에 scope 를 명시한다.**

| scope | 영역 |
|-------|------|
| sdk | packages/sdk |
| dashboard | packages/dashboard |
| landing | packages/landing |
| shared | packages/shared |
| ui | packages/ui |
| repo | 루트 설정 (CI, lint, tsconfig, workspaces 등) |

예시:
```
feat(sdk): Rage Click 감지 추가
fix(dashboard): 신뢰도 배지 누락 시 회색 처리
refactor(shared): 이벤트 스키마 zod 로 마이그레이션
perf(sdk): mousemove throttle 50ms 적용
chore(repo): pnpm workspaces 설정
```

- subject 는 **50자 이내**, 마침표 없이.
- body 는 **왜(why)** 이 변경이 필요한지 설명.
- 여러 패키지 동시 수정은 가능하면 **관심사별로 분할 커밋**. 부득이한 경우 scope 생략 가능.

## PR 규칙

- PR 하나는 **하나의 관심사**만 다룬다.
- PR 제목에 **scope 명시** — `feat(sdk): ...`.
- PR 설명에 포함:
  - 변경 사항 요약 (무엇을, 왜)
  - 영향 패키지 (sdk / dashboard / landing / shared / ui)
  - 테스트 방법
  - 스크린샷 (UI 변경 시)
  - **SDK 변경 시: 번들 크기 변화량 명시 필수** (이전 vs 이후, size-limit 결과 표 첨부)

## AI 행동 규칙

- 커밋 메시지 작성 시 위 컨벤션을 따른다. **scope 누락 금지** (단 진짜 cross-package 일 때만 생략).
- PR 생성 시 변경 파일 전체를 분석하여 요약하고 영향 패키지를 명시.
- `main` / `develop`에 직접 push 금지.
- force push는 사용자 명시 요청 시에만.
- SDK PR 은 번들 크기 변화 측정 후 PR 본문에 포함.

## 패턴 (DO / DON'T)

### 커밋 메시지

```
# DON'T
wip
fix
update code
feat: 새 기능 (scope 없음)

# DO
feat(sdk): Rage Click 감지 추가
fix(dashboard): 신뢰도 배지 누락 시 회색 처리
perf(sdk): mousemove throttle 50ms 적용
```

### 기타 금지/권장

| DON'T | DO |
|-------|-----|
| 하나의 커밋에 여러 관심사 혼합 | 관심사별 분할 커밋 |
| PR 설명 없이 리뷰 요청 | 요약 + 테스트 방법 + (UI 변경 시) 스크린샷 + (SDK 변경 시) 번들 크기 |
| `main`에 직접 push | PR + 리뷰 후 머지 |
| SDK PR 에서 번들 크기 측정 누락 | size-limit 결과 표 첨부 |
| scope 누락한 모노레포 커밋 | `feat(sdk): ...` 형태 명시 |
