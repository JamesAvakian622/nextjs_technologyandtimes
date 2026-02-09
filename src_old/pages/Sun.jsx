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

const Sun = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Sun',
        description: 'Explore our star - the source of all life on Earth',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Sun' }, { '@type': 'Thing', name: 'Star' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=800', title: 'Sun', description: 'Solar surface' },
        { url: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800', title: 'Sunrise', description: 'Sun rising' },
        { url: 'https://images.unsplash.com/photo-1495365200479-c4ed1d35e1aa?w=800', title: 'Sunset', description: 'Golden hour' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Rays', description: 'Sun rays' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Light', description: 'Sunlight' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800', title: 'Solar', description: 'Solar energy' },
        { url: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=800', title: 'Sky', description: 'Sunny day' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800', title: 'Eclipse', description: 'Solar eclipse' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200', title: 'Formation', description: '4.6 Billion Years Ago - Sun ignites' },
        { url: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200', title: 'Ancient Worship', description: 'Humans worship the Sun' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1200', title: 'Science', description: '1610 - Galileo observes sunspots' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200', title: 'Nuclear Fusion', description: '1920s - Source of energy understood' },
        { url: 'https://images.unsplash.com/photo-1495365200479-c4ed1d35e1aa?w=1200', title: 'Modern Study', description: 'Present - Parker Solar Probe' }
    ];

    const timelineEvents = [
        { year: '4.6 BYA', title: 'Birth', description: 'Sun forms from gas cloud.' },
        { year: '3000 BCE', title: 'Worship', description: 'Ra, Helios, Sol worship.' },
        { year: '1610', title: 'Sunspots', description: 'Galileo observes spots.' },
        { year: '1920s', title: 'Fusion', description: 'Nuclear fusion understood.' },
        { year: '2018', title: 'Parker Probe', description: 'Closest approach to Sun.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Sun" description="Explore our star" keywords="Sun, star, solar, fusion, energy" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Sun</Title>
                <Subtitle>Our 4.6 billion-year-old star provides the energy for all life on Earth and dominates our solar system.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Size" year="109x Earth" description="1.4 million km diameter." inventor="Nature" />
                <TechnologyCard title="Temperature" year="5,500°C" description="Surface temperature." inventor="Nature" />
                <TechnologyCard title="Age" year="4.6 BYA" description="5 billion years remaining." inventor="Nature" />
                <TechnologyCard title="Fusion" year="Power Source" description="600 million tons H/sec." inventor="Nature" />
                <TechnologyCard title="Distance" year="150 Million km" description="8 minutes light travel." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="2HoTK_Gqi2Q" title="The Sun Documentary" />
            <Timeline events={timelineEvents} title="Solar History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Sun" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Sun" images={carouselImages} />
        </PageContainer>
    );
};

export default Sun;
