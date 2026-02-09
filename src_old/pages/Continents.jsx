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

const Continents = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Seven Continents',
        description: 'Explore the seven continents of Earth and their geological history',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Continent', name: 'Asia' },
            { '@type': 'Continent', name: 'Africa' },
            { '@type': 'Continent', name: 'Europe' },
            { '@type': 'Continent', name: 'North America' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'Asia', description: 'Great Wall of China' },
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800', title: 'Africa', description: 'African savanna' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', title: 'Europe', description: 'Paris, France' },
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800', title: 'North America', description: 'New York City' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800', title: 'South America', description: 'Rio de Janeiro' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Australia', description: 'Sydney Opera House' },
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=800', title: 'Antarctica', description: 'Ice continent' },
        { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800', title: 'World', description: 'Global landscape' },
        { url: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800', title: 'Taj Mahal', description: 'India landmark' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800', title: 'Rome', description: 'Colosseum' },
        { url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800', title: 'Grand Canyon', description: 'North America' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800', title: 'Safari', description: 'African wildlife' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200', title: 'Pangaea', description: '335 Million Years Ago - All land joined' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200', title: 'Continental Drift', description: '175 Million Years Ago - Continents split' },
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1200', title: 'Human Origins', description: '200,000 Years Ago - Humans emerge in Africa' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200', title: 'Civilizations Rise', description: 'Ancient empires form across continents' },
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200', title: 'Ice Age End', description: '10,000 Years Ago - Modern coastlines form' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200', title: 'Age of Exploration', description: 'Europeans discover Americas' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', title: 'Global Connections', description: 'Modern world linked by travel' },
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=1200', title: 'Present Day', description: 'Today - 7 continents, 8 billion people' }
    ];

    const timelineEvents = [
        { year: '335 MYA', title: 'Pangaea', description: 'Supercontinent forms.' },
        { year: '175 MYA', title: 'Breakup', description: 'Pangaea splits apart.' },
        { year: '66 MYA', title: 'Modern Form', description: 'Continents near current positions.' },
        { year: '10,000 YA', title: 'Ice Age Ends', description: 'Current coastlines form.' },
        { year: 'Present', title: 'Seven Continents', description: '8 billion people worldwide.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Seven Continents" description="Explore the seven continents of Earth" keywords="continents, Asia, Africa, Europe, North America, South America, Antarctica, Australia" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Seven Continents</Title>
                <Subtitle>Earth's seven massive landmasses, each with unique geography, climate, and biodiversity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Asia" year="Largest" description="44.58 million km², 4.7 billion people. Mount Everest." inventor="Nature" />
                <TechnologyCard title="Africa" year="2nd Largest" description="30.37 million km². Birthplace of humanity. Sahara, Nile." inventor="Nature" />
                <TechnologyCard title="North America" year="3rd Largest" description="24.71 million km². Canada, USA, Mexico." inventor="Nature" />
                <TechnologyCard title="South America" year="4th Largest" description="17.84 million km². Amazon, Andes." inventor="Nature" />
                <TechnologyCard title="Antarctica" year="5th Largest" description="14.2 million km². 98% ice. No permanent population." inventor="Nature" />
                <TechnologyCard title="Europe" year="6th Largest" description="10.18 million km². Rich cultural history." inventor="Nature" />
                <TechnologyCard title="Australia/Oceania" year="Smallest" description="8.56 million km². Unique wildlife." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="Q5GZ1dxYUIM" title="The Seven Continents" />
            <Timeline events={timelineEvents} title="Continental Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Continents" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Continents" images={carouselImages} />
        </PageContainer>
    );
};

export default Continents;
