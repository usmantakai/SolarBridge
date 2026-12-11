import { useEffect, useMemo, useRef, useState } from 'react';
import { ReportView } from './components/ReportView';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { computeEfficiency } from './domain/efficiency';
import { computeLoads } from './domain/loads';
import { computeAssessment } from './domain/recommend';
import { validateAssessment } from './domain/validation';
import { AssessmentPage } from './pages/AssessmentPage';
import { AssumptionsPage } from './pages/AssumptionsPage';
import { LandingPage } from './pages/LandingPage';
import { usePageRoute } from './routing/usePageRoute';
import type { Page } from './routing/pageRoute';
import { useAssessment } from './state/useAssessment';

const PAGE_META: Record<Page, { title: string; description: string }> = {
  home: {
    title: 'SolarBridge Nigeria — Transparent solar system sizing',
    description:
      'Preliminary solar PV, battery and inverter sizing for Nigerian homes and businesses. Transparent calculations, editable assumptions and a printable assessment report.',
  },
  assessment: {
    title: 'Solar assessment tool — SolarBridge Nigeria',
    description:
      'Build an appliance load schedule and size a preliminary solar PV, battery and inverter system with SolarBridge Nigeria.',
  },
  assumptions: {
    title: 'Assumptions and limitations — SolarBridge Nigeria',
    description:
      'Review SolarBridge Nigeria calculation assumptions, default values, limitations and professional-review requirements.',
  },
};

const REPORT_META = {
  title: 'Preliminary solar assessment report — SolarBridge Nigeria',
  description:
    'Printable preliminary solar PV, battery and inverter assessment report from SolarBridge Nigeria.',
};

export default function App() {
  const {
    assessment,
    updateLoad,
    addLoad,
    removeLoad,
    updateSolar,
    updateAssumptions,
    applyChemistry,
    reset,
  } = useAssessment();
  const { page, navigate } = usePageRoute();

  const [view, setView] = useState<'input' | 'report'>('input');
  const [generatedAt, setGeneratedAt] = useState<Date>(() => new Date());
  const mainRef = useRef<HTMLElement>(null);
  const previousPage = useRef<Page>(page);

  const validation = useMemo(() => validateAssessment(assessment), [assessment]);
  const result = useMemo(
    () => (validation.canCompute ? computeAssessment(assessment) : null),
    [assessment, validation],
  );
  const loadSummary = useMemo(
    () => computeLoads(assessment.loads, assessment.assumptions.diversityFactor),
    [assessment.loads, assessment.assumptions.diversityFactor],
  );
  const efficiency = useMemo(() => computeEfficiency(assessment.assumptions), [assessment.assumptions]);

  useEffect(() => {
    if (page !== 'assessment') setView('input');
  }, [page]);

  useEffect(() => {
    const meta = page === 'assessment' && view === 'report' ? REPORT_META : PAGE_META[page];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [page, view]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (previousPage.current !== page) {
      previousPage.current = page;
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [page]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  const openReport = () => {
    if (!result) return;
    setGeneratedAt(new Date());
    setView('report');
  };

  const openAssessment = () => {
    setView('input');
    navigate('assessment');
  };

  const handleReset = () => {
    if (!window.confirm('Reset all inputs to the defaults? This clears the draft saved in this browser.')) {
      return;
    }
    reset();
    setView('input');
  };

  return (
    <div className={`app app-${page}`}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <SiteHeader
        page={page}
        view={view}
        canReport={Boolean(result)}
        onHome={() => navigate('home')}
        onAssessment={openAssessment}
        onReport={openReport}
        onReset={handleReset}
      />

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className={page === 'assessment' ? 'page' : 'public-main'}
      >
        {page === 'home' && <LandingPage />}
        {page === 'assumptions' && <AssumptionsPage />}
        {page === 'assessment' &&
          (view === 'report' && result ? (
            <ReportView
              assessment={assessment}
              result={result}
              generatedAt={generatedAt}
              validationNotes={validation.warnings.map((warning) => warning.message)}
              onBack={() => setView('input')}
            />
          ) : (
            <AssessmentPage
              assessment={assessment}
              result={result}
              validation={validation}
              loadSummary={loadSummary}
              efficiency={efficiency}
              onUpdateLoad={updateLoad}
              onAddLoad={addLoad}
              onRemoveLoad={removeLoad}
              onUpdateSolar={updateSolar}
              onUpdateAssumptions={updateAssumptions}
              onApplyChemistry={applyChemistry}
              onOpenReport={openReport}
            />
          ))}
      </main>

      {page !== 'assessment' && <SiteFooter />}
    </div>
  );
}
