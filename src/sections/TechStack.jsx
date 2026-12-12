import '../styles/tech-stack.css';

export default function TechStack({ data, children }) {
    return (
        <section id="tech-stack" className="section skills-section" aria-labelledby="skills-title">
            <div className="container skills-layout">
                <h2 id="skills-title">Toolkit</h2>
                <div>
                    {children}
                    <ul className="skills-grid">
                        {data.map((item) => (
                            <li key={item.id}>
                                {item.tech_icon && (
                                    <span className="skill-icon">
                                        <img src={item.tech_icon} alt="" width="24" height="24" loading="lazy" />
                                    </span>
                                )}
                                <span>{item.tech_name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
