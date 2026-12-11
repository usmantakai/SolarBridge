import { AssumptionsSection } from '../components/AssumptionsSection';
import { LoadsSection } from '../components/LoadsSection';
import { ResultsDashboard } from '../components/ResultsDashboard';
import { SolarSection } from '../components/SolarSection';
import type { AppliancePreset } from '../domain/constants';
import type { EfficiencyBreakdown } from '../domain/efficiency';
import type { LoadSummary } from '../domain/loads';
import type { AssessmentResult } from '../domain/recommend';
import type { Assessment, Assumptions, LoadItem, SolarInput } from '../domain/types';
import type { ValidationResult } from '../domain/validation';

interface AssessmentPageProps {
  assessment: Assessment;
  result: AssessmentResult | null;
  validation: ValidationResult;
  loadSummary: LoadSummary;
  efficiency: EfficiencyBreakdown;
  onUpdateLoad: (id: string, patch: Partial<LoadItem>) => void;
  onAddLoad: (preset?: AppliancePreset) => void;
  onRemoveLoad: (id: string) => void;
  onUpdateSolar: (patch: Partial<SolarInput>) => void;
  onUpdateAssumptions: (patch: Partial<Assumptions>) => void;
  onApplyChemistry: (chemistry: Assumptions['batteryChemistry']) => void;
  onOpenReport: () => void;
}

export function AssessmentPage({
  assessment,
  result,
  validation,
  loadSummary,
  efficiency,
  onUpdateLoad,
  onAddLoad,
  onRemoveLoad,
  onUpdateSolar,
  onUpdateAssumptions,
  onApplyChemistry,
  onOpenReport,
}: AssessmentPageProps) {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">Engineering decision support</span>
          <h1>Size a solar system around your actual load.</h1>
          <p>
            Preliminary PV, battery and inverter sizing for Nigerian homes and businesses.
            Transparent calculations, editable assumptions and a printable report. Solar resource
            values come from you — the tool does not invent irradiance data.
          </p>
        </div>
        <ul className="hero-chips" aria-label="Tool characteristics">
          <li>Daily energy balance</li>
          <li>Units on every figure</li>
          <li>Print-ready report</li>
        </ul>
      </section>

      <div className="sections">
        <LoadsSection
          loads={assessment.loads}
          summary={loadSummary}
          errors={validation.errors}
          onChange={onUpdateLoad}
          onAdd={onAddLoad}
          onRemove={onRemoveLoad}
        />
        <SolarSection
          solar={assessment.solar}
          errors={validation.errors}
          warnings={validation.warnings}
          onChange={onUpdateSolar}
        />
        <AssumptionsSection
          assumptions={assessment.assumptions}
          efficiency={efficiency}
          errors={validation.errors}
          warnings={validation.warnings}
          onChange={onUpdateAssumptions}
          onChemistryChange={onApplyChemistry}
        />
        <ResultsDashboard
          result={result}
          validation={validation}
          solar={assessment.solar}
          assumptions={assessment.assumptions}
          onOpenReport={onOpenReport}
        />
      </div>

      <footer className="app-footer">
        <span>
          SolarBridge Nigeria · Preliminary engineering estimate. Not a substitute for a site
          assessment, electrical design or professional installation.
        </span>
        <span>Inputs are saved locally in this browser.</span>
      </footer>
    </>
  );
}
