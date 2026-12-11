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
                                <p className="timeline-date">{item.date}</p>
                                <h3>{item.company}</h3>
                                <p className="timeline-role">{item.title}</p>
                                <p className="timeline-description">{item.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
