import '../styles/tech-stack.css';

export default function TechStack({ data, children }) {
    return (
        <section id="tech-stack" className="section skills-section" aria-labelledby="skills-title">
            <div className="container">
                <h2 id="skills-title">Toolkit</h2>
                {children}
                <ul className="skills-grid">
                    {data.map((item) => {
                        const accent = item.tech_color?.trim().replace(/^#/, '');
                        return (
                            <li key={item.id} style={/^[0-9a-f]{6}$/i.test(accent) ? { '--skill-accent': `#${accent}` } : undefined}>
                                {item.tech_icon && (
                                    <span className="skill-icon">
                                        <img src={item.tech_icon} alt="" width="30" height="30" loading="lazy" />
                                    </span>
                                )}
                                <span>{item.tech_name}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
