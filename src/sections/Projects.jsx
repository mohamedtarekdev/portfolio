import BackgroundCard from '../components/BackgroundCard';
import '../styles/projects.css';
const Projects = ({ data = [] }) => <section id="projects" className="section projects-section"><div className="container"><div className="section-heading light"><span>03 / Selected work</span><h2>Projects built with purpose.</h2><p>A selection of products where engineering meets thoughtful design.</p></div><div className="projects-grid">{data.map((item, index) => <BackgroundCard key={item.id} item={item} index={index} />)}</div></div></section>;
export default Projects;
