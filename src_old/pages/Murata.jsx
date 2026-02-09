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

const Murata = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Components', description: 'Electronic parts' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800', title: 'Capacitors', description: 'MLCC capacitors' },
        { url: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=800', title: 'IoT', description: 'Connected devices' },
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Smartphone', description: 'Mobile components' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', title: 'Sensors', description: 'Electronic sensors' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Manufacturing', description: 'Production facility' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Founded 1944', description: 'Kyoto ceramics company' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200', title: 'MLCC Leader', description: 'World\'s #1 capacitor producer' },
        { url: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1200', title: 'IoT Modules', description: 'Wireless connectivity solutions' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200', title: 'Sensors', description: 'MEMS and sensor technology' }
    ];

    const timelineEvents = [
        { year: '1944', title: 'Founded', description: 'Akira Murata establishes company in Kyoto.' },
        { year: '1950s', title: 'Ceramic Capacitors', description: 'Begins capacitor production.' },
        { year: '1970s', title: 'MLCC Innovation', description: 'Multilayer ceramic capacitors.' },
        { year: '1990s', title: 'Global Expansion', description: 'Worldwide manufacturing.' },
        { year: '2010s', title: 'IoT Leader', description: 'Wireless modules and sensors.' },
        { year: 'Present', title: '#1 Position', description: 'Japan\'s largest component maker.' }
    ];

    return (
        <PageContainer>
            <SEO title="Murata Manufacturing" description="Murata - World's largest electronic component manufacturer" keywords="Murata, capacitors, MLCC, Japanese electronics, sensors" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Murata Manufacturing</Title>
                <Subtitle>The world's largest ceramic capacitor maker, powering smartphones, EVs, and IoT devices.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="MLCC Capacitors" year="1970s" description="Multilayer ceramic capacitors in every device." inventor="Murata" />
                <TechnologyCard title="RF Modules" year="1990s" description="Wireless connectivity solutions." inventor="Murata" />
                <TechnologyCard title="MEMS Sensors" year="2000s" description="Micro-electromechanical systems." inventor="Murata" />
                <TechnologyCard title="Li-ion Batteries" year="2017" description="Acquired Sony battery division." inventor="Murata" />
                <TechnologyCard title="5G Components" year="2020s" description="Next-gen wireless infrastructure." inventor="Murata" />
            </Grid>
            <YouTubeEmbed videoId="8qnWThYX_Pc" title="Murata Manufacturing Technology" />
            <Timeline events={timelineEvents} title="Murata Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Murata" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Murata" images={carouselImages} />
        </PageContainer>
    );
};

export default Murata;
