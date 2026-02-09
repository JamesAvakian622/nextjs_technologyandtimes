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

const Toshiba = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Toshiba',
        description: 'Explore Toshiba\'s technology legacy',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Organization', name: 'Toshiba' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800', title: 'Laptop', description: 'Toshiba laptop' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'TV', description: 'Television' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Chip', description: 'Semiconductors' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Tech', description: 'Technology' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Electronics', description: 'Consumer products' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', title: 'Nuclear', description: 'Power systems' },
        { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', title: 'Storage', description: 'Data storage' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', title: 'Memory', description: 'Flash memory' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Founded', description: '1939 - Shibaura Engineering' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1200', title: 'Electronics', description: '1960s - Consumer electronics' },
        { url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200', title: 'Laptop', description: '1985 - First mass-market laptop' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200', title: 'Flash', description: '1987 - Flash memory invention' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Present', description: 'Infrastructure focus' }
    ];

    const timelineEvents = [
        { year: '1939', title: 'Founded', description: 'Shibaura Engineering merger.' },
        { year: '1985', title: 'T1100', description: 'First mass-market laptop.' },
        { year: '1987', title: 'Flash Memory', description: 'NAND flash invented.' },
        { year: '1996', title: 'DVD', description: 'DVD format pioneer.' },
        { year: 'Present', title: 'Infrastructure', description: 'Energy and systems.' }
    ];

    return (
        <PageContainer>
            <SEO title="Toshiba" description="Explore Toshiba's technology legacy" keywords="Toshiba, laptop, flash memory, electronics" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Toshiba</Title>
                <Subtitle>Pioneer of the laptop computer and flash memory, Toshiba has shaped digital storage and computing.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="T1100 Laptop" year="1985" description="First mass-market laptop." inventor="Toshiba" />
                <TechnologyCard title="Flash Memory" year="1987" description="NAND flash revolution." inventor="Fujio Masuoka" />
                <TechnologyCard title="DVD Player" year="1996" description="DVD format pioneer." inventor="Toshiba" />
                <TechnologyCard title="HD DVD" year="2006" description="Lost to Blu-ray." inventor="Toshiba" />
                <TechnologyCard title="Energy Systems" year="Present" description="Nuclear, grid technology." inventor="Toshiba" />
            </Grid>
            <YouTubeEmbed videoId="2I9SZ9T6mOc" title="The History of Toshiba" />
            <Timeline events={timelineEvents} title="Toshiba Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Toshiba" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Toshiba" images={carouselImages} />
        </PageContainer>
    );
};

export default Toshiba;
