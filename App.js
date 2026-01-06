import React, { useState } from "react";
import "./App.css";
import heroPhoto from "./assets/hero-bg.jpg";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  // ✅ Fix for Vercel/GitHub Pages base path
  const BASE = process.env.PUBLIC_URL;

  const journalImages = [
    `${BASE}/images/journal1.jpg`,
    `${BASE}/images/journal2.jpg`,
    `${BASE}/images/journal3.jpg`,
    `${BASE}/images/journal4.jpg`,
    `${BASE}/images/journal5.jpg`,
    `${BASE}/images/journal6.jpg`,
  ];

  return (
    <div className="app-root">
      {/* NAVBAR */}
      <header className="nav">
        <div className="nav-brand">Koukies Journey</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Me</a>
          <a href="#gallery">Tour Gallery</a>
          <a href="#journal">Journal</a>
          <a href="#certs">Certification</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero hero-travel">
        <div className="hero-decor hero-decor--plane">✈️</div>
        <div className="hero-decor hero-decor--sun">☀️</div>
        <div className="hero-decor hero-decor--pin">📍</div>

        <div className="hero-inner">
          {/* LEFT */}
          <div className="hero-text">
            <p className="hero-kicker">Educational Tour • 2025</p>
            <h1>
              My <span className="hero-highlight">Educational</span> Tour Adventure
            </h1>
            <p className="hero-sub">
              A collection of journal entries, certificates, and captured moments from our
              educational tour.
            </p>

            <div className="hero-buttons">
              <a href="#gallery" className="btn btn-primary">
                View Tour Photos
              </a>
              <a href="#journal" className="btn btn-outline">
                Read My Journal
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">4</span>
                <span className="hero-stat-label">Days on tour</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">5+</span>
                <span className="hero-stat-label">Places visited</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">∞</span>
                <span className="hero-stat-label">Memories</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-badge">Student Travel Log</div>

            <div className="hero-photo-circle">
              <img src={heroPhoto} alt="Tour highlight" />
            </div>

            <ul className="hero-card-list">
              <li>✅ Hands-on industry learning</li>
              <li>✅ Cultural exploration</li>
              <li>✅ Real-world experiences</li>
            </ul>

            <div className="hero-card-footer">
              <span className="hero-tag-chip">#EducationalTour</span>
              <span className="hero-tag-chip">#StudentJourney</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="section-header">
          <h2>About Me</h2>
          <p>A short introduction and what I learned from the tour.</p>
        </div>

        <div className="about-grid">
          <div>
            <h3>Hi, I&apos;m Kouki Iwata</h3>
            <p>
              I am a student who loves learning through experience. The educational tour helped me
              see real-world applications of what we learn in school.
            </p>
            <p>This website showcases my journey, reflections, and accomplishments.</p>

            <ul className="about-list">
              <li>🚌 Industry visits</li>
              <li>🌏 Cultural insights</li>
              <li>🤝 Collaboration and teamwork</li>
              <li>📞 +63 (953) 490-3127</li>
              <li>📧 kouki.iwata@hcdc.edu.ph</li>
            </ul>
          </div>

          <aside className="about-card">
            <h4>Trip Snapshot</h4>
            <ul>
              <li>
                <span>Destination:</span> Cebu - Bohol
              </li>
              <li>
                <span>Duration:</span> November 19-22, 2025
              </li>
              <li>
                <span>School:</span> Holy Cross Davao College
              </li>
              <li>
                <span>Course / Strand:</span> 3rd Year BSIT
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="section section-alt">
        <div className="section-header">
          <h2>Tour Gallery</h2>
          <p>A collection of memorable moments from our tour.</p>
        </div>

        <div className="gallery-grid">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => {
            const imgSrc = `${BASE}/images/photo${n}.jpg`;
            return (
              <figure
                key={n}
                className="gallery-card"
                onClick={() => setSelectedImage(imgSrc)}
              >
                <img src={imgSrc} alt={`Tour photo ${n}`} />
                {(n === 1 || n === 3 || n === 5) && (
                  <figcaption>With Big Boss.</figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </section>

      {/* JOURNAL */}
      <section id="journal" className="section">
        <div className="section-header">
          <h2>Journal</h2>
        </div>

        <div className="journal-grid">
          {journalImages.map((src, index) => (
            <button
              key={index}
              type="button"
              className="journal-item-btn"
              onClick={() => setSelectedImage(src)}
            >
              <img src={src} className="journal-photo" alt={`Journal ${index + 1}`} />
            </button>
          ))}
        </div>
      </section>

      {/* MODAL */}
      {selectedImage && (
        <div className="journal-modal-backdrop" onClick={() => setSelectedImage(null)}>
          <div className="journal-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="journal-modal-close"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            <img src={selectedImage} alt="Selected" className="journal-modal-photo" />
          </div>
        </div>
      )}

      {/* CERTIFICATION */}
      <section id="certs" className="section section-alt">
        <div className="section-header">
          <h2>Certifications</h2>
          <p>Recognition received from the educational tour.</p>
        </div>

        <div className="cert-grid">
          <article className="cert-card">
            <img src={`${BASE}/images/certificate1.jpg`} alt="Participation certificate" />
          </article>

          <article className="cert-card">
            <img src={`${BASE}/images/certificate2.jpg`} alt="Completion certificate" />
          </article>
        </div>
      </section>

      <footer className="footer">
        <p>© {new Date().getFullYear()} My Educational Tour Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
