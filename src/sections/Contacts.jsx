import '../styles/contacts.css';

export default function Contacts({ data, children }) {
    const [, location, email, phone, ...socials] = data;

    const details = [
        { label: 'Email', item: email, href: email?.value && `mailto:${email.value}` },
        { label: 'Phone', item: phone, href: phone?.value && `tel:${phone.value.replace(/\s/g, '')}` },
        { label: 'Location', item: location, href: location?.link === 'null' ? undefined : location?.link, external: true },
    ];

    return (
        <section id="contacts" className="section contact-section" aria-labelledby="contact-title">
            <div className="container contact-layout">
                <div>
                    <h2 id="contact-title">Get in touch</h2>
                    {email?.value && (
                        <a className="button button-primary" href={`mailto:${email.value}`}>
                            Send me an email <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
                <div>
                    {children}
                    <dl className="contact-details">
                        {details.filter(({ item }) => item?.value).map(({ label, item, href, external }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>
                                    {href
                                        ? <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{item.value}</a>
                                        : item.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    {socials.length > 0 && (
                        <ul className="social-links" aria-label="Social profiles">
                            {socials.map((item) => (
                                <li key={item.id}>
                                    <a href={item.link} target="_blank" rel="noreferrer">
                                        {item.value} <span aria-hidden="true">↗</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
