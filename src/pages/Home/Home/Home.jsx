import React from 'react';
import Banner from '../Banner/Banner';
import WhyPropertyQuest from '../WhyPropertyQuest/WhyPropertyQuest';
import PqtIntelligence from '../PqtIntelligence/PqtIntelligence';
import PqtAdvantage from '../PqtAdvantage/PqtAdvantage';
import TurkishCitizenship from '../TurkishCitizenship/TurkishCitizenship';
import HowItWorks from '../HowItWorks/HowItWorks';
import BlogSection from '../BlogSection/BlogSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <WhyPropertyQuest></WhyPropertyQuest>
            <PqtIntelligence></PqtIntelligence>
            <PqtAdvantage></PqtAdvantage>
            <BlogSection></BlogSection>
            <HowItWorks></HowItWorks>
            <TurkishCitizenship></TurkishCitizenship>
        </div>
    );
};

export default Home;