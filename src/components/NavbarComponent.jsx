import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import LogoMark from '../assets/images/mt-mark.svg';
import '../styles/navbar.css';

const links = [['tech-stack','Skills'],['experience','Experience'],['projects','Projects'],['contacts','Contact']];

function NavbarComponent({ data = [] }) {
    const [open,setOpen]=useState(false);
    const [active,setActive]=useState('');
    const [scrolled,setScrolled]=useState(false);
    const cv=data[0]?.link;

    useEffect(()=>{
        const onScroll=()=>setScrolled(window.scrollY>40);
        window.addEventListener('scroll',onScroll,{passive:true});
        onScroll();
        const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&setActive(entry.target.id)),{rootMargin:'-35% 0px -55%'});
        links.forEach(([id])=>{const section=document.getElementById(id);if(section)observer.observe(section)});
        return()=>{window.removeEventListener('scroll',onScroll);observer.disconnect()};
    },[]);

    return <motion.header className={`site-header ${scrolled?'scrolled':''}`} initial={{opacity:0,y:-24}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.15}}>
        <div className="nav-wrap">
            <a className="brand" href="#top" aria-label="Mohamed Tarek home"><span className="brand-mark"><img src={LogoMark} alt="" /></span><span className="brand-copy"><strong>Mohamed Tarek</strong><small>Software Engineer · Frontend-focused</small></span></a>
            <nav className={open?'nav-links open':'nav-links'}>
                <div className="nav-menu">{links.map(([id,label])=><a key={id} href={`#${id}`} className={active===id?'active':''} onClick={()=>setOpen(false)}><i/>{label}</a>)}</div>
                {cv&&<a className="nav-cta" href={cv} target="_blank" rel="noreferrer">Résumé <span>↗</span></a>}
            </nav>
            <button className={`menu-toggle ${open?'active':''}`} onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><span/><span/></button>
        </div>
    </motion.header>;
}
export default NavbarComponent;
