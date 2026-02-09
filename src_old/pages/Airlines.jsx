import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Airlines = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Airlines',
        description: 'Explore the history of commercial aviation',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Airlines' }, { '@type': 'Thing', name: 'Aviation' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Aircraft', description: 'Commercial plane' },
        { url: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=800', title: 'Airport', description: 'Terminal' },
        { url: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?w=800', title: 'Takeoff', description: 'Plane departing' },
        { url: 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=800', title: 'Cabin', description: 'Inside plane' },
        { url: 'https://images.pexels.com/photos/2064123/pexels-photo-2064123.jpeg', title: 'Cockpit', description: 'Flight deck' },
        { url: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800', title: 'Sky', description: 'Above clouds' },
        {
            url: 'https://images.pexels.com/photos/35279844/pexels-photo-35279844.jpeg', title: 'Wing', description: 'Aircraft wing'
        },
        { url: 'https://images.unsplash.com/photo-1559268950-2d7ceb2efa3a?w=800', title: 'Runway', description: 'Airport runway' },
        { url: 'https://images.pexels.com/photos/5778550/pexels-photo-5778550.jpeg', title: 'First Class', description: 'Luxury travel' },
        { url: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800', title: 'Luggage', description: 'Travel bags' },
        { url: 'https://images.pexels.com/photos/33997478/pexels-photo-33997478.jpeg', title: 'Control Tower', description: 'Air traffic' },
        { url: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800', title: 'Jet Airplane', description: 'Flying to land' },
        { url: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800', title: 'Sunset Flight', description: 'Evening travel' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'First Airlines', description: '1914 - First scheduled airline' },
        { url: 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=1200', title: 'Pan Am Era', description: '1927 - International aviation begins' },
        { url: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?w=1200', title: 'Jet Age', description: '1958 - Boeing 707 era' },
        { url: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=1200', title: 'Jumbos', description: '1970 - Boeing 747 debuts' },
        { url: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200', title: 'Deregulation', description: '1978 - Competition opens skies' },
        { url: 'https://images.pexels.com/photos/31485335/pexels-photo-31485335.jpeg', title: 'Low-Cost Era', description: '1990s - Budget airlines grow' },
        { url: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=1200', title: 'Modern Era', description: 'Present - 4 billion yearly passengers' }
    ];

    const timelineEvents = [
        { year: '1914', title: 'First Scheduled Airline', description: 'St. Petersburg-Tampa Airboat Line launched on January 1, 1914. Operated by Percival Fansler and pilot Tony Jannus. World\'s first scheduled airline.' },
        { year: '1919', title: 'First British Airline', description: 'Air Transport and Travel, Ltd. becomes one of the earliest airline organizations. Operated Airco D.H.4a aircraft designed by Geoffrey de Havilland.' },
        { year: '1920s', title: 'Walter T. Varney\'s Airlines', description: 'Walter T. Varney founds companies that eventually became United Airlines and Continental Airlines. Called "the father of U.S. commercial airlines."' },
        { year: '1924', title: 'Delta Air Lines Founded', description: 'C.E. Woolman founds Delta Air Lines. Started as a crop-dusting operation before becoming a major airline.' },
        { year: '1927', title: 'Pan Am Era', description: 'Pan American World Airways begins international aviation, connecting the Americas and later the world.' },
        { year: '1958', title: 'Jet Age Begins', description: 'Boeing 707 enters commercial service, revolutionizing air travel with speed and comfort.' },
        { year: '1970', title: 'Jumbo Jet Era', description: 'Boeing 747 debuts, making international air travel accessible to millions.' },
        { year: '1971', title: 'Southwest Airlines', description: 'Herb Kelleher launches Southwest Airlines, pioneering the low-cost carrier model.' },
        { year: '1978', title: 'Airline Deregulation', description: 'U.S. deregulation opens competition, leading to lower fares and more routes.' },
        { year: 'Present', title: 'Global Aviation', description: 'Over 4 billion passengers fly annually. Airlines operate 25,000+ aircraft worldwide.' }
    ];

    return (
        <PageContainer>
            <SEO title="Airlines" description="Explore airline history" keywords="airlines, aviation, flights, Boeing, Airbus" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Airlines</Title>
                <Subtitle>From barnstormers to jumbo jets, commercial aviation connects the world with over 4 billion passengers annually.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="✈️ First Scheduled Airline" year="1914" description="St. Petersburg-Tampa Airboat Line launched January 1, 1914. World's first scheduled airline service." inventor="Percival Fansler & Tony Jannus" />
                <TechnologyCard title="🇺🇸 Father of U.S. Airlines" year="1920s" description="Walter T. Varney founded companies that became United Airlines and Continental Airlines. Started as airmail contractor after WWI." inventor="Walter T. Varney" />
                <TechnologyCard title="🇬🇧 First British Airline" year="1919" description="Air Transport and Travel, Ltd. Operated Airco D.H.4a aircraft designed by Geoffrey de Havilland." inventor="Air Transport & Travel Ltd." />
                <TechnologyCard title="🌾 Delta Air Lines" year="1924" description="Founded by C.E. Woolman. Started as a crop-dusting operation before becoming a major airline." inventor="C.E. Woolman" />
                <TechnologyCard title="🌎 Pan Am" year="1927" description="Pan American World Airways pioneered international aviation, connecting Americas and later the world." inventor="Juan Trippe" />
                <TechnologyCard title="✈️ Boeing 707" year="1958" description="First successful commercial jet airliner. Revolutionized air travel with speed and comfort." inventor="Boeing" />
                <TechnologyCard title="🐘 Boeing 747" year="1970" description="Iconic jumbo jet that democratized international air travel. 'Queen of the Skies.'" inventor="Boeing" />
                <TechnologyCard title="💰 Low-Cost Airlines" year="1971" description="Southwest Airlines pioneered the low-cost carrier model. Changed how millions travel." inventor="Herb Kelleher" />
                <TechnologyCard title="📜 Deregulation" year="1978" description="U.S. airline deregulation opened competition, leading to lower fares and more routes." inventor="U.S. Congress" />
                <TechnologyCard title="🌐 Global Alliances" year="1990s" description="Star Alliance, oneworld, and SkyTeam connect airlines worldwide for seamless travel." inventor="Major carriers" />
                <TechnologyCard title="📱 Digital Airlines" year="2000s" description="Online booking, mobile apps, and self-service kiosks transform passenger experience." inventor="Various airlines" />
                <TechnologyCard title="🌱 Sustainable Aviation" year="2020s" description="Airlines adopt sustainable fuels, carbon offsets, and electric aircraft development." inventor="Industry-wide" />
            </Grid>
            <YouTubeEmbed videoId="VAd3z06N_mE" title="Airlines" />
            <Timeline events={timelineEvents} title="Airline Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Airlines" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Airlines" images={carouselImages} />
        </PageContainer>
    );
};

export default Airlines;
