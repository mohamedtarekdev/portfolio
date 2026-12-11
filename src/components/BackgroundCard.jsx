function TabarkArtwork() {
    return (
        <div className="tabark-artwork" aria-hidden="true">
            <div className="tabark-structure">
                <span /><span /><span /><span /><span />
            </div>
            <span className="tabark-wordmark">Tabark<br />Trading</span>
        </div>
    );
}

export default function BackgroundCard({ item, featured = false }) {
    const techs = (item.project_technologies ?? []).flatMap(({ technologies }) => technologies ? [technologies] : []);
    const hasArtwork = featured && item.title === 'Tabark Trading';

    return (
        <article className={hasArtwork ? 'project-card project-feature' : 'project-card'}>
            {hasArtwork && <TabarkArtwork />}
            <div className="project-content">
                <p className="project-status">
                    <span className={item.completed ? 'complete' : undefined} aria-hidden="true" />
                    {item.completed ? 'Completed' : 'In progress'}
                </p>
                <h3>{item.title}</h3>
                <p className="project-description">{item.description}</p>
                {techs.length > 0 && (
                    <ul className="project-techs" aria-label="Technologies">
                        {techs.slice(0, 5).map((tech) => <li key={tech.id}>{tech.tech_name}</li>)}
                    </ul>
                )}
                {(item.github_link || item.demo_link) && (
                    <div className="project-links">
                        {item.demo_link && (
                            <a className="text-link" href={item.demo_link} target="_blank" rel="noreferrer">
                                Live site <span aria-hidden="true">↗</span>
                            </a>
                        )}
                        {item.github_link && (
                            <a className="text-link" href={item.github_link} target="_blank" rel="noreferrer">
                                Source code <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
