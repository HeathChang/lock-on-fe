import { describe, expect, it } from 'vitest';
import {
  wilsonCI,
  ciWidth,
  isSampleSufficient,
  twoProportionPValue,
  cohensD,
  cliffsDelta,
  isSignificant,
} from './stats';

describe('wilsonCI', () => {
  it('n=0 이면 [0,0] 반환', () => {
    expect(wilsonCI(0, 0)).toEqual([0, 0]);
  });

  it('k=0/n=100 은 0 근처 좁은 구간', () => {
    const [lo, hi] = wilsonCI(0, 100);
    expect(lo).toBeCloseTo(0, 10);
    expect(hi).toBeGreaterThan(0);
    expect(hi).toBeLessThan(0.05);
  });

  it('k=n=100 은 1 근처 좁은 구간', () => {
    const [lo, hi] = wilsonCI(100, 100);
    expect(hi).toBeCloseTo(1, 10);
    expect(lo).toBeGreaterThan(0.95);
  });

  it('k=50/n=100 은 0.5 를 중심으로 한 구간', () => {
    const [lo, hi] = wilsonCI(50, 100);
    expect(lo).toBeGreaterThan(0.39);
    expect(lo).toBeLessThan(0.41);
    expect(hi).toBeGreaterThan(0.59);
    expect(hi).toBeLessThan(0.61);
  });

  it('k > n 이면 RangeError', () => {
    expect(() => wilsonCI(10, 5)).toThrow(RangeError);
  });
});

describe('isSampleSufficient', () => {
  it('기본 임계 200', () => {
    expect(isSampleSufficient(199)).toBe(false);
    expect(isSampleSufficient(200)).toBe(true);
  });
});

describe('twoProportionPValue', () => {
  it('동일 비율은 p=1 근처', () => {
    expect(twoProportionPValue(50, 100, 50, 100)).toBeCloseTo(1, 5);
  });

  it('명확한 차이는 p < 0.05', () => {
    // 30% vs 50%, n=200 each → 큰 차이
    const p = twoProportionPValue(60, 200, 100, 200);
    expect(p).toBeLessThan(0.001);
  });

  it('n=0 이면 p=1', () => {
    expect(twoProportionPValue(0, 0, 5, 100)).toBe(1);
  });
});

describe('cohensD', () => {
  it('동일 평균은 0', () => {
    expect(cohensD(10, 10, 2, 2, 50, 50)).toBe(0);
  });

  it('1 SD 차이는 ~1', () => {
    expect(cohensD(11, 10, 1, 1, 100, 100)).toBeCloseTo(1, 1);
  });
});

describe('cliffsDelta', () => {
  it('동일 분포는 0', () => {
    expect(cliffsDelta([1, 2, 3], [1, 2, 3])).toBe(0);
  });

  it('완전 우월은 1', () => {
    expect(cliffsDelta([4, 5, 6], [1, 2, 3])).toBe(1);
  });

  it('완전 열세는 -1', () => {
    expect(cliffsDelta([1, 2, 3], [4, 5, 6])).toBe(-1);
  });

  it('빈 배열은 0', () => {
    expect(cliffsDelta([], [1, 2])).toBe(0);
  });
});

describe('isSignificant', () => {
  it('p < 0.05 면 true', () => {
    expect(isSignificant(0.04)).toBe(true);
    expect(isSignificant(0.05)).toBe(false);
    expect(isSignificant(0.06)).toBe(false);
  });
});

describe('ciWidth', () => {
  it('구간 폭 반환', () => {
    expect(ciWidth([0.2, 0.5])).toBeCloseTo(0.3, 10);
  });
});
