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

const Volcanoes = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Volcanoes',
        description: 'Explore volcanoes - Earth\'s fiery mountains',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Volcano' }, { '@type': 'Thing', name: 'Geology' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1531409027315-b3e5232d8e6a?w=800', title: 'Eruption', description: 'Active volcano' },
        { url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800', title: 'Lava', description: 'Flowing lava' },
        { url: 'https://images.unsplash.com/photo-1570040656847-c8f5291e2a8d?w=800', title: 'Crater', description: 'Volcanic crater' },
        { url: 'https://images.unsplash.com/photo-1562679299-266d5c5df69d?w=800', title: 'Smoke', description: 'Volcanic smoke' },
        { url: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=800', title: 'Mountain', description: 'Volcanic peak' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Hawaii', description: 'Hawaiian volcano' },
        { url: 'https://images.unsplash.com/photo-1513884923967-4b182ef167ab?w=800', title: 'Night', description: 'Lava at night' },
        { url: 'https://images.unsplash.com/photo-1440558899941-07d80b0d9e43?w=800', title: 'Landscape', description: 'Volcanic terrain' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1531409027315-b3e5232d8e6a?w=1200', title: 'Formation', description: 'Billions of years shaping Earth' },
        { url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200', title: 'Ring of Fire', description: 'Pacific rim volcanoes' },
        { url: 'https://images.unsplash.com/photo-1570040656847-c8f5291e2a8d?w=1200', title: 'Pompeii', description: '79 CE - Vesuvius erupts' },
        { url: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b?w=1200', title: 'Krakatoa', description: '1883 - Massive eruption' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200', title: 'Modern Study', description: 'Present - Predicting eruptions' }
    ];

    const timelineEvents = [
        { year: '79 CE', title: 'Vesuvius', description: 'Destroys Pompeii.' },
        { year: '1815', title: 'Tambora', description: 'Largest modern eruption.' },
        { year: '1883', title: 'Krakatoa', description: 'Global climate impact.' },
        { year: '1980', title: 'Mt. St. Helens', description: 'US volcanic disaster.' },
        { year: 'Present', title: 'Monitoring', description: '1,500+ active volcanoes.' }
    ];

    return (
        <PageContainer>
            <SEO title="Volcanoes" description="Explore volcanoes" keywords="volcanoes, lava, eruption, Ring of Fire, geology" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Volcanoes</Title>
                <Subtitle>Earth's fiery mountains shape landscapes, create islands, and remind us of the power beneath our feet.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ring of Fire" year="Pacific" description="75% of world's volcanoes." inventor="Nature" />
                <TechnologyCard title="Shield Volcano" year="Largest" description="Broad, gentle slopes. Hawaii." inventor="Nature" />
                <TechnologyCard title="Stratovolcano" year="Classic" description="Steep cone shape. Most explosive." inventor="Nature" />
                <TechnologyCard title="Mauna Loa" year="Largest Active" description="World's largest active volcano." inventor="Nature" />
                <TechnologyCard title="Supervolcanoes" year="Extreme" description="Yellowstone is a supervolcano." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="3zm-IFiOsR0" title="Volcanoes" />
            <Timeline events={timelineEvents} title="Volcano History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Volcanoes" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Volcanoes" images={carouselImages} />
        </PageContainer>
    );
};

export default Volcanoes;
