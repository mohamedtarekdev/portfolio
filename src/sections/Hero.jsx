import personalImage from '../assets/images/personal-image.webp';
import '../styles/hero.css';

const Hero = ({ data = [] }) => {
    const cv = data[0]?.link;
    return (
        <section id="top" className="hero">
            <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
            <div className="container hero-grid">
                <div className="hero-copy">
                    <span className="availability"><i /> Available for new opportunities</span>
                    <p className="eyebrow">Hello, I’m Mohamed Tarek</p>
                    <h1>I build digital products that feel <em>effortless.</em></h1>
                    <p className="hero-lead">Software engineer and full-stack developer focused on thoughtful interfaces, scalable systems, and web experiences people enjoy using.</p>
                    <div className="hero-actions">
                        <a href="#projects" className="button button-primary">Explore my work <span>↘</span></a>
                        {cv && <a href={cv} target="_blank" rel="noreferrer" className="button button-ghost">Download résumé</a>}
                    </div>
                    <div className="hero-meta"><span>Based in Egypt</span><span>•</span><span>Working worldwide</span></div>
                </div>
                <div className="hero-visual">
                    <div className="portrait-frame"><div className="portrait-code">&lt;developer /&gt;</div><img src={personalImage} alt="Mohamed Tarek" /></div>
                    <div className="floating-card"><strong>3+</strong><span>Years crafting<br />web experiences</span></div>
                </div>
            </div>
        </section>
    );
};
export default Hero;
