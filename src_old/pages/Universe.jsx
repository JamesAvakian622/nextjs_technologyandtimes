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

const Universe = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Universe',
        description: 'Explore the cosmos - galaxies, stars, and the mysteries of space',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Universe' }, { '@type': 'Thing', name: 'Galaxies' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800', title: 'Galaxy', description: 'Spiral galaxy' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800', title: 'Stars', description: 'Star field' },
        { url: 'https://images.unsplash.com/photo-1506272517965-ec6133efee7a?w=800', title: 'Nebula', description: 'Cosmic clouds' },
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800', title: 'Milky Way', description: 'Our galaxy' },
        { url: 'https://images.unsplash.com/photo-1451186859696-371d9477be93?w=800', title: 'Night Sky', description: 'Stargazing' },
        { url: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=800', title: 'Space', description: 'Deep space' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Aurora', description: 'Northern lights' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800', title: 'Moon', description: 'Lunar surface' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200', title: 'Big Bang', description: '13.8 Billion Years Ago - Universe begins' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1200', title: 'Stars Form', description: '13.6 Billion Years Ago - First stars' },
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=1200', title: 'Galaxies', description: 'Billions of galaxies form' },
        { url: 'https://images.unsplash.com/photo-1506272517965-ec6133efee7a?w=1200', title: 'Solar System', description: '4.6 Billion Years Ago - Our system forms' },
        { url: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1200', title: 'Exploration', description: 'Present - Humans explore cosmos' }
    ];

    const timelineEvents = [
        { year: '13.8 BYA', title: 'Big Bang', description: 'Universe begins.' },
        { year: '13.6 BYA', title: 'First Stars', description: 'Light fills the cosmos.' },
        { year: '4.6 BYA', title: 'Solar System', description: 'Our Sun forms.' },
        { year: '1609', title: 'Telescope', description: 'Galileo views cosmos.' },
        { year: 'Present', title: 'Exploration', description: 'Webb Telescope images.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Universe" description="Explore the cosmos" keywords="universe, galaxies, stars, Big Bang, cosmos" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Universe</Title>
                <Subtitle>The cosmos spans 93 billion light-years with over 2 trillion galaxies and countless mysteries yet to discover.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Big Bang" year="13.8 BYA" description="Origin of the universe." inventor="Cosmology" />
                <TechnologyCard title="Galaxies" year="2+ Trillion" description="Billions of stars each." inventor="Nature" />
                <TechnologyCard title="Milky Way" year="Our Home" description="200-400 billion stars." inventor="Nature" />
                <TechnologyCard title="Dark Matter" year="27%" description="Invisible mass of universe." inventor="Theory" />
                <TechnologyCard title="Dark Energy" year="68%" description="Expanding the universe." inventor="Theory" />
            </Grid>
            <YouTubeEmbed videoId="b_TkFhj9mgk" title="The Universe - Space Documentary" />
            <Timeline events={timelineEvents} title="Universe Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Universe" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Universe" images={carouselImages} />
        </PageContainer>
    );
};

export default Universe;
