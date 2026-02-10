import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: "PLASMA CORE REPAIR",
      subtitle: "ENGINE SYSTEMS",
      description: "Full reactor core maintenance, plasma conduit replacement, and fusion chamber calibration. Certified for Class-VII military grade engines.",
      clearance: "LEVEL 3",
      image: "/images/services.png",
    },
    {
      id: 2,
      title: "HULL RESTORATION",
      subtitle: "ARMOR SYSTEMS",
      description: "Void-rated hull welding, ablative armor patching, and structural integrity restoration. Xenos damage specialists available.",
      clearance: "LEVEL 2",
      image: "/images/additional.png",
    },
    {
      id: 3,
      title: "COGITATOR RITES",
      subtitle: "NAVIGATION SYSTEMS",
      description: "Navigation array diagnostics, machine spirit appeasement, and void shield recalibration. Data-corruption purging included.",
      clearance: "LEVEL 4",
      image: "/images/additional_1.png",
    }
  ];

  return (
    <section id="services" className="services">
      <div className="section-header">
        <div className="header-line"></div>
        <h2 className="section-title">
          <span className="title-marker">&#9608;&#9608;</span>
          MAINTENANCE PROTOCOLS
          <span className="title-marker">&#9608;&#9608;</span>
        </h2>
        <p className="section-subtitle">AUTHORIZED REPAIR SERVICES // MECHANICUS APPROVED</p>
        <div className="header-line"></div>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="card-header">
              <span className="service-number">0{service.id}</span>
              <span className="clearance-badge">CLEARANCE: {service.clearance}</span>
            </div>

            <div className="service-image">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="card-content">
              <span className="service-subtitle">{service.subtitle}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>

              <div className="service-footer">
                <div className="status-indicator">
                  <span className="status-dot"></span>
                  OPERATIONAL
                </div>
                <button className="service-btn">REQUEST SERVICE &#9654;</button>
              </div>
            </div>

            <div className="card-corners">
              <span className="corner tl"></span>
              <span className="corner tr"></span>
              <span className="corner bl"></span>
              <span className="corner br"></span>
            </div>
          </div>
        ))}
      </div>

      <div className="services-notice">
        <span className="notice-icon">&#9888;</span>
        WARNING: Unauthorized modifications may result in immediate servitor conversion.
        All repairs logged with Administratum.
      </div>
    </section>
  );
}

export default Services;
