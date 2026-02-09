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

const InternationalHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'International History',
        description: 'Explore world history and global events',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'World History' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800', title: 'Pyramids', description: 'Ancient Egypt' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800', title: 'Colosseum', description: 'Roman Empire' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'Great Wall', description: 'China' },
        { url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', title: 'Taj Mahal', description: 'India' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', title: 'Paris', description: 'France' },
        { url: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800', title: 'Machu Picchu', description: 'Inca Empire' },
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800', title: 'New York', description: 'USA' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', title: 'Tokyo', description: 'Japan' },
        { url: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=800', title: 'Athens', description: 'Greece' },
        { url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800', title: 'Thailand', description: 'Buddhism' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800', title: 'Safari', description: 'Africa' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800', title: 'Rio', description: 'Brazil' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200', title: 'Ancient World', description: '3000 BCE - First civilizations emerge' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=1200', title: 'Classical Era', description: '500 BCE - Greece and Rome flourish' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200', title: 'Asian Empires', description: 'China, India dominate East' },
        { url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200', title: 'Medieval World', description: '500-1500 CE - Feudal societies' },
        { url: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200', title: 'Age of Exploration', description: '1500s - Europeans colonize globe' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200', title: 'Modern Era', description: '1800s - Industrial Revolution' },
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200', title: 'World Wars', description: '1914-1945 - Global conflicts' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200', title: 'Contemporary', description: '1945+ - Global civilization' }
    ];

    const timelineEvents = [
        { year: '3000 BCE', title: 'Ancient', description: 'Egypt, Mesopotamia rise.' },
        { year: '500 BCE', title: 'Classical', description: 'Greek philosophy, democracy.' },
        { year: '27 BCE', title: 'Rome', description: 'Roman Empire dominates.' },
        { year: '1492', title: 'Exploration', description: 'Columbus reaches Americas.' },
        { year: '1789', title: 'Revolution', description: 'French Revolution.' },
        { year: '1914', title: 'World War I', description: 'First global conflict.' },
        { year: '1939', title: 'World War II', description: 'Largest war in history.' },
        { year: '1945', title: 'UN Founded', description: 'United Nations established.' },
        { year: '1947', title: 'Cold War', description: 'US-Soviet standoff begins.' },
        { year: '1991', title: 'USSR Falls', description: 'Cold War ends.' },
        { year: '2001', title: 'War on Terror', description: 'Global anti-terrorism.' }
    ];

    return (
        <PageContainer>
            <SEO title="International History" description="Explore world history" keywords="world history, ancient, civilizations, empires, global" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>International History</Title>
                <Subtitle>From ancient civilizations to the global age, explore the story of humanity across continents and centuries.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ancient Egypt" year="3000 BCE" description="Pyramids, pharaohs, hieroglyphics, Nile civilization." inventor="Egypt" />
                <TechnologyCard title="Roman Empire" year="27 BCE-476 CE" description="Law, roads, aqueducts, Mediterranean dominance." inventor="Rome" />
                <TechnologyCard title="Silk Road" year="130 BCE-1453" description="East-West trade, cultural exchange, spreading ideas." inventor="China/Rome" />
                <TechnologyCard title="Renaissance" year="1400s-1600s" description="Art, science, humanism revival in Europe." inventor="Italy" />
                <TechnologyCard title="Age of Exploration" year="1492-1600s" description="Columbus, Magellan, global colonization begins." inventor="Spain/Portugal" />
                <TechnologyCard title="Industrial Revolution" year="1760-1840" description="Steam power, factories, urbanization transforms world." inventor="Britain" />
                <TechnologyCard title="World War I" year="1914-1918" description="First global conflict, 17 million dead, empires fall." inventor="Central/Allied Powers" />
                <TechnologyCard title="Treaty of Versailles" year="1919" description="WWI peace treaty, League of Nations formed." inventor="Allied Powers" />
                <TechnologyCard title="World War II" year="1939-1945" description="Largest war ever, 70 million dead, Holocaust, atomic bomb." inventor="Axis/Allies" />
                <TechnologyCard title="United Nations" year="1945" description="51 nations form international peacekeeping body." inventor="Allied Nations" />
                <TechnologyCard title="NATO Founded" year="1949" description="North Atlantic Treaty Organization for collective defense." inventor="12 Nations" />
                <TechnologyCard title="Korean War" year="1950-1953" description="Cold War proxy war, divided peninsula remains." inventor="UN/China" />
                <TechnologyCard title="Vietnam War" year="1955-1975" description="Cold War conflict, US withdrawal, communist victory." inventor="US/Vietnam" />
                <TechnologyCard title="Camp David Accords" year="1978" description="First Israel-Arab peace treaty (Egypt)." inventor="Carter/Sadat/Begin" />
                <TechnologyCard title="Fall of Berlin Wall" year="1989" description="Iron Curtain falls, Cold War ending." inventor="Germany" />
                <TechnologyCard title="USSR Dissolution" year="1991" description="Soviet Union collapses, Cold War ends." inventor="15 Republics" />
                <TechnologyCard title="Gulf War" year="1991" description="Coalition liberates Kuwait from Iraq." inventor="UN Coalition" />
                <TechnologyCard title="European Union" year="1993" description="Economic and political union of European nations." inventor="12 Nations" />
                <TechnologyCard title="War on Terror" year="2001-Present" description="Global campaign after 9/11 attacks." inventor="US/Allies" />
                <TechnologyCard title="Abraham Accords" year="2020" description="Israel-UAE-Bahrain normalization agreements." inventor="Trump/Netanyahu" />
            </Grid>
            <YouTubeEmbed videoId="yqc9zX04DXs" title="International History" />
            <Timeline events={timelineEvents} title="World History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="International History" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="International History" images={carouselImages} />
        </PageContainer>
    );
};

export default InternationalHistory;
