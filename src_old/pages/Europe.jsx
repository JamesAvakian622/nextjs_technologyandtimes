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

const Europe = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Europe',
        description: 'Explore Europe - rich culture, history and diverse nations',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'Europe' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', title: 'Paris', description: 'Eiffel Tower' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800', title: 'Rome', description: 'Colosseum' },
        { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800', title: 'London', description: 'Big Ben' },
        { url: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800', title: 'Germany', description: 'Castle' },
        { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', title: 'Italy', description: 'Tuscany' },
        { url: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800', title: 'Amsterdam', description: 'Canals' },
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=800', title: 'Greece', description: 'Santorini' },
        { url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800', title: 'Barcelona', description: 'Sagrada Familia' },
        { url: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=800', title: 'Switzerland', description: 'Alps mountains' },
        { url: 'https://images.unsplash.com/photo-1510761690533-5d5d26396706?w=800', title: 'Prague', description: 'Czech Republic' },
        { url: 'https://images.unsplash.com/photo-1509002820000-0e0ad4a9de81?w=800', title: 'Vienna', description: 'Austrian palace' },
        { url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800', title: 'Venice', description: 'Italian canals' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=1200', title: 'Ancient Greece', description: '500 BCE - Democracy, philosophy born' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=1200', title: 'Roman Empire', description: '27 BCE - Civilization expands' },
        { url: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200', title: 'Medieval Era', description: '500-1500 CE - Castles and kingdoms' },
        { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200', title: 'Renaissance', description: '1400s - Art and science flourish' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200', title: 'Age of Enlightenment', description: '1700s - Reason and revolution' },
        { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200', title: 'Industrial Revolution', description: '1800s - Modern world begins' },
        { url: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200', title: 'European Union', description: '1993 - Nations unite' },
        { url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200', title: 'Modern Europe', description: 'Present - 27 nations, 450 million' }
    ];

    const timelineEvents = [
        { year: '500 BCE', title: 'Ancient Greece', description: 'Democracy and philosophy.' },
        { year: '27 BCE', title: 'Roman Empire', description: 'Civilization expands.' },
        { year: '1400s', title: 'Renaissance', description: 'Art and science flourish.' },
        { year: '1957', title: 'EU Begins', description: 'Treaty of Rome signed.' },
        { year: 'Present', title: 'Modern EU', description: '27 nations, 450 million people.' }
    ];

    return (
        <PageContainer>
            <SEO title="Europe" description="Explore Europe - rich culture and history" keywords="Europe, Paris, London, Rome, EU" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Europe</Title>
                <Subtitle>Rich cultural heritage, diverse nations, and centuries of history from ancient Greece to the modern European Union.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="European Union" year="1993+" description="27 nations, 450 million people." inventor="Treaty of Maastricht" />
                <TechnologyCard title="Ancient Greece" year="500 BCE" description="Democracy, philosophy, Olympics." inventor="Nature" />
                <TechnologyCard title="Roman Empire" year="27 BCE+" description="Law, engineering, roads." inventor="Nature" />
                <TechnologyCard title="Renaissance" year="1400s" description="Art, science revolution." inventor="Italy" />
                <TechnologyCard title="Industrial Revolution" year="1760s" description="Modern manufacturing begins." inventor="Britain" />
            </Grid>
            <YouTubeEmbed videoId="S1p12zj_wjs" title="Europe" />
            <Timeline events={timelineEvents} title="European History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Europe" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Europe" images={carouselImages} />
        </PageContainer>
    );
};

export default Europe;
