const audiences = [
  {
    title: 'Homeowners',
    description: 'Turn your appliance list into a clear starting point for a solar and battery decision.',
  },
  {
    title: 'Installers',
    description: 'Prepare a consistent preliminary sizing sheet before the detailed site survey.',
  },
  {
    title: 'Small businesses',
    description: 'Estimate daily energy, peak demand and backup requirements for a shop or office.',
  },
  {
    title: 'Engineering teams',
    description: 'Use a transparent method with substituted formulas that can be checked by hand.',
  },
];

const steps = [
  {
    title: 'Build your load schedule',
    description:
      'List appliances, quantities, rated power, daily run-time and motor surge factors. Energy and peak demand update as you type.',
  },
  {
    title: 'Enter the site solar resource',
    description:
      'Use annual average and worst-month peak sun hours from the source you trust. SolarBridge never invents irradiance values.',
  },
  {
    title: 'Review and print the assessment',
    description:
      'See the PV array, battery bank and inverter recommendation with the assumptions and formulas that produced them.',
  },
];

const outputs = [
  {
    label: 'Solar array',
    title: 'PV capacity and yield',
    description:
      'Required and installed kWp, module count, design-month yield, annual yield and demand coverage.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" />
      </svg>
    ),
  },
  {
    label: 'Battery bank',
    title: 'Usable capacity and configuration',
    description:
      'Nominal and usable kWh, series and parallel arrangement, bank voltage and the autonomy provided.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="7" width="16" height="10" rx="2" />
        <path d="M21 10v4M6 10v4M10 10v4M14 10v4" />
      </svg>
    ),
  },
  {
    label: 'Inverter',
    title: 'Continuous and surge demand',
    description:
      'Power-factor conversion, safety margin, motor surge target and the next standard inverter size.',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z" />
      </svg>
    ),
  },
];

export function LandingPage() {
  return (
    <div className="landing-page">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero-glow" aria-hidden="true" />
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-copy">
            <span className="landing-eyebrow">Preliminary solar sizing · Built for Nigeria</span>
            <h1 id="landing-title">Solar sizing you can audit.</h1>
            <p className="landing-lede">
              Build an appliance load schedule, size the PV array, battery bank and inverter, and
              generate a transparent printable assessment — entirely in your browser.
            </p>
            <div className="landing-actions">
              <a className="landing-button landing-button-primary" href="#/assessment">
                Start an assessment
              </a>
              <a className="landing-button landing-button-secondary" href="#/assumptions">
                Review assumptions
              </a>
            </div>
            <ul className="landing-trust" aria-label="Product characteristics">
              <li>No account required</li>
              <li>No irradiance data invented</li>
              <li>Inputs stay in your browser</li>
            </ul>
          </div>

          <figure className="landing-preview" aria-labelledby="landing-preview-caption">
            <div className="landing-preview-banner">
              <span className="landing-preview-badge">Illustrative output</span>
              <span>Example inputs only</span>
            </div>
            <div className="landing-preview-metrics">
              <div>
                <span>Daily energy</span>
                <strong>4.2 kWh</strong>
              </div>
              <div>
                <span>Peak demand</span>
                <strong>1.8 kW</strong>
              </div>
            </div>
            <div className="landing-preview-systems">
              <div className="landing-preview-card">
                <span>PV array</span>
                <strong>1.65 kWp</strong>
                <small>3 × 550 Wp modules</small>
              </div>
              <div className="landing-preview-card">
                <span>Battery</span>
                <strong>5.1 kWh</strong>
                <small>LiFePO4 example</small>
              </div>
              <div className="landing-preview-card">
                <span>Inverter</span>
                <strong>3.5 kVA</strong>
                <small>next standard size</small>
              </div>
            </div>
            <div className="landing-preview-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <figcaption id="landing-preview-caption">
              Example values for layout illustration only. They are not a performance claim or a
              calculation for your site. Your assessment uses the inputs and assumptions you enter.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="landing-audience" aria-labelledby="audience-title">
        <div className="landing-container">
          <div className="landing-section-heading landing-section-heading-inline">
            <span className="landing-eyebrow">Designed for practical decisions</span>
            <h2 id="audience-title">One sizing workflow, four user groups.</h2>
          </div>
          <div className="landing-audience-grid">
            {audiences.map((audience) => (
              <article key={audience.title} className="landing-audience-item">
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section" id="how-it-works" aria-labelledby="how-title">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">How it works</span>
            <h2 id="how-title">From appliance list to a defensible estimate.</h2>
            <p>
              SolarBridge keeps the method visible. Every headline figure is tied to your inputs,
              applied assumptions and a formula shown in the report.
            </p>
          </div>
          <ol className="landing-step-grid">
            {steps.map((step, index) => (
              <li key={step.title} className="landing-step">
                <span className="landing-step-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="landing-section landing-outputs" aria-labelledby="outputs-title">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">What the assessment covers</span>
            <h2 id="outputs-title">Three systems, one energy balance.</h2>
          </div>
          <div className="landing-output-grid">
            {outputs.map((output) => (
              <article key={output.label} className="landing-output-card">
                <div className="landing-output-icon">{output.icon}</div>
                <span className="landing-output-label">{output.label}</span>
                <h3>{output.title}</h3>
                <p>{output.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-transparency" aria-labelledby="transparency-title">
        <div className="landing-container landing-transparency-grid">
          <div>
            <span className="landing-eyebrow landing-eyebrow-light">Transparent by design</span>
            <h2 id="transparency-title">Deterministic calculations. Visible assumptions.</h2>
            <p>
              SolarBridge is a decision-support calculator, not a black box. The engineering method
              is fixed, the assumptions are editable and the report shows the arithmetic behind the
              recommendation.
            </p>
          </div>
          <ul className="landing-principles">
            <li>
              <strong>No generative AI in the calculation path</strong>
              <span>Results come from deterministic TypeScript functions.</span>
            </li>
            <li>
              <strong>Your solar resource, your source</strong>
              <span>The tool does not bundle, fetch or fabricate irradiance data.</span>
            </li>
            <li>
              <strong>Local browser state</strong>
              <span>Your draft stays in this browser and is never uploaded by the app.</span>
            </li>
            <li>
              <strong>Printable audit trail</strong>
              <span>Formulas, substituted values, warnings and limitations appear in the report.</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="landing-limits" aria-labelledby="limits-title">
        <div className="landing-container landing-limits-grid">
          <div>
            <span className="landing-eyebrow">Preliminary by design</span>
            <h2 id="limits-title">A starting point for professional review.</h2>
          </div>
          <div>
            <p>
              The calculator uses a daily energy-balance method. It does not model hourly load
              profiles, shading, tilt or azimuth, battery ageing, cable voltage drop, protection
              coordination, structural mounting or cost and payback.
            </p>
            <a className="landing-text-link" href="#/assumptions">
              Read the assumptions and limitations →
            </a>
          </div>
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="cta-title">
        <div className="landing-container landing-cta-inner">
          <div>
            <span className="landing-eyebrow landing-eyebrow-light">Start with your actual load</span>
            <h2 id="cta-title">Build a transparent preliminary assessment.</h2>
            <p>No account, no upload and no invented solar data.</p>
          </div>
          <a className="landing-button landing-button-sun" href="#/assessment">
            Open the assessment tool
          </a>
        </div>
      </section>
    </div>
  );
}
