import HeroScene from "../components/HeroScene";
import "../styles/hero.css";

export default function Hero({ resume }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">Software Engineer <span /> Frontend-focused</p>
          <h1 id="hero-title">
            Mohamed
            <br />
            Tarek
          </h1>
          <p className="hero-lead">
            I build responsive websites and apps, from the details you interact
            with to the APIs behind them.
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
        <HeroScene />
      </div>
    </section>
  );
}
