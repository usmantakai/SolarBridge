import { APP_VERSION } from '../domain/constants';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  return (
    <footer className="public-footer">
      <div className="public-footer-inner">
        <div className="public-footer-brand">
          <BrandLogo size={34} />
          <div>
            <strong>SolarBridge Nigeria</strong>
            <p>Preliminary PV, battery and inverter sizing for Nigerian homes and businesses.</p>
          </div>
        </div>
        <nav className="public-footer-nav" aria-label="Footer navigation">
          <a href="#/assessment">Assessment</a>
          <a href="#/assumptions">Assumptions &amp; limitations</a>
        </nav>
      </div>
      <p className="public-footer-note">
        Results are preliminary estimates and depend entirely on the inputs and assumptions you
        provide. SolarBridge does not supply or verify irradiance data. Confirm every design with a
        qualified solar professional before purchase or installation.
      </p>
      <div className="public-footer-base">
        <span>© {new Date().getFullYear()} Usman Sabitu. All rights reserved.</span>
        <span>SolarBridge Nigeria · v{APP_VERSION}</span>
      </div>
    </footer>
  );
}
