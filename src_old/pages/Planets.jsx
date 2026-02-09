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

const Planets = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Planets',
        description: 'Explore the planets of our solar system',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Planets' }, { '@type': 'Thing', name: 'Solar System' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800', title: 'Mars', description: 'Red planet' },
        { url: 'https://images.unsplash.com/photo-1639921884918-8d28ab2e39a4?w=800', title: 'Jupiter', description: 'Gas giant' },
        { url: 'https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=800', title: 'Saturn', description: 'Ringed planet' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Earth', description: 'Our home' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800', title: 'Moon', description: 'Earth\'s satellite' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800', title: 'Space', description: 'Solar system' },
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800', title: 'Milky Way', description: 'Our galaxy' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800', title: 'Stars', description: 'Celestial bodies' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', title: 'Earth Night', description: 'City lights' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Mercury', description: 'Closest to sun' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800', title: 'Neptune', description: 'Ice giant' },
        { url: 'https://images.unsplash.com/photo-1498931299351-aff008f15c8c?w=800', title: 'Galaxy', description: 'Deep space' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'Formation', description: '4.6 Billion Years Ago - Solar system forms' },
        { url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200', title: 'Inner Planets', description: 'Mercury, Venus, Earth, Mars' },
        { url: 'https://images.unsplash.com/photo-1639921884918-8d28ab2e39a4?w=1200', title: 'Jupiter', description: 'Largest planet, Great Red Spot' },
        { url: 'https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=1200', title: 'Saturn', description: 'Spectacular ring system' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1200', title: 'Ice Giants', description: 'Uranus and Neptune' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200', title: 'Moon Exploration', description: '1969 - Apollo 11 lands' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200', title: 'Space Probes', description: 'Voyager explores outer system' },
        { url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=1200', title: 'Future', description: 'Mars colonization planned' }
    ];

    const timelineEvents = [
        { year: '4.6 BYA', title: 'Formation', description: 'Planets form from disk.' },
        { year: '1962', title: 'Venus Flyby', description: 'Mariner 2 first success.' },
        { year: '1969', title: 'Moon Landing', description: 'Apollo 11 reaches Moon.' },
        { year: '2012', title: 'Mars Rover', description: 'Curiosity lands on Mars.' },
        { year: 'Present', title: 'Exploration', description: 'James Webb studies exoplanets.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Planets" description="Explore the planets" keywords="planets, Mars, Jupiter, Saturn, solar system" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Planets</Title>
                <Subtitle>Eight planets orbit our Sun, from tiny Mercury to giant Jupiter, each with unique characteristics.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Mercury" year="Nearest Sun" description="Smallest planet, extreme temps." inventor="Nature" />
                <TechnologyCard title="Venus" year="Hottest" description="Thick atmosphere, 465°C surface." inventor="Nature" />
                <TechnologyCard title="Mars" year="Red Planet" description="Target for human exploration." inventor="Nature" />
                <TechnologyCard title="Jupiter" year="Largest" description="318x Earth's mass, Great Red Spot." inventor="Nature" />
                <TechnologyCard title="Saturn" year="Ringed" description="Spectacular ring system." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="libKVRa01L8" title="Planets Documentary" />
            <Timeline events={timelineEvents} title="Planetary Exploration" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Planets" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Planets" images={carouselImages} />
        </PageContainer>
    );
};

export default Planets;
