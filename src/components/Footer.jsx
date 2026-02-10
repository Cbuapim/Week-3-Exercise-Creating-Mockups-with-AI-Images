import './Footer.css';

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-warning-stripe"></div>

      <div className="footer-container">
        <div className="footer-grid">

          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">&#9881;</span>
              <span className="logo-text">ORBITAL FORGE</span>
            </div>
            <p className="footer-tagline">
              "From the void we forge, to the void we return."
            </p>
            <div className="station-id">
              STATION ID: OF-7G-2847<br />
              SECTOR: GAMMA-7<br />
              CLASSIFICATION: ALPHA-PRIORITY
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">
              <span className="heading-prefix">//</span> VOXLINK CHANNELS
            </h4>
            <ul className="footer-links">
              <li>
                <span className="link-prefix">&#9658;</span>
                EMERGENCY: VOX-911-FORGE
              </li>
              <li>
                <span className="link-prefix">&#9658;</span>
                DOCKING: VOX-BAY-7GAMMA
              </li>
              <li>
                <span className="link-prefix">&#9658;</span>
                REQUISITIONS: VOX-REQ-2847
              </li>
              <li>
                <span className="link-prefix">&#9658;</span>
                ASTROPATH: PSI-LINK-ACTIVE
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">
              <span className="heading-prefix">//</span> OPERATIONAL HOURS
            </h4>
            <ul className="footer-links">
              <li>STANDARD CYCLE: 24/7/365</li>
              <li>WARP-TIME VARIANCE: +/- 3 CYCLES</li>
              <li className="highlight">EMERGENCY: ALWAYS ACTIVE</li>
            </ul>
            <div className="certifications">
              <span className="cert">MECHANICUS CERTIFIED</span>
              <span className="cert">VOID-RATED</span>
              <span className="cert">XENOS CLEARED</span>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">
              <span className="heading-prefix">//</span> LOCATION
            </h4>
            <div className="coordinates">
              <div className="coord-item">
                <span className="coord-label">GALACTIC X:</span>
                <span className="coord-value">-127.445</span>
              </div>
              <div className="coord-item">
                <span className="coord-label">GALACTIC Y:</span>
                <span className="coord-value">+89.221</span>
              </div>
              <div className="coord-item">
                <span className="coord-label">GALACTIC Z:</span>
                <span className="coord-value">-12.008</span>
              </div>
            </div>
            <p className="nav-note">
              &#9888; Standard warp routes available. Gellar field inspection required.
            </p>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="footer-line"></div>
          <div className="footer-bottom-content">
            <p className="copyright">
              &#9670; M42.847 ORBITAL FORGE STATION &#9670; ALL RIGHTS RESERVED UNDER IMPERIAL LAW &#9670;
            </p>
            <p className="disclaimer">
              Unauthorized access will be met with immediate servitor conversion.
              The Omnissiah protects.
            </p>
            <div className="imperial-seal">
              &#9733; AVE IMPERATOR &#9733;
            </div>
          </div>
        </div>
      </div>

      <div className="footer-scanlines"></div>
    </footer>
  );
}

export default Footer;
