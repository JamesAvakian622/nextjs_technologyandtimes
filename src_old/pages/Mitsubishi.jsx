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

const Mitsubishi = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Mitsubishi',
        description: 'Explore Mitsubishi\'s industrial legacy',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Organization', name: 'Mitsubishi' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800', title: 'Car', description: 'Mitsubishi vehicle' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'TV', description: 'Electronics' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Industry', description: 'Industrial equipment' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Tech', description: 'Technology' },
        { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Electronics', description: 'Consumer products' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'AC', description: 'Climate systems' },
        { url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800', title: 'Solar', description: 'Renewable energy' },
        { url: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800', title: 'Power', description: 'Power systems' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Founded', description: '1870 - Shipping company' },
        { url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200', title: 'Diversification', description: '1900s - Industrial expansion' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1200', title: 'Electronics', description: '1960s - Consumer electronics' },
        { url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200', title: 'Energy', description: '2000s - Renewable focus' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Present', description: 'Global conglomerate' }
    ];

    const timelineEvents = [
        { year: '1870', title: 'Founded', description: 'Shipping company.' },
        { year: '1917', title: 'First Car', description: 'Model A automobile.' },
        { year: '1964', title: 'Color TV', description: 'Consumer electronics.' },
        { year: '1982', title: 'Lancer', description: 'Rally car success.' },
        { year: 'Present', title: 'Conglomerate', description: 'Diverse industries.' }
    ];

    return (
        <PageContainer>
            <SEO title="Mitsubishi" description="Explore Mitsubishi's industrial legacy" keywords="Mitsubishi, cars, electronics, industrial" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Mitsubishi</Title>
                <Subtitle>A massive Japanese conglomerate spanning automobiles, electronics, banking, and heavy industry.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Motors" year="1970" description="Global automobile maker." inventor="Mitsubishi" />
                <TechnologyCard title="Electric" year="1921" description="Electronics and appliances." inventor="Mitsubishi" />
                <TechnologyCard title="Heavy Industries" year="1884" description="Ships, aircraft, machinery." inventor="Mitsubishi" />
                <TechnologyCard title="Banking" year="1919" description="Financial services." inventor="Mitsubishi" />
                <TechnologyCard title="Lancer Evo" year="1992" description="Legendary rally car." inventor="Mitsubishi Motors" />
            </Grid>
            <YouTubeEmbed videoId="mN4H9F6K6Ms" title="Mitsubishi History" />
            <Timeline events={timelineEvents} title="Mitsubishi Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Mitsubishi" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Mitsubishi" images={carouselImages} />
        </PageContainer>
    );
};

export default Mitsubishi;
