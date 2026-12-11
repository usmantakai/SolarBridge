import {
  CHEMISTRY_PRESETS,
  DEFAULT_ASSUMPTIONS,
  MAX_STANDARD_INVERTER_VA,
} from '../domain/constants';
import { formatNumber, formatPercent, formatWhole } from '../domain/format';

const assumptionRows = [
  {
    label: 'Diversity factor',
    value: formatPercent(DEFAULT_ASSUMPTIONS.diversityFactor),
    basis: 'Share of connected load assumed to run simultaneously at peak.',
  },
  {
    label: 'Power factor',
    value: formatNumber(DEFAULT_ASSUMPTIONS.powerFactor, 2),
    basis: 'Converts peak watts to inverter VA.',
  },
  {
    label: 'Inverter safety margin',
    value: formatPercent(DEFAULT_ASSUMPTIONS.inverterMargin),
    basis: 'Headroom above continuous demand.',
  },
  {
    label: 'Inverter efficiency',
    value: formatPercent(DEFAULT_ASSUMPTIONS.inverterEfficiency),
    basis: 'DC-to-AC conversion efficiency.',
  },
  {
    label: 'System DC voltage',
    value: `${formatWhole(DEFAULT_ASSUMPTIONS.dcBusVoltage)} V`,
    basis: 'Nominal battery and inverter DC bus.',
  },
  {
    label: 'Battery autonomy',
    value: `${formatNumber(DEFAULT_ASSUMPTIONS.autonomyDays, 1)} day`,
    basis: 'Days the battery must carry the daily load.',
  },
  {
    label: 'Battery chemistry',
    value: CHEMISTRY_PRESETS[DEFAULT_ASSUMPTIONS.batteryChemistry].label,
    basis: 'Selected chemistry preset; lead-acid uses different defaults.',
  },
  {
    label: 'Depth of discharge',
    value: formatPercent(DEFAULT_ASSUMPTIONS.batteryDoD),
    basis: 'Usable share of nominal battery capacity.',
  },
  {
    label: 'Battery round-trip efficiency',
    value: formatPercent(DEFAULT_ASSUMPTIONS.batteryRoundTrip),
    basis: 'Charging and discharging losses.',
  },
  {
    label: 'Battery unit',
    value: `${formatNumber(DEFAULT_ASSUMPTIONS.batteryUnitVoltage, 1)} V / ${formatWhole(DEFAULT_ASSUMPTIONS.batteryUnitWh)} Wh`,
    basis: 'Nominal rating of one battery module or unit.',
  },
  {
    label: 'Soiling loss',
    value: formatPercent(DEFAULT_ASSUMPTIONS.soilingLoss),
    basis: 'Dust and dirt on the modules.',
  },
  {
    label: 'Temperature derating',
    value: formatPercent(DEFAULT_ASSUMPTIONS.temperatureLoss),
    basis: 'High module operating temperature.',
  },
  {
    label: 'Module mismatch',
    value: formatPercent(DEFAULT_ASSUMPTIONS.mismatchLoss),
    basis: 'Variation between modules in a string.',
  },
  {
    label: 'DC cable loss',
    value: formatPercent(DEFAULT_ASSUMPTIONS.dcCableLoss),
    basis: 'Resistive losses in DC wiring.',
  },
  {
    label: 'Availability',
    value: formatPercent(DEFAULT_ASSUMPTIONS.availabilityLoss),
    basis: 'Downtime for maintenance and faults.',
  },
];

const limitations = [
  'Daily energy-balance method using monthly average solar resource values. No hourly simulation, load profile or day-to-day variability is modelled.',
  'Irradiance is supplied by the user and is not verified. Shading, tilt, azimuth, horizon and site-specific soiling patterns are not modelled.',
  'Losses are user-selected percentages applied uniformly. Module temperature is not modelled hour by hour.',
  'Battery sizing uses energy capacity only. Discharge C-rate, temperature derating, cycle life, ageing and manufacturer limits are not verified.',
  'Inverter sizing uses a simplified single-motor surge model and a standard size list. Manufacturer surge curves and parallel inverter operation are not modelled.',
  'No cable voltage drop, protection coordination, earthing, structural mounting, metering or grid-interconnection design is included.',
  'No cost, payback, financing or procurement analysis is included.',
  'Results are not a substitute for a site survey, electrical design, safety checks, permitting or professional installation.',
];

export function AssumptionsPage() {
  return (
    <div className="assumptions-page">
      <section className="public-page-hero" aria-labelledby="assumptions-title">
        <div className="landing-container">
          <span className="landing-eyebrow landing-eyebrow-light">Engineering transparency</span>
          <h1 id="assumptions-title">Assumptions and limitations</h1>
          <p>
            SolarBridge produces a preliminary, deterministic estimate from the inputs you provide.
            This page explains what is calculated, which defaults are applied, what is deliberately
            excluded and where professional review is required.
          </p>
          <div className="public-hero-actions">
            <a className="landing-button landing-button-sun" href="#/assessment">
              Open the assessment tool
            </a>
            <a className="landing-button landing-button-secondary" href="#/">
              Back to overview
            </a>
          </div>
        </div>
      </section>

      <section className="assumptions-section" aria-labelledby="method-title">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">What is calculated</span>
            <h2 id="method-title">A visible daily energy balance.</h2>
            <p>
              The tool converts an appliance schedule and user-supplied solar resource into a
              preliminary PV, battery and inverter recommendation. It does not optimise a system or
              claim measured performance.
            </p>
          </div>
          <div className="assumptions-card-grid">
            <article className="assumptions-card">
              <span className="assumptions-index">01</span>
              <h3>Electrical load</h3>
              <p>
                Daily, monthly and annual energy; connected load; diversified peak demand; and the
                surge increment from the largest motor load.
              </p>
            </article>
            <article className="assumptions-card">
              <span className="assumptions-index">02</span>
              <h3>Solar array</h3>
              <p>
                PV capacity required before module rounding, installed kWp, module count, design-month
                yield, annual yield and annual demand coverage.
              </p>
            </article>
            <article className="assumptions-card">
              <span className="assumptions-index">03</span>
              <h3>Battery and inverter</h3>
              <p>
                Usable and nominal battery capacity, series and parallel configuration, autonomy, and
                inverter continuous/surge sizing up to {formatWhole(MAX_STANDARD_INVERTER_VA / 1000)} kVA.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="assumptions-section assumptions-section-tinted" aria-labelledby="inputs-title">
        <div className="landing-container assumptions-two-column">
          <div>
            <span className="landing-eyebrow">Required inputs</span>
            <h2 id="inputs-title">What you must supply.</h2>
            <ul className="assumptions-check-list">
              <li>An appliance schedule with quantity, rated power, hours per day, days per week and surge factor.</li>
              <li>A site label for the report, such as a town or project name.</li>
              <li>Annual average daily peak sun hours (kWh/m²/day).</li>
              <li>Worst-month daily peak sun hours (kWh/m²/day).</li>
              <li>The nameplate rating of one PV module in Wp.</li>
              <li>Any changes to the editable engineering assumptions.</li>
            </ul>
          </div>
          <aside className="assumptions-policy" aria-labelledby="data-policy-title">
            <span className="landing-eyebrow landing-eyebrow-light">Solar resource policy</span>
            <h2 id="data-policy-title">Your data, your source.</h2>
            <p>
              SolarBridge does not bundle a solar atlas, call a weather API or fabricate irradiance
              values. You must look up the solar resource for the site and enter it. The report repeats
              that provenance.
            </p>
            <p>
              The application links to Global Solar Atlas, PVGIS and NASA POWER as reference sources,
              but does not fetch, verify or store data from them.
            </p>
          </aside>
        </div>
      </section>

      <section className="assumptions-section" aria-labelledby="defaults-title">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">Default assumptions</span>
            <h2 id="defaults-title">Starting values — every one is editable.</h2>
            <p>
              These defaults are applied to a new assessment. The values actually used are printed in
              the generated report. The lead-acid preset uses a different depth of discharge,
              round-trip efficiency and battery unit.
            </p>
          </div>
          <div className="assumptions-table-wrap">
            <table className="assumptions-table">
              <thead>
                <tr>
                  <th scope="col">Assumption</th>
                  <th scope="col">Default</th>
                  <th scope="col">Basis</th>
                </tr>
              </thead>
              <tbody>
                {assumptionRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                    <td>{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="assumptions-section assumptions-section-tinted" aria-labelledby="limits-title">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">Limitations</span>
            <h2 id="limits-title">What this tool does not do.</h2>
          </div>
          <ol className="assumptions-limits">
            {limitations.map((limitation) => (
              <li key={limitation}>{limitation}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="assumptions-section" aria-labelledby="review-title">
        <div className="landing-container assumptions-review">
          <div>
            <span className="landing-eyebrow">Intended use</span>
            <h2 id="review-title">Decision support, not final design.</h2>
            <p>
              Use SolarBridge for early-stage planning, installer preparation, education and
              engineering review. Results depend entirely on the inputs and assumptions you enter.
            </p>
            <p>
              Do not use the output as a final system design, procurement commitment, safety case,
              grid-interconnection study or contractual performance estimate. Engage a qualified solar
              engineer or installer to verify the design on site.
            </p>
          </div>
          <aside className="assumptions-review-card">
            <strong>Before purchase or installation</strong>
            <ul>
              <li>Verify appliance ratings and actual run-time.</li>
              <li>Confirm site solar resource and shading.</li>
              <li>Review cable, protection and structural requirements.</li>
              <li>Have the final design checked by a qualified professional.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="landing-cta" aria-labelledby="assumptions-cta-title">
        <div className="landing-container landing-cta-inner">
          <div>
            <span className="landing-eyebrow landing-eyebrow-light">Ready to begin</span>
            <h2 id="assumptions-cta-title">Start with your own load schedule.</h2>
            <p>Your draft stays in this browser. No account or upload is required.</p>
          </div>
          <a className="landing-button landing-button-sun" href="#/assessment">
            Open the assessment tool
          </a>
        </div>
      </section>
    </div>
  );
}
