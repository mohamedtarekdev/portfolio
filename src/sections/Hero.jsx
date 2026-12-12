import HeroScene from "../components/HeroScene";
import "../styles/hero.css";

export default function Hero({ resume }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="scene-floor" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">
            Software Engineer
            {/* <span className="hero-focus">Frontend-focused</span> */}
          </p>
          <h1 id="hero-title">
            <span className="hero-name-line">
              <span>Mohamed</span>
            </span>{" "}
            <span className="hero-signature">
              <span className="hero-name-line">
                <span>Tarek</span>
              </span>
            </span>
          </h1>
          <p className="hero-lead">
            I build responsive websites and apps, from the details you interact
            with to the APIs behind them.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary hero-primary"
              href="#experience"
            >
              View my experience <span aria-hidden="true">↓</span>
            </a>
            {resume && (
              <a
                className="button hero-resume"
                href={resume}
                target="_blank"
                rel="noreferrer"
              >
                Résumé <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}
