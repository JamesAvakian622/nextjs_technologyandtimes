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

const Asia = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Asia',
        description: 'Explore Asia - largest continent and home to ancient civilizations',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'Asia' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'Great Wall', description: 'China landmark' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', title: 'Tokyo', description: 'Japan city' },
        { url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', title: 'Taj Mahal', description: 'Indian landmark' },
        { url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800', title: 'Thailand', description: 'Buddhist temple' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Himalayas', description: 'Mountain range' },
        { url: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800', title: 'Hong Kong', description: 'City skyline' },
        { url: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800', title: 'Japan', description: 'Cherry blossoms' },
        { url: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=800', title: 'Singapore', description: 'Modern city' },
        { url: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800', title: 'Bali', description: 'Indonesian paradise' },
        { url: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800', title: 'Dubai', description: 'UAE skyline' },
        { url: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800', title: 'South Korea', description: 'Seoul city' },
        { url: 'https://images.unsplash.com/photo-1508804052814-cd85218f7b69?w=800', title: 'Vietnam', description: 'Ha Long Bay' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200', title: 'Ancient Civilizations', description: '3500 BCE - Mesopotamia emerges' },
        { url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200', title: 'Indus Valley', description: '2500 BCE - Advanced urban planning' },
        { url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200', title: 'Religions Born', description: 'Hinduism, Buddhism, Islam originate' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200', title: 'Silk Road', description: 'Trade connects East and West' },
        { url: 'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1200', title: 'Mongol Empire', description: '1200s - Largest land empire' },
        { url: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=1200', title: 'Colonial Period', description: 'European influence spreads' },
        { url: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=1200', title: 'Asian Tigers', description: '1980s - Economic boom begins' },
        { url: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=1200', title: 'Modern Asia', description: 'Present - 60% of world population' }
    ];

    const timelineEvents = [
        { year: '3500 BCE', title: 'Mesopotamia', description: 'Cradle of civilization.' },
        { year: '2500 BCE', title: 'Indus Valley', description: 'Advanced urban planning.' },
        { year: '221 BCE', title: 'Qin Dynasty', description: 'China unified, Great Wall.' },
        { year: '1200s', title: 'Mongol Empire', description: 'Largest land empire.' },
        { year: 'Present', title: 'Economic Power', description: '4.7 billion people.' }
    ];

    return (
        <PageContainer>
            <SEO title="Asia" description="Explore Asia - largest continent" keywords="Asia, China, India, Japan, Mount Everest" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Asia</Title>
                <Subtitle>The largest and most populous continent, home to ancient civilizations and the world's highest mountains.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Mount Everest" year="Highest Point" description="8,849m, Nepal-Tibet border." inventor="Nature" />
                <TechnologyCard title="Population" year="4.7 Billion" description="60% of world's population." inventor="Nature" />
                <TechnologyCard title="Civilizations" year="Ancient" description="Birthplace of major religions." inventor="Nature" />
                <TechnologyCard title="Economy" year="Manufacturing Hub" description="Most electronics, textiles made here." inventor="Nature" />
                <TechnologyCard title="Geography" year="Diverse" description="Tundra to deserts to rainforests." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="FPaPD-atXe4" title="Asia" />
            <Timeline events={timelineEvents} title="Asian History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Asia" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Asia" images={carouselImages} />
        </PageContainer>
    );
};

export default Asia;
