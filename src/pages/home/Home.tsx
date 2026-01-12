import React from 'react';
import LandingNavbar from '../../components/LandingNavbar';
import Footer from '../../components/Footer';
import Hero from '../../components/home/Hero';
import Features from '../../components/home/Features';
import HowItWorks from '../../components/home/HowItWorks';
import Stats from '../../components/home/Stats';
import CTA from '../../components/home/CTA';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen">
            <LandingNavbar />
            <div className="relative">
                <div className="sticky top-0 h-screen">
                    <Hero />
                </div>
                <div className="relative z-10">
                    <Features />
                    <HowItWorks />
                    <Stats />
                    <CTA />
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default Home;