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

const SumitomoElectric = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800', title: 'Fiber Optic', description: 'Optical cables' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Automotive', description: 'Wire harnesses' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Electronics', description: 'Components' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', title: 'Power', description: 'Power cables' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800', title: 'Semiconductors', description: 'Chip materials' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Manufacturing', description: 'Production' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200', title: 'Founded 1897', description: 'Sumitomo copper wire works' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Wire Harnesses', description: 'Global automotive supplier' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200', title: 'Power Cables', description: 'Undersea and high-voltage cables' },
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200', title: 'Optical Fiber', description: 'World-leading fiber optics' }
    ];

    const timelineEvents = [
        { year: '1897', title: 'Founded', description: 'Sumitomo copper rolling works.' },
        { year: '1908', title: 'Electric Wires', description: 'Begins electric wire production.' },
        { year: '1974', title: 'Optical Fiber', description: 'Fiber optic cable development.' },
        { year: '1980s', title: 'Automotive Wiring', description: 'Major wire harness supplier.' },
        { year: '2000s', title: 'Compound Semiconductors', description: 'GaN and SiC power devices.' },
        { year: 'Present', title: 'Global Leader', description: 'Wiring, optics, materials pioneer.' }
    ];

    return (
        <PageContainer>
            <SEO title="Sumitomo Electric" description="Sumitomo Electric Industries - Japanese wiring, materials, and fiber optics leader" keywords="Sumitomo Electric, fiber optics, wire harness, Japanese electronics" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Sumitomo Electric Industries</Title>
                <Subtitle>From copper wires to fiber optics and semiconductors, powering global connectivity since 1897.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Optical Fiber" year="1974" description="World-leading fiber optic cable technology." inventor="Sumitomo Electric" />
                <TechnologyCard title="Wire Harnesses" year="1980s" description="Global automotive wiring supplier." inventor="Sumitomo Electric" />
                <TechnologyCard title="Power Cables" year="1900s" description="Undersea and high-voltage transmission." inventor="Sumitomo Electric" />
                <TechnologyCard title="Compound Semiconductors" year="2000s" description="GaN and SiC power devices." inventor="Sumitomo Electric" />
                <TechnologyCard title="Sintered Parts" year="1930s" description="Precision powder metallurgy components." inventor="Sumitomo Electric" />
            </Grid>
            <YouTubeEmbed videoId="WpW0F3bxHWw" title="Sumitomo Electric Industries" />
            <Timeline events={timelineEvents} title="Sumitomo Electric Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Sumitomo Electric" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Sumitomo Electric" images={carouselImages} />
        </PageContainer>
    );
};

export default SumitomoElectric;
