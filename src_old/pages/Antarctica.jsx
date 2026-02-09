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

const Antarctica = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Antarctica',
        description: 'Explore Antarctica - the frozen continent',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'Antarctica' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=800', title: 'Ice', description: 'Antarctic ice sheet' },
        { url: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800', title: 'Penguins', description: 'Emperor penguins' },
        { url: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800', title: 'Glacier', description: 'Ice formations' },
        { url: 'https://images.unsplash.com/photo-1520923179278-ae63bc5e0ea2?w=800', title: 'Research', description: 'Science station' },
        { url: 'https://images.unsplash.com/photo-1494564605686-2e931f77a8e2?w=800', title: 'Icebergs', description: 'Floating ice' },
        { url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800', title: 'Aurora', description: 'Southern lights' },
        { url: 'https://images.unsplash.com/photo-1503276334828-87a24c2c1293?w=800', title: 'Wildlife', description: 'Seals' },
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800', title: 'Landscape', description: 'Frozen wilderness' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=1200', title: 'Formation', description: '34 Million Years Ago - Ice sheet forms' },
        { url: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1200', title: 'Discovery', description: '1820 - First sighted by explorers' },
        { url: 'https://images.unsplash.com/photo-1520923179278-ae63bc5e0ea2?w=1200', title: 'South Pole', description: '1911 - Amundsen reaches pole' },
        { url: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200', title: 'Treaty', description: '1959 - Antarctic Treaty signed' },
        { url: 'https://images.unsplash.com/photo-1494564605686-2e931f77a8e2?w=1200', title: 'Research', description: 'Present - Science and climate study' }
    ];

    const timelineEvents = [
        { year: '34 MYA', title: 'Ice Forms', description: 'Continental ice sheet.' },
        { year: '1820', title: 'Discovery', description: 'First sighted by humans.' },
        { year: '1911', title: 'South Pole', description: 'Amundsen reaches pole.' },
        { year: '1959', title: 'Treaty', description: 'Antarctic Treaty signed.' },
        { year: 'Present', title: 'Research', description: 'Climate science hub.' }
    ];

    return (
        <PageContainer>
            <SEO title="Antarctica" description="Explore Antarctica - the frozen continent" keywords="Antarctica, ice, penguins, South Pole" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Antarctica</Title>
                <Subtitle>The coldest, driest, windiest continent - 98% covered in ice with no permanent human population.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ice Sheet" year="Natural" description="Contains 70% of Earth's fresh water." inventor="Nature" />
                <TechnologyCard title="Temperature" year="Coldest" description="-89.2°C record low." inventor="Nature" />
                <TechnologyCard title="Treaty" year="1959" description="Peaceful scientific research." inventor="12 Nations" />
                <TechnologyCard title="Wildlife" year="Natural" description="Penguins, seals, whales." inventor="Nature" />
                <TechnologyCard title="Research" year="1950s+" description="70+ research stations." inventor="Various Nations" />
            </Grid>
            <YouTubeEmbed videoId="8p9sdeRxQZo" title="Antarctica" />
            <Timeline events={timelineEvents} title="Antarctica History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Antarctica" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Antarctica" images={carouselImages} />
        </PageContainer>
    );
};

export default Antarctica;
