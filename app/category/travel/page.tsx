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
    { year: '1841', title: 'First Tour', description: 'Thomas Cook package tour.' },
    { year: '1919', title: 'Commercial Flight', description: 'Airline travel begins.' },
    { year: '1958', title: 'Jet Age', description: 'Boeing 707 revolutionizes.' },
    { year: '1990s', title: 'Online Booking', description: 'Internet changes travel.' },
    { year: '2008', title: 'Airbnb', description: 'Home sharing transforms stays.' },
];

export default function TravelPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>✈️ Travel & Tourism</Title>
                <Subtitle>Exploring the world, from ancient pilgrimages to modern adventure.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Grand Tour" year="1600s" description="European educational travel." inventor="British Aristocracy" />
                <TechnologyCard title="Thomas Cook" year="1841" description="First package tours." inventor="Thomas Cook" />
                <TechnologyCard title="Commercial Airlines" year="1914" description="Passenger flight begins." inventor="St. Petersburg-Tampa" />
                <TechnologyCard title="Jet Age" year="1958" description="Fast international travel." inventor="Boeing 707" />
                <TechnologyCard title="Expedia" year="1996" description="Online travel booking." inventor="Microsoft" />
                <TechnologyCard title="Airbnb" year="2008" description="Home sharing platform." inventor="Brian Chesky" />
                <TechnologyCard title="TripAdvisor" year="2000" description="Travel reviews." inventor="Steve Kaufer" />
                <TechnologyCard title="Sustainable Tourism" year="2010s" description="Eco-friendly travel." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Travel" />
            <Timeline events={timelineEvents} title="Travel Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Travel" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Travel" images={[]} />
        </PageContainer>
    );
}
