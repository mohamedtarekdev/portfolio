import { motion } from 'motion/react';
import BackgroundCard from '../components/BackgroundCard';
import '../styles/projects.css';
const Projects = ({data=[]}) => <section id="projects" className="section projects-section"><div className="project-ambient"/><div className="container"><motion.div className="section-heading light" initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.75}}><span>03 / Selected work</span><h2>Projects built<br/>to make an impact.</h2><p>A selection of products where engineering meets thoughtful design.</p></motion.div><div className="projects-grid">{data.map((item,index)=><BackgroundCard key={item.id} item={item} index={index}/>)}</div></div></section>;
export default Projects;
