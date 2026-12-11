import type { Page } from '../routing/pageRoute';
import { BrandLogo } from './BrandLogo';

type AssessmentView = 'input' | 'report';

interface SiteHeaderProps {
  page: Page;
  view: AssessmentView;
  canReport: boolean;
  onHome: () => void;
  onAssessment: () => void;
  onReport: () => void;
  onReset: () => void;
}

export function SiteHeader({
  page,
  view,
  canReport,
  onHome,
  onAssessment,
  onReport,
  onReset,
}: SiteHeaderProps) {
  const onPublicPage = page !== 'assessment';

  return (
    <header className="app-header">
      <div className="header-inner">
        <a
          className="brand brand-link"
          href="#/"
          aria-label="SolarBridge Nigeria home"
          aria-current={page === 'home' ? 'page' : undefined}
          onClick={onHome}
        >
          <BrandLogo />
          <span className="brand-text">
            <strong>
              SolarBridge <span>Nigeria</span>
            </strong>
            <span className="brand-sub">
              {onPublicPage ? 'Transparent solar sizing' : 'Solar assessment workspace'}
            </span>
          </span>
        </a>

        {onPublicPage ? (
          <nav className="app-nav public-nav" aria-label="Main navigation">
            <a
              className={`nav-button nav-link${page === 'assumptions' ? ' active' : ''}`}
              href="#/assumptions"
              aria-current={page === 'assumptions' ? 'page' : undefined}
            >
              Assumptions
            </a>
            <a className="nav-button nav-link nav-cta" href="#/assessment">
              Start assessment
            </a>
          </nav>
        ) : (
          <nav className="app-nav app-nav-extended" aria-label="Assessment views">
            <a
              className={`nav-button nav-link${view === 'input' ? ' active' : ''}`}
              href="#/assessment"
              aria-current={view === 'input' ? 'page' : undefined}
              onClick={onAssessment}
            >
              Assessment
            </a>
            <button
              type="button"
              className={`nav-button${view === 'report' ? ' active' : ''}`}
              onClick={onReport}
              disabled={!canReport}
              aria-current={view === 'report' ? 'page' : undefined}
              title={!canReport ? 'Complete the required inputs to generate a report' : undefined}
            >
              Report
            </button>
            <a className="nav-button nav-link" href="#/assumptions">
              Assumptions
            </a>
            <button type="button" className="nav-button nav-reset" onClick={onReset}>
              Reset
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
