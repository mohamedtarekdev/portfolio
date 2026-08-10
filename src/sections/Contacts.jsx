import { motion } from 'motion/react';
import '../styles/contacts.css';
const Contacts = ({data=[]}) => {
    const emailItem=data.find(item=>item.value?.includes('@'))??data[2];
    const socials=data.filter((item,index)=>item.link&&index!==0);
    return <section id="contacts" className="section contact-section"><motion.div className="container contact-card" initial={{opacity:0,scale:.94}} whileInView={{opacity:1,scale:1}} viewport={{once:true,amount:.25}} transition={{duration:.8}}><p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s create something<br/><em>remarkable together.</em></h2>{emailItem?.value&&<a className="email-link" href={`mailto:${emailItem.value}`}>{emailItem.value} <span>↗</span></a>}<div className="social-links">{socials.map(item=><a key={item.id} href={item.link} target="_blank" rel="noreferrer">{item.icon&&<img src={item.icon} alt=""/>}{item.value}</a>)}</div></motion.div></section>;
};
export default Contacts;
