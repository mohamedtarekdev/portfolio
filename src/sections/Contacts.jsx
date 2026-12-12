import { useState } from 'react';
import '../styles/contacts.css';

export default function Contacts({ data, children }) {
    const [, location, email, phone, ...socials] = data;
    const [copyResult, setCopyResult] = useState(null);

    const details = [
        { label: 'Phone', item: phone, href: phone?.value && `tel:${phone.value.replace(/\s/g, '')}` },
        { label: 'Location', item: location, href: location?.link === 'null' ? undefined : location?.link, external: true },
    ];

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email.value);
            setCopyResult('Email copied.');
        } catch {
            setCopyResult('Select the address to copy it manually.');
        }
    }

    return (
        <section id="contacts" className="section contact-section" aria-labelledby="contact-title">
            <div className="container contact-layout">
                <div className="contact-intro">
                    <h2 id="contact-title">Get in touch</h2>
                    {email?.value && (
                        <div className="contact-email">
                            <a className="contact-address" href={`mailto:${email.value}`}>
                                <span>{email.value}</span>
                                <span className="contact-arrow" aria-hidden="true">↗</span>
                            </a>
                            <button type="button" className="contact-copy" onClick={copyEmail}>
                                Copy email
                            </button>
                            <p className="contact-feedback" role="status">{copyResult}</p>
                        </div>
                    )}
                </div>
                <div className="contact-channels">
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
