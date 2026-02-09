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

const SouthernHemisphere = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Southern Hemisphere',
        description: 'Explore the southern half of Earth',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Southern Hemisphere' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'Sydney', description: 'Sydney Opera House' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800', title: 'Rio', description: 'Rio de Janeiro' },
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800', title: 'Africa', description: 'African savanna' },
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=800', title: 'Antarctica', description: 'Ice continent' },
        { url: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800', title: 'Islands', description: 'Pacific islands' },
        { url: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800', title: 'New Zealand', description: 'Mountains' },
        { url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800', title: 'Aurora', description: 'Aurora Australis' },
        { url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800', title: 'Amazon', description: 'Rainforest' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1200', title: 'Human Migration', description: 'Ancient peoples settle Australia, S. America' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200', title: 'Colonization', description: '1500s-1800s - European exploration' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200', title: 'Independence', description: '1800s-1900s - Nations gain freedom' },
        { url: 'https://images.unsplash.com/photo-1551415923-a2297c7fda79?w=1200', title: 'Antarctica', description: '1820 - Last continent discovered' },
        { url: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=1200', title: 'Modern Era', description: 'Present - 800 million people' }
    ];

    const timelineEvents = [
        { year: '50,000 BCE', title: 'Migration', description: 'First Australians arrive.' },
        { year: '1520', title: 'Magellan', description: 'First circumnavigation.' },
        { year: '1788', title: 'Australia', description: 'British settlement.' },
        { year: '1820', title: 'Antarctica', description: 'Continent discovered.' },
        { year: 'Present', title: 'Today', description: '800 million people.' }
    ];

    return (
        <PageContainer>
            <SEO title="Southern Hemisphere" description="Explore the southern half of Earth" keywords="Southern Hemisphere, Australia, South America, Antarctica" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Southern Hemisphere</Title>
                <Subtitle>Home to Australia, most of South America, sub-Saharan Africa, and Antarctica - 10% of world population.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Population" year="10%" description="800 million of 8 billion." inventor="Nature" />
                <TechnologyCard title="Land Mass" year="32%" description="Less land, more ocean." inventor="Nature" />
                <TechnologyCard title="Seasons" year="Opposite" description="Summer Dec-Mar, Winter June-Sept." inventor="Nature" />
                <TechnologyCard title="Antarctica" year="South Pole" description="Only continent with no permanent residents." inventor="Nature" />
                <TechnologyCard title="Aurora Australis" year="Natural" description="Southern lights phenomenon." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="HAJl4Sng0Kw" title="Southern Hemisphere" />
            <Timeline events={timelineEvents} title="Southern Hemisphere" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Southern Hemisphere" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Southern Hemisphere" images={carouselImages} />
        </PageContainer>
    );
};

export default SouthernHemisphere;
