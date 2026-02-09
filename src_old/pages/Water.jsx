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

const Water = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Water & Steam',
        description: 'Explore water - the molecule of life',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Water' }, { '@type': 'Thing', name: 'Steam' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800', title: 'Ocean', description: 'Ocean water' },
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', title: 'Lake', description: 'Fresh water' },
        { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', title: 'Waterfall', description: 'Flowing water' },
        { url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800', title: 'Ice', description: 'Frozen water' },
        { url: 'https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?w=800', title: 'Rain', description: 'Water cycle' },
        { url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800', title: 'Dam', description: 'Water power' },
        { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', title: 'Waves', description: 'Sea waves' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Steam', description: 'Water vapor' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200', title: 'Origin', description: '4 Billion Years Ago - Oceans form' },
        { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200', title: 'Life', description: 'Water enables all life' },
        { url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200', title: 'Power', description: '1882 - Hydroelectric power' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200', title: 'Steam', description: 'Steam engine revolution' },
        { url: 'https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?w=1200', title: 'Conservation', description: 'Present - Water conservation critical' }
    ];

    const timelineEvents = [
        { year: '4 BYA', title: 'Oceans Form', description: 'Water appears on Earth.' },
        { year: '3.5 BYA', title: 'Life Begins', description: 'Water enables first life.' },
        { year: '1712', title: 'Steam Engine', description: 'Newcomen engine.' },
        { year: '1882', title: 'Hydroelectric', description: 'First water power plant.' },
        { year: 'Present', title: 'Conservation', description: 'Water scarcity challenges.' }
    ];

    return (
        <PageContainer>
            <SEO title="Water & Steam" description="Explore water and steam power" keywords="water, steam, H2O, hydroelectric, ocean" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Water & Steam</Title>
                <Subtitle>H₂O - the molecule of life, covering 71% of Earth and powering the industrial revolution through steam.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Water Cycle" year="Natural" description="Evaporation, condensation, precipitation." inventor="Nature" />
                <TechnologyCard title="Steam Engine" year="1712" description="Powered Industrial Revolution." inventor="Thomas Newcomen" />
                <TechnologyCard title="Hydroelectric" year="1882" description="16% of global electricity." inventor="H.J. Rogers" />
                <TechnologyCard title="Desalination" year="1960s" description="Converting seawater to fresh." inventor="Various" />
                <TechnologyCard title="Water Treatment" year="1800s" description="Clean drinking water." inventor="Cities" />
            </Grid>
            <YouTubeEmbed videoId="al-do-HGuIk" title="Water Documentary" />
            <Timeline events={timelineEvents} title="Water History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Water" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Water" images={carouselImages} />
        </PageContainer>
    );
};

export default Water;
