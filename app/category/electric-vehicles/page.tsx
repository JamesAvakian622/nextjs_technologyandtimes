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

const timelineEvents = [
    { year: '2008', title: 'Tesla Roadster', description: 'First mass EV production.' },
    { year: '2010', title: 'Nissan Leaf', description: 'Affordable electric car.' },
    { year: '2012', title: 'Tesla Model S', description: 'Luxury EV breakthrough.' },
    { year: '2017', title: 'Model 3', description: 'Mass market electric car.' },
    { year: '2020s', title: 'EV Revolution', description: 'Major automakers go electric.' },
];

export default function ElectricVehiclesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚡ Electric Vehicles</Title>
                <Subtitle>The electrification of transportation and the future of mobility.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Tesla Roadster" year="2008" description="First mass-produced EV." inventor="Tesla" />
                <TechnologyCard title="Nissan Leaf" year="2010" description="Affordable electric car." inventor="Nissan" />
                <TechnologyCard title="Tesla Model S" year="2012" description="Luxury electric sedan." inventor="Tesla" />
                <TechnologyCard title="Tesla Model 3" year="2017" description="Mass market EV." inventor="Tesla" />
                <TechnologyCard title="Ford Mustang Mach-E" year="2020" description="Electric muscle car." inventor="Ford" />
                <TechnologyCard title="Rivian R1T" year="2021" description="Electric pickup truck." inventor="Rivian" />
                <TechnologyCard title="Cybertruck" year="2023" description="Futuristic electric truck." inventor="Tesla" />
                <TechnologyCard title="Solid-State Batteries" year="2020s" description="Next-gen EV batteries." inventor="Toyota, QuantumScape" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Electric Vehicles" />
            <Timeline events={timelineEvents} title="EV Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Electric Vehicles" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Electric Vehicles" images={[]} />
        </PageContainer>
    );
}
