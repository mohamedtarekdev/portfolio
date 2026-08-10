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

function App() {
    const [data, setData] = useState(emptyData);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [techs, experiences, projects, contacts] = await Promise.all([
                    supabase.from('technologies').select('*').order('tech_order'),
                    supabase.from('experiences').select('*').order('order'),
                    supabase.from('projects').select('*, project_technologies (technologies (*))').order('order', { ascending: false }),
                    supabase.from('contacts').select('*').order('order'),
                ]);

                setData({
                    techs: techs.data ?? [],
                    experiences: experiences.data ?? [],
                    projects: projects.data ?? [],
                    contacts: contacts.data ?? [],
                });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <Loading />;

    return (
        <div className="site-shell">
            <ScrollProgress />
            <NavbarComponent data={data.contacts} />
            <main>
                <Hero data={data.contacts} />
                <TechStack data={data.techs} />
                <Experience data={data.experiences} />
                <Projects data={data.projects} />
                <Contacts data={data.contacts} />
            </main>
            <Footer />
        </div>
    );
}

export default App;
