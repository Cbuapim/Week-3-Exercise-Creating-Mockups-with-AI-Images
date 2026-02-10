import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-scanlines"></div>

      <div className="hero-image-container">
        <img src="/images/hero.png" alt="Orbital Forge Void Repair Station exterior view" />
      </div>

      <div className="hero-content">
        <div className="warning-stripe top"></div>

        <div className="hero-text">
          <h1 className="hero-title">
            <span className="title-prefix">/// IMPERIAL CLASS</span>
            VOID REPAIR STATION
            <span className="title-suffix">SECTOR 7-GAMMA ///</span>
          </h1>

          <p className="hero-subtitle">
            AUTHORIZED MAINTENANCE FACILITY FOR ALL CLASSES OF VOID-FARING VESSELS.
            <br />
            <span className="highlight">24 CYCLES OPERATIONAL. NO QUESTIONS ASKED.</span>
          </p>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">2,847</span>
              <span className="stat-label">VESSELS SERVICED</span>
            </div>
            <div className="stat">
              <span className="stat-number">99.7%</span>
              <span className="stat-label">SURVIVAL RATE</span>
            </div>
            <div className="stat">
              <span className="stat-number">0</span>
              <span className="stat-label">REPORTED INCIDENTS</span>
            </div>
          </div>

          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">
              <span className="btn-icon">&#9881;</span> REQUEST DOCKING
            </a>
            <a href="#bay" className="btn btn-secondary">
              VIEW REPAIR BAYS
            </a>
          </div>
        </div>

        <div className="warning-stripe bottom"></div>
      </div>

      <div className="hero-corner tl"></div>
      <div className="hero-corner tr"></div>
      <div className="hero-corner bl"></div>
      <div className="hero-corner br"></div>
    </section>
  );
}

export default Hero;
