import BackgroundCard from '../components/BackgroundCard';
import '../styles/projects.css';

export default function Projects({ data, children }) {
    return (
        <section id="projects" className="section projects-section" aria-labelledby="projects-title">
            <div className="container">
                <div className="projects-heading">
                    <h2 id="projects-title">Selected work</h2>
                    <p>Websites, apps and APIs I’ve built.</p>
                </div>
                {children}
                <div className="projects-grid">
                    {data.map((item, index) => <BackgroundCard key={item.id} item={item} featured={index === 0} />)}
                </div>
            </div>
        </section>
    );
}
