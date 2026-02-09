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

const Buses = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Buses',
        description: 'Explore the history of bus transportation',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Bus' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800', title: 'City Bus', description: 'Transit bus' },
        { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800', title: 'London', description: 'Double-decker' },
        { url: 'https://images.unsplash.com/photo-1556122071-e404eaedb77f?w=800', title: 'School', description: 'School bus' },
        { url: 'https://images.unsplash.com/photo-1562939168-e2b48feca5aa?w=800', title: 'Coach', description: 'Tour bus' },
        { url: 'https://images.unsplash.com/photo-1587090292592-9ce6fc26c2f6?w=800', title: 'Electric', description: 'Electric bus' },
        { url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', title: 'Station', description: 'Bus station' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Route', description: 'Bus route' },
        { url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800', title: 'Modern', description: 'Modern transit' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200', title: 'Horse-drawn', description: '1820s - First omnibus' },
        { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200', title: 'Motor Bus', description: '1895 - Motorized buses' },
        { url: 'https://images.unsplash.com/photo-1556122071-e404eaedb77f?w=1200', title: 'School Bus', description: '1920s - School transportation' },
        { url: 'https://images.unsplash.com/photo-1562939168-e2b48feca5aa?w=1200', title: 'Greyhound', description: '1914 - Long-distance travel' },
        { url: 'https://images.unsplash.com/photo-1587090292592-9ce6fc26c2f6?w=1200', title: 'Electric', description: 'Present - Electric buses' }
    ];

    const timelineEvents = [
        { year: '1820s', title: 'Omnibus', description: 'Horse-drawn bus.' },
        { year: '1895', title: 'Motor Bus', description: 'Gasoline powered.' },
        { year: '1914', title: 'Greyhound', description: 'Long-distance travel.' },
        { year: '1930s', title: 'School Buses', description: 'Standardized yellow.' },
        { year: 'Present', title: 'Electric', description: 'Zero-emission buses.' }
    ];

    return (
        <PageContainer>
            <SEO title="Buses" description="Explore bus transportation history" keywords="buses, transit, public transportation, Greyhound" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Buses</Title>
                <Subtitle>From horse-drawn omnibuses to electric transit, buses move billions of people worldwide.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Omnibus" year="1820s" description="Horse-drawn public transport." inventor="Paris" />
                <TechnologyCard title="Motor Bus" year="1895" description="Gasoline-powered buses." inventor="Karl Benz" />
                <TechnologyCard title="Double-Decker" year="1847" description="Iconic London buses." inventor="Adams & Co" />
                <TechnologyCard title="School Bus" year="1930s" description="Yellow standardized." inventor="Frank Cyr" />
                <TechnologyCard title="BRT" year="1974" description="Bus Rapid Transit." inventor="Curitiba" />
            </Grid>
            <YouTubeEmbed videoId="5nW3S2r8bRc" title="History of Buses" />
            <Timeline events={timelineEvents} title="Bus Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Buses" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Buses" images={carouselImages} />
        </PageContainer>
    );
};

export default Buses;
