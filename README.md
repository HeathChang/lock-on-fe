# Lock-On

> **"Hotjar 는 데이터를 보여준다. Lock-On 은 결정을 도와준다."**

행동 분석 SaaS — 마우스·스크롤·클릭·프러스트레이션 시그널을 **통계적 신뢰도와 한국어 권고문**으로 전달.

## 모노레포 구조

| 패키지 | 책임 | 룰셋 |
|--------|------|------|
| `packages/sdk` | 호스트 사이트 임베드용 (vanilla TS, zero-dep, <15KB) | `.ruler/sdk.md` |
| `packages/dashboard` | 로그인 후 분석 UI (React 18 + Vite + Visx) | `.ruler/frontend.md` |
| `packages/landing` | 마케팅·가입·온보딩 (Astro Islands) | `.ruler/frontend.md` |
| `packages/shared` | 이벤트 스키마(Zod) + 통계 유틸 (모두 공통) | `.ruler/base.md` |
| `packages/ui` | 디자인 시스템 (토큰 + 컴포넌트) | `.ruler/base.md` |

## 빠른 시작

```bash
pnpm install
pnpm dev        # 전 패키지 dev (turbo 병렬)
pnpm build      # 전 패키지 빌드
pnpm typecheck
pnpm lint
pnpm test
pnpm size       # SDK 번들 크기 검사 (<15KB gzip)
```

## 진실의 원천

- **[vision.md](./.ruler/vision.md)** — 제품 비전, 차별점, 평가 카탈로그, 결정 이력. 모든 에이전트의 SSOT.
- **[.ruler/](./.ruler/)** — 코딩·보안·Git·SDK·하네스 룰셋.

## 하네스 (다중 에이전트 협업)

`.ruler/CLAUDE.md` 가 매 세션 자동 로드되어 8 에이전트 모드(Planner → Researcher → Implementer → Reviewer → Security Auditor → QA → Guardian → Reporter)로 작동.

## 핵심 차별점 (vision.md §2-A)

1. **통계적 신뢰도 First-Class** — 모든 카드에 (n, 95% CI, p-value). 유의하지 않으면 회색.
2. **데이터 주권 + PII 비수집 절대선** — AWS 서울 + 입력값 절대 미수집.
3. **한국어 자연어 권고문** — 카드마다 "이 영역은 ... → ... 검토" 자동 부착.
4. **SDK 경량성** — <15KB gzip, +50ms LCP 미만, vanilla TS zero-dep.
