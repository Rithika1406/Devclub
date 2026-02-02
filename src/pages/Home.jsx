import React from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/ui/Hero';
import ContributeSection from '../components/ui/ContributeSection';
import PartnersSection from '../components/ui/PartnersSection';
import ContactSection from '../components/ui/ContactSection';
import Footer from '../components/ui/Footer';

const Home = () => {
    return (
        <Layout>
            <Hero />
            <ContributeSection />
            <PartnersSection />
            <ContactSection />
            <Footer />
        </Layout>
    );
};

export default Home;
