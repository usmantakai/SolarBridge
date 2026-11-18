import { describe, expect, it } from 'vitest';
import { DEFAULT_ASSUMPTIONS } from './constants';
import { computeInverter, nextStandardInverterVA } from './inverter';

// Hand calculation, 575 W peak, 875 W surge, PF 0.9, 25% margin:
// Continuous VA = 575 ÷ 0.9 = 638.89 VA
// Required VA   = 638.89 × 1.25 = 798.61 VA
// Surge VA      = 875 ÷ 0.9 = 972.22 VA
// Target        = max(798.61, 972.22) = 972.22 → next standard 1000 VA
describe('computeInverter', () => {
  it('sizes on the larger of continuous margin and surge demand', () => {
    const result = computeInverter(575, 875, DEFAULT_ASSUMPTIONS);
    expect(result.continuousVA).toBeCloseTo(638.89, 2);
    expect(result.requiredContinuousVA).toBeCloseTo(798.61, 2);
    expect(result.surgeVA).toBeCloseTo(972.22, 2);
    expect(result.targetVA).toBeCloseTo(972.22, 2);
    expect(result.recommendedVA).toBe(1000);
    expect(result.exceedsList).toBe(false);
  });

  it('flags projects beyond the standard size list', () => {
    const result = computeInverter(30000, 35000, DEFAULT_ASSUMPTIONS);
    expect(result.exceedsList).toBe(true);
    expect(result.recommendedVA).toBe(20000);
  });
});

describe('nextStandardInverterVA', () => {
  it('returns the exact size when the target matches a standard rating', () => {
    expect(nextStandardInverterVA(1000)).toEqual({ va: 1000, exceedsList: false });
  });

  it('rounds up to the next rating', () => {
    expect(nextStandardInverterVA(1000.1)).toEqual({ va: 1500, exceedsList: false });
  });
});
