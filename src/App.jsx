import { useEffect, useState } from 'react';
import NavbarComponent from './components/NavbarComponent';
import Hero from './sections/Hero';
import TechStack from './sections/TechStack';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contacts from './sections/Contacts';
import Footer from './sections/Footer';
import Loading from './components/Loading';
import ScrollProgress from './components/ScrollProgress';
import { supabase } from './config/supabaseClient';

const emptyData = { techs: [], experiences: [], projects: [], contacts: [] };
const sections = Object.keys(emptyData);

export default function App() {
    const [data, setData] = useState(emptyData);
    const [failed, setFailed] = useState([]);
    const [pending, setPending] = useState(true);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchData() {
            if (!supabase) {
                setFailed(sections);
                setPending(false);
                return;
            }

            const queries = [
                supabase.from('technologies').select('*').order('tech_order'),
                supabase.from('experiences').select('*').order('order'),
                supabase.from('projects').select('*, project_technologies (technologies (*))').order('order', { ascending: false }),
                supabase.from('contacts').select('*').order('order'),
            ];

            const results = await Promise.allSettled(queries.map((query) => query.abortSignal(controller.signal)));
            if (controller.signal.aborted) return;

            const updated = {};
            const errors = [];
            results.forEach((result, index) => {
                const section = sections[index];
                if (result.status === 'rejected' || result.value.error) {
                    errors.push(section);
                } else {
                    updated[section] = result.value.data ?? [];
                }
            });

            setData((previous) => ({ ...previous, ...updated }));
            setFailed(errors);
            setPending(false);
        }

        fetchData();
        return () => controller.abort();
    }, [attempt]);

    function retry() {
        setPending(true);
        setAttempt((previous) => previous + 1);
    }

    function sectionStatus(section) {
        return <Loading pending={pending && data[section].length === 0} failed={failed.includes(section)} onRetry={supabase && retry} />;
    }

    return (
        <div className="site-shell" id="top">
            <a className="skip-link" href="#main-content">Skip to content</a>
            <ScrollProgress />
            <NavbarComponent />
            <main id="main-content">
                <Hero resume={data.contacts[0]?.link} />
                <Projects data={data.projects}>{sectionStatus('projects')}</Projects>
                <Experience data={data.experiences}>{sectionStatus('experiences')}</Experience>
                <TechStack data={data.techs}>{sectionStatus('techs')}</TechStack>
                <Contacts data={data.contacts}>{sectionStatus('contacts')}</Contacts>
            </main>
            <Footer />
        </div>
    );
}
