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

const Weather = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Weather & Climate',
        description: 'Explore weather patterns and climate science',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Weather' }, { '@type': 'Thing', name: 'Climate' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800', title: 'Clouds', description: 'Cloud formations' },
        { url: 'https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?w=800', title: 'Rain', description: 'Rainstorm' },
        { url: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800', title: 'Lightning', description: 'Thunderstorm' },
        { url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800', title: 'Snow', description: 'Winter weather' },
        { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', title: 'Sunny', description: 'Clear skies' },
        { url: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800', title: 'Tornado', description: 'Severe weather' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Aurora', description: 'Northern lights' },
        { url: 'https://images.unsplash.com/photo-1504253163759-c23fccaebb55?w=800', title: 'Fog', description: 'Misty morning' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200', title: 'Understanding', description: 'Ancient observations of weather' },
        { url: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200', title: 'Instruments', description: '1600s - Thermometer, barometer' },
        { url: 'https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?w=1200', title: 'Forecasting', description: '1800s - Weather prediction begins' },
        { url: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=1200', title: 'Satellites', description: '1960s - Weather satellites' },
        { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200', title: 'Climate Science', description: 'Present - Understanding climate change' }
    ];

    const timelineEvents = [
        { year: '1643', title: 'Barometer', description: 'Torricelli invents.' },
        { year: '1714', title: 'Thermometer', description: 'Fahrenheit scale.' },
        { year: '1854', title: 'Forecasting', description: 'First weather service.' },
        { year: '1960', title: 'TIROS-1', description: 'First weather satellite.' },
        { year: 'Present', title: 'Climate', description: 'Global warming research.' }
    ];

    return (
        <PageContainer>
            <SEO title="Weather & Climate" description="Explore weather and climate" keywords="weather, climate, storms, forecasting, meteorology" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Weather & Climate</Title>
                <Subtitle>From daily forecasts to climate change, understanding weather is essential for our modern world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Atmosphere" year="Natural" description="5 layers, 78% nitrogen, 21% oxygen." inventor="Nature" />
                <TechnologyCard title="Hurricanes" year="Natural" description="Deadliest storms, cat 1-5." inventor="Nature" />
                <TechnologyCard title="Tornadoes" year="Natural" description="Wind vortex up to 300 mph." inventor="Nature" />
                <TechnologyCard title="Climate Zones" year="Natural" description="Tropical, temperate, polar." inventor="Nature" />
                <TechnologyCard title="Climate Change" year="Present" description="Global warming from CO2." inventor="Human Activity" />
            </Grid>
            <YouTubeEmbed videoId="biGVS8t04yI" title="Weather" />
            <Timeline events={timelineEvents} title="Weather History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Weather" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Weather" images={carouselImages} />
        </PageContainer>
    );
};

export default Weather;
