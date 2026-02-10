import './DockingBay.css';

function DockingBay() {
  return (
    <section id="bay" className="docking-bay">
      <div className="bay-image-container">
        <img src="/images/additional.png" alt="Orbital Forge docking bay interior" />
        <div className="bay-overlay"></div>
        <div className="bay-scanlines"></div>
      </div>

      <div className="bay-content">
        <div className="section-header">
          <div className="header-line"></div>
          <h2 className="section-title">
            <span className="title-marker">&#9608;&#9608;</span>
            DOCKING BAY 7-GAMMA
            <span className="title-marker">&#9608;&#9608;</span>
          </h2>
          <p className="section-subtitle">BERTH ALLOCATION // CURRENT CAPACITY STATUS</p>
          <div className="header-line"></div>
        </div>

        <div className="bay-grid">
          <div className="bay-info">
            <div className="bay-stat-row">
              <span className="bay-label">ACTIVE BERTHS:</span>
              <span className="bay-value text-operational">12 / 16</span>
            </div>
            <div className="bay-stat-row">
              <span className="bay-label">QUEUE DEPTH:</span>
              <span className="bay-value text-gold">3 VESSELS</span>
            </div>
            <div className="bay-stat-row">
              <span className="bay-label">AVG TURNAROUND:</span>
              <span className="bay-value">4.2 CYCLES</span>
            </div>
            <div className="bay-stat-row">
              <span className="bay-label">BAY STATUS:</span>
              <span className="bay-value text-operational">ACCEPTING VESSELS</span>
            </div>
          </div>

          <div className="bay-info">
            <h3 className="bay-info-heading">CLEARANCE REQUIREMENTS</h3>
            <ul className="bay-list">
              <li><span className="list-marker">&#9654;</span> Valid Imperial transponder codes</li>
              <li><span className="list-marker">&#9654;</span> Cargo manifest declaration</li>
              <li><span className="list-marker">&#9654;</span> Gellar field inspection pass</li>
              <li><span className="list-marker">&#9654;</span> Crew bio-scan clearance</li>
            </ul>
            <a href="#contact" className="btn btn-primary">
              <span className="btn-icon">&#9881;</span> REQUEST BERTH
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DockingBay;
