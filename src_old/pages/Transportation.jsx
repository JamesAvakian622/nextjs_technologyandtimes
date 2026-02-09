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

const Transportation = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Transportation',
        description: 'Explore the evolution of human transportation',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Transportation' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1449965408869-euj25f0e6c89?w=800', title: 'Cars', description: 'Automobiles' },
        { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800', title: 'Train', description: 'Rail transport' },
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Plane', description: 'Aviation' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Ship', description: 'Maritime' },
        { url: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800', title: 'Motorcycle', description: 'Two wheels' },
        { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800', title: 'Bicycle', description: 'Human-powered' },
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800', title: 'Bus', description: 'Public transit' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=800', title: 'Electric', description: 'EV future' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1200', title: 'Walking', description: 'First transport - human power' },
        { url: 'https://images.unsplash.com/photo-1449965408869-euj25f0e6c89?w=1200', title: 'Automobile', description: '1886 - Motorized era begins' },
        { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200', title: 'Railways', description: '1800s - Rail revolution' },
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'Aviation', description: '1903 - Flight achieved' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=1200', title: 'Electric', description: 'Present - EV revolution' }
    ];

    const timelineEvents = [
        { year: '3500 BCE', title: 'Wheel', description: 'Invented in Mesopotamia.' },
        { year: '1825', title: 'Railway', description: 'First public railway.' },
        { year: '1886', title: 'Automobile', description: 'Benz Patent-Motorwagen.' },
        { year: '1903', title: 'Flight', description: 'Wright Brothers.' },
        { year: 'Present', title: 'Electric', description: 'EV and autonomous.' }
    ];

    return (
        <PageContainer>
            <SEO title="Transportation" description="Explore transportation history" keywords="transportation, cars, planes, trains, ships" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Transportation</Title>
                <Subtitle>From the wheel to electric vehicles, transportation technology has shrunk the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Wheel" year="3500 BCE" description="Foundation of transport." inventor="Mesopotamia" />
                <TechnologyCard title="Railways" year="1825" description="Industrial transport." inventor="Stephenson" />
                <TechnologyCard title="Automobile" year="1886" description="Personal mobility." inventor="Karl Benz" />
                <TechnologyCard title="Aviation" year="1903" description="Air travel." inventor="Wright Brothers" />
                <TechnologyCard title="Electric Vehicles" year="2010s" description="Sustainable transport." inventor="Tesla" />
            </Grid>
            <YouTubeEmbed videoId="Z5RbgpUNHnY" title="The History of Transportation" />
            <Timeline events={timelineEvents} title="Transportation Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Transportation" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Transportation" images={carouselImages} />
        </PageContainer>
    );
};

export default Transportation;
