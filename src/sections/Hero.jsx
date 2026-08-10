import { motion } from 'motion/react';
import personalImage from '../assets/images/personal-image.webp';
import pocketLogo from '../assets/images/pocket-logo.png';
import '../styles/hero.css';

const ease = [0.22, 1, 0.36, 1];
const Hero = ({ data = [] }) => {
    const cv = data[0]?.link;
    return <section id="top" className="hero">
        <div className="hero-grid-lines" />
        <motion.div className="aurora aurora-a" animate={{ x:[0,80,-20,0], y:[0,-40,30,0], scale:[1,1.18,.95,1] }} transition={{ duration:16, repeat:Infinity, ease:'easeInOut' }} />
        <motion.div className="aurora aurora-b" animate={{ x:[0,-70,20,0], y:[0,50,-20,0] }} transition={{ duration:19, repeat:Infinity, ease:'easeInOut' }} />
        <div className="container hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="show" variants={{ hidden:{}, show:{ transition:{ staggerChildren:.11, delayChildren:.12 } } }}>
                <motion.span className="availability" variants={{hidden:{opacity:0,y:16},show:{opacity:1,y:0,transition:{duration:.7,ease}}}}><i /> Open to opportunities</motion.span>
                <motion.p className="eyebrow" variants={{hidden:{opacity:0,y:18},show:{opacity:1,y:0,transition:{duration:.7,ease}}}}>Software Engineer · Co-Founder at Pocket</motion.p>
                <motion.h1 variants={{hidden:{opacity:0,y:36},show:{opacity:1,y:0,transition:{duration:.9,ease}}}}>I build interfaces that turn ideas into <span>digital products.</span></motion.h1>
                <motion.p className="hero-lead" variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.8,ease}}}}>Frontend-focused Software Engineer crafting responsive, high-performance experiences with clean, scalable code.</motion.p>
                <motion.div className="hero-actions" variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:.7,ease}}}}><a href="#projects" className="button button-primary">View selected work <span>↘</span></a>{cv && <a href={cv} target="_blank" rel="noreferrer" className="button button-ghost">My résumé ↗</a>}</motion.div>
            </motion.div>
            <motion.div className="hero-visual" initial={{opacity:0,scale:.88,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.25,ease}}>
                <motion.div className="portrait-glow" animate={{rotate:360}} transition={{duration:20,repeat:Infinity,ease:'linear'}} />
                <div className="portrait-frame"><div className="portrait-label"><span>Currently</span><strong>Building useful things</strong></div><img src={personalImage} alt="Mohamed Tarek" /></div>
                <motion.a href="https://play.google.com/store/apps/details?id=com.startix.pocket" target="_blank" rel="noreferrer" aria-label="View Pocket on Google Play" className="floating-card founder-card" animate={{y:[0,-10,0]}} transition={{duration:4,repeat:Infinity,ease:'easeInOut'}}><span className="founder-logo"><img src={pocketLogo} alt="" /></span><span className="founder-copy"><small>Co-Founder at</small><strong>Pocket</strong></span><span className="founder-arrow">↗</span></motion.a>
                <motion.div className="floating-card floating-years" animate={{y:[0,9,0]}} transition={{duration:4.8,repeat:Infinity,ease:'easeInOut'}}><strong>3+</strong><span>years of<br/>experience</span></motion.div>
            </motion.div>
        </div>
        <div className="hero-marquee"><div>REACT <i/> NODE.JS <i/> JAVASCRIPT <i/> EXPRESS <i/> SUPABASE <i/> CREATIVE DEVELOPMENT <i/> REACT <i/> NODE.JS <i/> JAVASCRIPT <i/> EXPRESS <i/> SUPABASE <i/> CREATIVE DEVELOPMENT <i/></div></div>
    </section>;
};
export default Hero;
