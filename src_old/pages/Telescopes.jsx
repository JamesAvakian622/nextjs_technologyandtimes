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

const Telescopes = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Telescopes',
        description: 'Explore telescopes - our eyes to the universe',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Telescope' }, { '@type': 'Thing', name: 'Astronomy' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800', title: 'Telescope', description: 'Observatory telescope' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800', title: 'Galaxy', description: 'Telescope image' },
        { url: 'https://images.unsplash.com/photo-1451186859696-371d9477be93?w=800', title: 'Night Sky', description: 'Stargazing' },
        { url: 'https://images.unsplash.com/photo-1506272517965-ec6133efee7a?w=800', title: 'Nebula', description: 'Deep space' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800', title: 'Stars', description: 'Star clusters' },
        { url: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=800', title: 'Space', description: 'Cosmic view' },
        { url: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=800', title: 'Observatory', description: 'Research facility' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800', title: 'Moon', description: 'Lunar observation' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=1200', title: 'Invention', description: '1608 - First telescope invented' },
        { url: 'https://images.unsplash.com/photo-1451186859696-371d9477be93?w=1200', title: 'Galileo', description: '1609 - Galileo observes moons' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200', title: 'Hubble', description: '1990 - Hubble Space Telescope' },
        { url: 'https://images.unsplash.com/photo-1506272517965-ec6133efee7a?w=1200', title: 'James Webb', description: '2021 - Webb Telescope launches' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1200', title: 'Discovery', description: 'Present - Seeing distant galaxies' }
    ];

    const timelineEvents = [
        { year: '1608', title: 'Invention', description: 'Hans Lippershey patents.' },
        { year: '1609', title: 'Galileo', description: 'Views Jupiter\'s moons.' },
        { year: '1668', title: 'Reflecting', description: 'Newton designs reflector.' },
        { year: '1990', title: 'Hubble', description: 'Space telescope launches.' },
        { year: '2021', title: 'James Webb', description: 'Most powerful telescope.' }
    ];

    return (
        <PageContainer>
            <SEO title="Telescopes" description="Explore telescopes" keywords="telescopes, Hubble, James Webb, astronomy" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Telescopes</Title>
                <Subtitle>From Galileo's simple lens to the James Webb Space Telescope, our view of the cosmos continues to expand.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Refracting" year="1608" description="Uses lenses to focus light." inventor="Lippershey" />
                <TechnologyCard title="Reflecting" year="1668" description="Uses mirrors to collect light." inventor="Isaac Newton" />
                <TechnologyCard title="Hubble" year="1990" description="30+ years orbiting Earth." inventor="NASA/ESA" />
                <TechnologyCard title="James Webb" year="2021" description="Sees 13.5 billion years back." inventor="NASA/ESA/CSA" />
                <TechnologyCard title="Radio" year="1931" description="Detects radio waves from space." inventor="Karl Jansky" />
            </Grid>
            <YouTubeEmbed videoId="603Uq8HKIQ0" title="Telescopes" />
            <Timeline events={timelineEvents} title="Telescope History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Telescopes" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Telescopes" images={carouselImages} />
        </PageContainer>
    );
};

export default Telescopes;
