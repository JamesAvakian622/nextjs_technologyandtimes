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

const NorthernHemisphere = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Northern Hemisphere',
        description: 'Explore the northern half of Earth',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Northern Hemisphere' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800', title: 'New York', description: 'North America' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', title: 'Paris', description: 'Europe' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', title: 'Tokyo', description: 'Asia' },
        { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800', title: 'London', description: 'UK' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Aurora', description: 'Northern lights' },
        { url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800', title: 'Winter', description: 'Cold seasons' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'China', description: 'Great Wall' },
        { url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800', title: 'Canada', description: 'Mountains' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200', title: 'Major Cities', description: 'Most major cities in Northern Hemisphere' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200', title: 'Europe', description: 'Western civilization center' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200', title: 'Asia', description: 'Most populous region' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200', title: 'Arctic', description: 'Polar region and aurora' },
        { url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200', title: 'Nature', description: '90% of world population' }
    ];

    const timelineEvents = [
        { year: 'Ancient', title: 'Civilizations', description: 'Most ancient cultures here.' },
        { year: '1500s', title: 'Exploration', description: 'Age of Discovery.' },
        { year: '1800s', title: 'Industry', description: 'Industrial Revolution.' },
        { year: '1900s', title: 'World Wars', description: 'Major conflicts.' },
        { year: 'Present', title: 'Development', description: '90% of world population.' }
    ];

    return (
        <PageContainer>
            <SEO title="Northern Hemisphere" description="Explore the northern half of Earth" keywords="Northern Hemisphere, Europe, Asia, North America, Arctic" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Northern Hemisphere</Title>
                <Subtitle>Home to 90% of the world's population, most major cities, and the Arctic Circle.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Population" year="90%" description="7.2 billion of 8 billion people." inventor="Nature" />
                <TechnologyCard title="Land Mass" year="68%" description="Most continental land." inventor="Nature" />
                <TechnologyCard title="Seasons" year="Opposite" description="Summer June-Sept, Winter Dec-Mar." inventor="Nature" />
                <TechnologyCard title="Arctic" year="Polar" description="Ice cap shrinking due to warming." inventor="Nature" />
                <TechnologyCard title="Aurora Borealis" year="Natural" description="Northern lights phenomenon." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="l6N9DjnrSNs" title="Northern Hemisphere" />
            <Timeline events={timelineEvents} title="Northern Hemisphere" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Northern Hemisphere" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Northern Hemisphere" images={carouselImages} />
        </PageContainer>
    );
};

export default NorthernHemisphere;
