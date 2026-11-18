import { STANDARD_INVERTER_SIZES_VA } from './constants';
import type { Assumptions } from './types';

export interface InverterSummary {
  continuousVA: number;
  requiredContinuousVA: number;
  surgeVA: number;
  targetVA: number;
  recommendedVA: number;
  exceedsList: boolean;
}

export interface StandardSize {
  va: number;
  exceedsList: boolean;
}

/** Round up to the next size in the common-market list; flag values above it. */
export function nextStandardInverterVA(targetVA: number): StandardSize {
  for (const va of STANDARD_INVERTER_SIZES_VA) {
    if (va >= targetVA) return { va, exceedsList: false };
  }
  return { va: STANDARD_INVERTER_SIZES_VA[STANDARD_INVERTER_SIZES_VA.length - 1], exceedsList: true };
}

/**
 * Inverter sizing:
 *
 * continuous_VA = peak_demand_W ÷ power_factor
 * required_VA   = continuous_VA × (1 + safety_margin)
 * surge_VA      = surge_demand_W ÷ power_factor
 * recommendation = next standard size ≥ max(required_VA, surge_VA)
 */
export function computeInverter(
  peakDemandW: number,
  surgeDemandW: number,
  assumptions: Assumptions,
): InverterSummary {
  const continuousVA = peakDemandW / assumptions.powerFactor;
  const requiredContinuousVA = continuousVA * (1 + assumptions.inverterMargin);
  const surgeVA = surgeDemandW / assumptions.powerFactor;
  const targetVA = Math.max(requiredContinuousVA, surgeVA);
  const { va, exceedsList } = nextStandardInverterVA(targetVA);

  return {
    continuousVA,
    requiredContinuousVA,
    surgeVA,
    targetVA,
    recommendedVA: va,
    exceedsList,
  };
}
