import '../styles/experience.css';

export default function Experience({ data, children }) {
    return (
        <section id="experience" className="section experience-section" aria-labelledby="experience-title">
            <div className="container experience-layout">
                <h2 id="experience-title">Experience</h2>
                <div>
                    {children}
                    <ol className="timeline">
                        {data.map((item) => (
                            <li className="timeline-item" key={item.id}>
                                <article className="timeline-card">
                                    <div className="timeline-card-header">
                                        <h3>{item.company}</h3>
                                        {item.date && <p className="timeline-date">{item.date}</p>}
                                    </div>
                                    {item.title && <p className="timeline-role">{item.title}</p>}
                                    {item.description && <p className="timeline-description">{item.description}</p>}
                                </article>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
