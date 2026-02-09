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

const Earth = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Earth',
        description: 'Explore planet Earth - our home in the cosmos',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Earth' }, { '@type': 'Thing', name: 'Planet' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1451186859696-371d9477be93?w=800', title: 'Earth', description: 'Blue marble' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Space View', description: 'Earth from space' },
        { url: 'https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=800', title: 'Globe', description: 'Planet Earth' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Mountains', description: 'Mountain landscape' },
        { url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800', title: 'Ocean', description: 'Ocean view' },
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', title: 'Forest', description: 'Natural forest' },
        { url: 'https://images.unsplash.com/photo-1440339960522-ac8e4c6a0a72?w=800', title: 'Desert', description: 'Desert landscape' },
        { url: 'https://images.unsplash.com/photo-1494564605686-2e931f77a8e2?w=800', title: 'Ice', description: 'Polar regions' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', title: 'Night', description: 'City lights' },
        { url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800', title: 'Valleys', description: 'Green landscape' },
        { url: 'https://images.unsplash.com/photo-1504567961542-e24d9439a724?w=800', title: 'Volcano', description: 'Volcanic activity' },
        { url: 'https://images.unsplash.com/photo-1489423095063-f9009c5fee58?w=800', title: 'River', description: 'Flowing water' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'Formation', description: '4.5 Billion Years Ago - Earth forms' },
        { url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200', title: 'Oceans Form', description: '4 Billion Years Ago - Water appears' },
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', title: 'Life Begins', description: '3.5 Billion Years Ago - First organisms' },
        { url: 'https://images.unsplash.com/photo-1504567961542-e24d9439a724?w=1200', title: 'Plate Tectonics', description: 'Continents drift and collide' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', title: 'Mountains Rise', description: 'Himalayas, Andes, Alps form' },
        { url: 'https://images.unsplash.com/photo-1494564605686-2e931f77a8e2?w=1200', title: 'Ice Ages', description: 'Glaciers advance and retreat' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200', title: 'Human Era', description: 'Civilization transforms planet' },
        { url: 'https://images.unsplash.com/photo-1451186859696-371d9477be93?w=1200', title: 'Present', description: 'Today - 8 billion humans' }
    ];

    const timelineEvents = [
        { year: '4.5 BYA', title: 'Earth Forms', description: 'Planet coalesces from dust.' },
        { year: '4 BYA', title: 'Oceans', description: 'Water covers surface.' },
        { year: '3.5 BYA', title: 'Life', description: 'First organisms appear.' },
        { year: '200 MYA', title: 'Pangaea', description: 'Supercontinent exists.' },
        { year: 'Present', title: 'Now', description: '8 billion humans.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Earth" description="Explore planet Earth" keywords="Earth, planet, geology, atmosphere, life" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Earth</Title>
                <Subtitle>Our pale blue dot - 4.5 billion years old, home to 8 billion humans and millions of species.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Age" year="4.5 BYA" description="Formed from solar nebula." inventor="Nature" />
                <TechnologyCard title="Size" year="12,742 km" description="Diameter at equator." inventor="Nature" />
                <TechnologyCard title="Atmosphere" year="Life Support" description="78% nitrogen, 21% oxygen." inventor="Nature" />
                <TechnologyCard title="Water" year="71%" description="Oceans cover surface." inventor="Nature" />
                <TechnologyCard title="Core" year="5,100°C" description="Iron-nickel core." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="WgjBaXpuSE4" title="Earth" />
            <Timeline events={timelineEvents} title="Earth History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Earth" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Earth" images={carouselImages} />
        </PageContainer>
    );
};

export default Earth;
