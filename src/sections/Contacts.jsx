import '../styles/contacts.css';
const Contacts = ({ data = [] }) => {
    const emailItem = data.find(item => item.value?.includes('@')) ?? data[2];
    const socials = data.filter((item, index) => item.link && index !== 0);
    return <section id="contacts" className="section contact-section"><div className="container contact-card"><p className="eyebrow">Have a project in mind?</p><h2>Let’s create something<br /><em>remarkable together.</em></h2>{emailItem?.value && <a className="email-link" href={`mailto:${emailItem.value}`}>{emailItem.value} <span>↗</span></a>}<div className="social-links">{socials.map(item => <a key={item.id} href={item.link} target="_blank" rel="noreferrer">{item.icon && <img src={item.icon} alt="" />}{item.value}</a>)}</div></div></section>;
};
export default Contacts;
