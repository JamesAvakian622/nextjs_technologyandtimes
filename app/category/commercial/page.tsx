'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TechnologyCard from '@/components/TechnologyCard';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Timeline from '@/components/Timeline';
import PhotoAlbum from '@/components/PhotoAlbum';
import ImageCarousel from '@/components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Semi Truck', description: 'Long-haul freight' },
    { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800', title: 'City Bus', description: 'Public transportation' },
    { url: 'https://images.unsplash.com/photo-1532939163844-547f958e91b4?w=800', title: 'Delivery Van', description: 'Last-mile logistics' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Trucking Industry', description: 'Backbone of commerce' },
    { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200', title: 'Public Transit', description: 'Moving cities' },
];

const timelineEvents = [
    { year: '1896', title: 'First Truck', description: 'Gottlieb Daimler builds first truck.' },
    { year: '1910s', title: 'Bus Transit', description: 'Motorized buses replace horse-drawn.' },
    { year: '1950s', title: 'Interstate Highway', description: 'US highway system enables trucking.' },
    { year: '2010s', title: 'Electric Commercial Vehicles', description: 'Tesla Semi and electric buses.' },
];

export default function CommercialPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚚 Buses, Trucks & Vans</Title>
                <Subtitle>Commercial vehicles power global logistics and public transportation, moving goods and people worldwide.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="First Motor Truck" year="1896" description="Daimler builds first gasoline-powered truck." inventor="Gottlieb Daimler" />
                <TechnologyCard title="Greyhound Lines" year="1914" description="Iconic American intercity bus company." inventor="Carl Wickman" />
                <TechnologyCard title="Mack Trucks" year="1900" description="American truck manufacturer known for durability." inventor="Mack Brothers" />
                <TechnologyCard title="Peterbilt" year="1939" description="Premium Class 8 truck manufacturer." inventor="T.A. Peterman" />
                <TechnologyCard title="Volkswagen Transporter" year="1950" description="Iconic van that defined a generation." inventor="VW" />
                <TechnologyCard title="Ford Transit" year="1965" description="Best-selling van platform worldwide." inventor="Ford" />
                <TechnologyCard title="Tesla Semi" year="2017" description="Electric semi-truck with 500-mile range." inventor="Elon Musk" />
                <TechnologyCard title="Electric Buses" year="2010s" description="Zero-emission public transit vehicles." inventor="BYD, Proterra" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Commercial Vehicles History" />
            <Timeline events={timelineEvents} title="Commercial Vehicles Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Commercial Vehicles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Commercial Vehicles" images={carouselImages} />
        </PageContainer>
    );
}
