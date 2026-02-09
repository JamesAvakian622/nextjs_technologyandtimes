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

const Scooters = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Scooters',
        description: 'Explore the history of scooters',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Scooter' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800', title: 'Vespa', description: 'Classic scooter' },
        { url: 'https://images.pexels.com/photos/1379374/pexels-photo-1379374.jpeg', title: 'Electric', description: 'E-scooter' },
        { url: 'https://images.pexels.com/photos/4413302/pexels-photo-4413302.jpeg', title: 'Kick', description: 'Kick scooter' },
        { url: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800', title: 'Modern', description: 'Modern scooter' },
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800', title: 'Urban', description: 'City mobility' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=800', title: 'Sharing', description: 'Scooter sharing' },
        { url: 'https://images.unsplash.com/photo-1449965408869-euj25f0e6c89?w=800', title: 'Commute', description: 'Daily commute' },
        { url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800', title: 'City', description: 'Urban transport' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200', title: 'Kick Scooter', description: '1910s - First kick scooters' },
        { url: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?w=1200', title: 'Vespa', description: '1946 - Iconic Italian scooter' },
        { url: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=1200', title: 'Honda', description: '1958 - Super Cub success' },
        { url: 'https://images.unsplash.com/photo-1599319885875-1d9c50a4a7d9?w=1200', title: 'Electric', description: '2010s - E-scooter boom' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=1200', title: 'Sharing', description: 'Present - Shared mobility' }
    ];

    const timelineEvents = [
        { year: '1910s', title: 'Kick Scooter', description: 'Child\'s toy invented.' },
        { year: '1946', title: 'Vespa', description: 'Iconic Italian design.' },
        { year: '1958', title: 'Super Cub', description: 'Honda legend.' },
        { year: '2017', title: 'E-Scooters', description: 'Bird, Lime launch.' },
        { year: 'Present', title: 'Micromobility', description: 'Urban solution.' }
    ];

    return (
        <PageContainer>
            <SEO title="Scooters" description="Explore scooter history" keywords="scooters, Vespa, e-scooter, micromobility" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Scooters</Title>
                <Subtitle>From Vespa to e-scooters, these compact vehicles offer urban mobility solutions worldwide.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Vespa" year="1946" description="Iconic Italian scooter." inventor="Piaggio" />
                <TechnologyCard title="Lambretta" year="1947" description="Vespa rival." inventor="Innocenti" />
                <TechnologyCard title="Super Cub" year="1958" description="Best-selling vehicle ever." inventor="Honda" />
                <TechnologyCard title="E-Scooter" year="2017" description="Electric kick scooters." inventor="Bird, Lime" />
                <TechnologyCard title="Sharing" year="2018" description="Dockless scooter sharing." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="3xv_R1e8X9E" title="History of Scooters" />
            <Timeline events={timelineEvents} title="Scooter Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Scooters" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Scooters" images={carouselImages} />
        </PageContainer>
    );
};

export default Scooters;
