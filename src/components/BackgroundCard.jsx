function BackgroundCard({ item, index }) {
    const techs = item.project_technologies ?? [];
    return <article className="project-card"><div className="project-number">{String(index + 1).padStart(2, '0')}</div><div className="project-content"><div className="project-status"><i className={item.completed ? 'complete' : ''} />{item.completed ? 'Completed' : 'In progress'}</div><h3>{item.title}</h3><p>{item.description}</p><div className="project-techs">{techs.slice(0, 5).map(({ technologies: tech }) => tech && <span key={tech.id}><img src={tech.tech_icon} alt="" />{tech.tech_name}</span>)}</div></div><div className="project-links">{item.github_link && <a href={item.github_link} target="_blank" rel="noreferrer">Code ↗</a>}{item.demo_link && <a href={item.demo_link} target="_blank" rel="noreferrer">Live site ↗</a>}</div></article>;
}
export default BackgroundCard;
