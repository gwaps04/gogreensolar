import React, { useState, useEffect } from 'react';
import './GoGreenSolar.css'; 

const GoGreenSolarSalesPage = () => {
  // --- COUNTDOWN LOGIC (Unchanged) ---
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else { seconds = 59; if (minutes > 0) minutes--; else { minutes = 59; hours = (hours > 0) ? hours - 1 : 23; } }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- TESTIMONIALS DATA (Unchanged) ---
  const testimonials = [
    { id: 1, name: "Maria Santos", loc: "Quezon City", img: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop", text: "Grabe, laki ng tipid! From 8k monthly bill, naging 500 pesos na lang. Best investment for our family!" },
    { id: 2, name: "Ramon Bautista", loc: "Laguna", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop", text: "Very professional ang team. Dumating on time, tapos ang linis mag-install. Walang kalat na iniwan." },
    { id: 3, name: "Sarah Geronimo-Lim", loc: "Pasig", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop", text: "I was skeptical at first, pero nung nakita ko na yung savings, wow. Super sulit talaga. Thanks GoGreen!" },
    { id: 4, name: "Jun Reyes", loc: "Cavite", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop", text: "Ang bait ng customer service. Sinagot lahat ng tanong ko about sa warranty at maintenance. 5 stars!" },
    { id: 5, name: "Liza Soberano", loc: "Makati", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop", text: "No more worries pag may power interruption. Kami lang may ilaw sa street namin pag brownout! Astig." },
    { id: 6, name: "Manny P.", loc: "GenSan", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop", text: "Solid ng panels nila, quality talaga. Ilang bagyo na dumaan, very sturdy pa rin. Highly recommended." },
    { id: 7, name: "Grace Poe-Llamanzares", loc: "San Juan", img: "https://images.unsplash.com/photo-1554151228-14d9def656ec?w=150&h=150&fit=crop", text: "Akala ko mahal magpa-solar, pero may installment plan pala sila. Very affordable na para sa middle class." },
    { id: 8, name: "Coco Martin", loc: "Batangas", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop", text: "Napaka-smooth ng transaction. Within 3 days, installed na agad. Ready na for summer heat!" },
    { id: 9, name: "Pia Wurtzbach", loc: "Taguig", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop", text: "Ngayon, 24/7 na kami naka-aircon pero di masakit sa bulsa. Thank you GoGreen Solar for the savings!" },
    { id: 10, name: "Dingdong Dantes", loc: "Rizal", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop", text: "Maganda ang after-sales support. Chine-check nila system namin every 6 months. Kampante kami." },
  ];

  // --- BADGES DATA (With Fixed Images) ---
  const badges = [
    { 
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=150&q=80", 
      label: "DTI Registered" 
    },
    { 
      img: "https://images.unsplash.com/photo-1626265774643-f194303d8d2b?auto=format&fit=crop&w=150&q=80", 
      label: "ISO 9001:2015" 
    },
    { 
      img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=150&q=80", 
      label: "Warranty Guaranteed" 
    },
    { 
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=150&q=80", 
      label: "Licensed Engineers" 
    },
    { 
      img: "https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&w=150&q=80", 
      label: "Top Vendor Bicol" 
    },
    { 
      img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=150&q=80", 
      label: "Tier 1 Panels" 
    },
    { 
      img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=150&q=80", 
      label: "100% Legit" 
    },
  ];

  return (
    <div className="d-flex flex-column min-vh-100 solar-font">
      
      {/* 1. HEADER / NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-red-green py-3 w-100 fixed-top">
        <div className="container-fluid px-4">
          <a className="navbar-brand fw-bold fs-3" href="#">GoGreen Solar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center">
              <li className="nav-item"><a className="nav-link fs-5 px-3" href="#billing">Reduce Your Billing</a></li>
              <li className="nav-item"><a className="nav-link fs-5 px-3" href="#trust-badges"><span className="me-1">🛡️</span> 100% Trusted</a></li>
              <li className="nav-item"><a className="nav-link fs-5 px-3" href="#testimonials">Testimonials</a></li>
              <li className="nav-item"><a className="nav-link fs-5 px-3" href="#quote">Free Quote</a></li>
            </ul>
            <div className="d-none d-lg-block" style={{ width: '140px' }}></div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header id="billing" className="py-5 bg-white mt-5">
        <div className="container py-5 mt-4">
          <div className="row align-items-center">
            <div className="col-lg-6 order-2 order-lg-1">
              <div className="card shadow-lg border-0 rounded-3 overflow-hidden">
                <div className="ratio ratio-16x9">
                  <iframe src="https://www.youtube.com/embed/ELZ0z3y6wrw?rel=0&autoplay=1&mute=1" title="Solar Energy Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
              </div>
            </div>
            <div className="col-lg-6 order-1 order-lg-2 text-center text-lg-start mb-5 mb-lg-0 ps-lg-5">
              <h1 className="display-4 fw-bold mb-3 text-dark">Power Your Home with <span className="text-success">Sunshine</span></h1>
              <p className="lead text-muted mb-4">Slash your electric bill and increase your home value. Watch the video to see how solar energy can save you thousands.</p>
              <div className="bg-light p-4 rounded-3 border border-success border-opacity-25 shadow-sm">
                
                {/* UPDATED: Converted button to anchor tag with new tab attributes */}
                <a 
                  href="https://www.gogreensolarph.com/#book-now" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-warning btn-lg w-100 py-3 fw-bold shadow-sm rounded-pill text-dark text-uppercase mb-3 d-block text-decoration-none" 
                  style={{letterSpacing: '1px'}}
                >
                  Get a Free Assessment →
                </a>

                <div className="d-flex flex-column align-items-center align-items-lg-start">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="badge bg-danger animate-pulse">LIMITED OFFER</span>
                    <span className="fw-bold text-dark small text-uppercase">Early Bird Discount Ends In:</span>
                  </div>
                  <div className="d-flex gap-2">
                    <div className="text-center"><div className="bg-dark text-white rounded p-2 fw-bold fs-4" style={{minWidth: '60px'}}>{String(timeLeft.hours).padStart(2, '0')}</div><small className="text-muted" style={{fontSize: '10px'}}>HRS</small></div>
                    <div className="align-self-center fw-bold fs-4">:</div>
                    <div className="text-center"><div className="bg-dark text-white rounded p-2 fw-bold fs-4" style={{minWidth: '60px'}}>{String(timeLeft.minutes).padStart(2, '0')}</div><small className="text-muted" style={{fontSize: '10px'}}>MIN</small></div>
                    <div className="align-self-center fw-bold fs-4">:</div>
                    <div className="text-center"><div className="bg-danger text-white rounded p-2 fw-bold fs-4" style={{minWidth: '60px'}}>{String(timeLeft.seconds).padStart(2, '0')}</div><small className="text-muted" style={{fontSize: '10px'}}>SEC</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 3. TESTIMONIALS SECTION (Unchanged) */}
      <section id="testimonials" className="py-5 bg-light">
        <div className="container px-4 py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5">Happy Solar Homeowners</h2>
            <p className="lead text-muted">Join over 1,000+ Filipino families saving money today.</p>
            <div className="d-flex justify-content-center text-warning fs-4">★★★★★</div>
          </div>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {testimonials.map((t) => (
              <div className="col" key={t.id}>
                <div className="card h-100 border-0 shadow-sm testimonial-card bg-white p-3">
                  <div className="card-body">
                    <div className="mb-3 star-rating"><i className="bi bi-star-fill"></i> ★★★★★</div>
                    <p className="card-text fst-italic text-secondary mb-4">"{t.text}"</p>
                    <div className="d-flex align-items-center mt-auto">
                      <img src={t.img} alt={t.name} className="rounded-circle testimonial-img me-3" />
                      <div>
                        <h6 className="fw-bold mb-0">{t.name}</h6>
                        <small className="text-muted">{t.loc}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FOOTER / TRUST SECTION */}
      <footer className="footer-gradient pt-5 pb-3 mt-auto">
        <div className="container text-center">
          
          {/* Trust Badges Row */}
          <div id="trust-badges" className="row justify-content-center mb-5">
            <div className="col-12 mb-4">
              <h4 className="text-uppercase fw-bold text-white-50 letter-spacing-2">Accredited & Trusted By</h4>
            </div>
            {/* Grid for badges: 2 per row on mobile, 4 on tablet, 7 on desktop */}
            <div className="row row-cols-2 row-cols-md-4 row-cols-lg-auto justify-content-center g-4">
              {badges.map((badge, index) => (
                <div className="col trust-badge-container d-flex flex-column align-items-center" key={index}>
                  {/* Circle container with Object-Fit Image */}
                  <div className="bg-white rounded-circle p-1 shadow-sm mb-2 d-flex align-items-center justify-content-center overflow-hidden border border-3 border-light" style={{width: '100px', height: '100px'}}>
                    <img 
                      src={badge.img} 
                      alt={badge.label} 
                      className="img-fluid" 
                      style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%'}} 
                    />
                  </div>
                  <div className="trust-text text-white small fw-bold mt-2 text-uppercase" style={{letterSpacing: '0.5px'}}>{badge.label}</div>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-secondary my-5" />

          {/* Contact Information (Unchanged) */}
          <div className="row justify-content-center g-4">
            <div className="col-md-5">
              <div className="d-flex flex-column align-items-center">
                <i className="bi bi-geo-alt-fill fs-2 text-warning mb-3"></i>
                <h5 className="fw-bold">Our Headquarters</h5>
                <p className="mb-0 text-white-50">Sorsogon City & Albay</p>
                <p className="text-white-50">Bicol Region, Philippines</p>
              </div>
            </div>

            <div className="col-md-5">
              <div className="d-flex flex-column align-items-center">
                <i className="bi bi-telephone-fill fs-2 text-warning mb-3"></i>
                <h5 className="fw-bold">Call Us 24/7</h5>
                <p className="mb-0 text-white-50">Sales & Support</p>
                <a href="tel:09397526765" className="text-white fw-bold fs-4 text-decoration-none hover-underline">
                  0939 752 6765
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-5 pt-3 border-top border-secondary text-white-50 small">
            <p>© 2025 GoGreen Solar. All Rights Reserved. | <a href="#" className="text-white-50">Privacy Policy</a></p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default GoGreenSolarSalesPage;