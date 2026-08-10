import { motion } from 'motion/react';
import '../styles/contacts.css';

const contactTypes = ['location', 'email', 'phone'];
const ContactIcon = ({ type }) => {
    const paths = {
        location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
        email: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
        phone: <path d="M7.2 3.5 10 7.8 8.1 9.7c1.3 2.7 3.5 4.9 6.2 6.2l1.9-1.9 4.3 2.8c.4.3.6.8.4 1.3-.7 1.8-2.4 2.9-4.3 2.7C9.4 20 4 14.6 3.2 7.4 3 5.5 4.1 3.8 5.9 3.1c.5-.2 1 0 1.3.4Z"/>,
    };
    return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
};

const Contacts = ({ data = [] }) => {
    const details = data.slice(1, 4).map((item, index) => ({ ...item, type: contactTypes[index] }));
    const socials = data.slice(4);
    const hrefFor = (item) => item.type === 'email' ? `mailto:${item.value}` : item.type === 'phone' ? `tel:${item.value?.replace(/\s/g, '')}` : item.link;

    return <section id="contacts" className="section contact-section"><motion.div className="container contact-card" initial={{opacity:0,scale:.96}} whileInView={{opacity:1,scale:1}} viewport={{once:true,amount:.2}} transition={{duration:.75}}>
        <p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s create something<br/><em>remarkable together.</em></h2>
        <div className="contact-details">{details.map((item)=>{
            const content = <><span className="contact-icon"><ContactIcon type={item.type}/></span><span><small>{item.type}</small><strong>{item.value}</strong></span></>;
            const href=hrefFor(item);
            return href ? <a key={item.id??item.type} href={href} target={item.type==='location'?'_blank':undefined} rel={item.type==='location'?'noreferrer':undefined}>{content}</a> : <div key={item.id??item.type}>{content}</div>;
        })}</div>
        <div className="social-links">{socials.map(item=><a key={item.id} href={item.link} target="_blank" rel="noreferrer">{item.icon&&<img src={item.icon} alt=""/>}{item.value}</a>)}</div>
    </motion.div></section>;
};
export default Contacts;
