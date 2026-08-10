import { useEffect, useState } from 'react';
import Logo from '../assets/images/logo.png';
import '../styles/navbar.css';

const links = [
    ['tech-stack', 'Skills'],
    ['experience', 'Experience'],
    ['projects', 'Projects'],
    ['contacts', 'Contact'],
];

function NavbarComponent({ data = [] }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');
    const cv = data[0]?.link;

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
            { rootMargin: '-35% 0px -55%' }
        );
        links.forEach(([id]) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    return (
        <header className="site-header">
            <div className="nav-wrap">
                <a className="brand" href="#top" aria-label="Mohamed Tarek home">
                    <img src={Logo} alt="Mohamed Tarek" />
                </a>
                <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
                    <span /><span />
                </button>
                <nav className={open ? 'nav-links open' : 'nav-links'}>
                    {links.map(([id, label]) => (
                        <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
                    ))}
                    {cv && <a className="nav-cta" href={cv} target="_blank" rel="noreferrer">Download CV ↗</a>}
                </nav>
            </div>
        </header>
    );
}

export default NavbarComponent;
