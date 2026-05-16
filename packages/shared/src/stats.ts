// Lock-On 통계 유틸 — vision.md §4.3 설득력 레이어의 수학 토대.
//
// dashboard 와 be 가 공유. SDK 는 import 하지 않는다.
// 외부 의존성 0 (simple-statistics 회피) — 직접 구현.

// ── 비율 추정 ─────────────────────────────────

/**
 * Wilson 95% 신뢰구간 (이항 비율).
 * 비율 p = k/n 의 95% CI. n 이 작아도 Wald 보다 안정적.
 *
 * @param k 성공 횟수
 * @param n 총 시도 횟수
 * @param z 정규분포 분위수 (95% → 1.96, 99% → 2.576)
 * @returns [lower, upper] — 둘 다 0~1 범위로 클램프됨
 */
export function wilsonCI(k: number, n: number, z = 1.96): readonly [number, number] {
  if (n <= 0) return [0, 0];
  if (k < 0 || k > n) throw new RangeError('wilsonCI: k must be 0 <= k <= n');
  const p = k / n;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const center = (p + z2 / (2 * n)) / denom;
  const margin = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return [Math.max(0, center - margin), Math.min(1, center + margin)];
}

/** 신뢰구간의 폭 (= upper - lower). UI 에 "오차 막대" 폭으로 그대로 사용 가능. */
export function ciWidth(ci: readonly [number, number]): number {
  return ci[1] - ci[0];
}

// ── 샘플 충분도 ───────────────────────────────

/**
 * 비율 추정에 필요한 최소 표본 수 임계.
 * vision.md §4.3 의 "데이터 부족" 배지 트리거 기준.
 *
 * 기본 200 — 5%p 폭의 CI 를 보장하기 위한 보수적 임계.
 */
export function isSampleSufficient(n: number, threshold = 200): boolean {
  return n >= threshold;
}

// ── 두 비율 비교 (A/B, 전·후) ──────────────────

/**
 * 두 비율의 차이에 대한 양측 z-test p-value.
 * vision.md §4.3 "차이 검정 — 자동 p-value".
 */
export function twoProportionPValue(
  k1: number,
  n1: number,
  k2: number,
  n2: number,
): number {
  if (n1 <= 0 || n2 <= 0) return 1;
  const p1 = k1 / n1;
  const p2 = k2 / n2;
  const pPool = (k1 + k2) / (n1 + n2);
  const se = Math.sqrt(pPool * (1 - pPool) * (1 / n1 + 1 / n2));
  if (se === 0) return 1;
  const z = (p1 - p2) / se;
  return 2 * (1 - normalCdf(Math.abs(z)));
}

// ── 효과 크기 ─────────────────────────────────

/**
 * Cohen's d — 두 평균의 표준화된 효과 크기.
 * 0.2/0.5/0.8 = 작음/중간/큼 (Cohen 1988).
 */
export function cohensD(
  mean1: number,
  mean2: number,
  sd1: number,
  sd2: number,
  n1: number,
  n2: number,
): number {
  const totalN = n1 + n2 - 2;
  if (totalN <= 0) return 0;
  const pooledVar = ((n1 - 1) * sd1 * sd1 + (n2 - 1) * sd2 * sd2) / totalN;
  const pooledSd = Math.sqrt(pooledVar);
  return pooledSd === 0 ? 0 : (mean1 - mean2) / pooledSd;
}

/**
 * Cliff's delta — 두 분포의 우열 비교 (-1 ~ +1). 비모수.
 * 분포가 정규성 가정 어려운 행동 데이터(체류 시간 등)에 적합.
 *
 * 0.147/0.33/0.474 = 작음/중간/큼 (Romano 등).
 */
export function cliffsDelta(a: readonly number[], b: readonly number[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  let greater = 0;
  let less = 0;
  for (const x of a) {
    for (const y of b) {
      if (x > y) greater++;
      else if (x < y) less++;
    }
  }
  return (greater - less) / (a.length * b.length);
}

// ── 유의성 판정 ───────────────────────────────

/**
 * p-value < threshold 이면 유의. 기본 0.05.
 * vision.md §4.3 "유의미하지 않으면 색을 빼고 회색으로 출력".
 */
export function isSignificant(pValue: number, threshold = 0.05): boolean {
  return pValue < threshold;
}

// ── 내부 ─────────────────────────────────────

/**
 * 표준 정규 분포 CDF 근사 (Abramowitz & Stegun 26.2.17).
 * 정밀도 ~7.5e-8 — z-test p-value 계산에 충분.
 */
function normalCdf(x: number): number {
  if (x < 0) return 1 - normalCdf(-x);
  const b1 = 0.319381530;
  const b2 = -0.356563782;
  const b3 = 1.781477937;
  const b4 = -1.821255978;
  const b5 = 1.330274429;
  const p = 0.2316419;
  const c = 0.39894228;
  const t = 1 / (1 + p * x);
  return 1 - c * Math.exp((-x * x) / 2) * t * (b1 + t * (b2 + t * (b3 + t * (b4 + t * b5))));
}
