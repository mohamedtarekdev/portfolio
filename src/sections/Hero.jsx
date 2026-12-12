import portrait from "../assets/images/personal-image.webp";
import "../styles/hero.css";

export default function Hero({ resume }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">Software Engineer</p>
          <h1 id="hero-title">
            Mohamed
            <br />
            Tarek
          </h1>
          <p className="hero-lead">
            I build web products, from the interfaces people use to the APIs
            that power them.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experience">
              View my experience <span aria-hidden="true">↓</span>
            </a>
            {resume && (
              <a
                className="text-link"
                href={resume}
                target="_blank"
                rel="noreferrer"
              >
                Résumé <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <div className="portrait-disc" aria-hidden="true" />
            <div className="portrait-grid" aria-hidden="true" />
            <img
              className="portrait"
              src={portrait}
              alt="Mohamed Tarek"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
