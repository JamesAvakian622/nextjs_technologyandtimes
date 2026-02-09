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
    { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800', title: 'Apple Watch', description: 'Smartwatch leader' },
    { url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800', title: 'Fitness Tracker', description: 'Health monitoring' },
    { url: 'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=800', title: 'Smart Ring', description: 'Wearable technology' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=1200', title: 'Wearable Revolution', description: 'Technology on your wrist' },
];

const timelineEvents = [
    { year: '1972', title: 'Pulsar Calculator Watch', description: 'First digital wristwatch.' },
    { year: '2009', title: 'Fitbit', description: 'Fitness tracking goes mainstream.' },
    { year: '2012', title: 'Pebble', description: 'Crowdfunded smartwatch success.' },
    { year: '2015', title: 'Apple Watch', description: 'Apple enters wearables market.' },
    { year: '2020s', title: 'Health Focus', description: 'ECG, blood oxygen monitoring.' },
];

export default function WearablesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⌚ Wearables</Title>
                <Subtitle>Smartwatches and fitness trackers that monitor health and keep us connected on the go.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Pulsar Calculator Watch" year="1972" description="First digital time-keeping wristwatch." inventor="Hamilton Watch" />
                <TechnologyCard title="Fitbit" year="2009" description="Pioneered consumer fitness tracking." inventor="James Park" />
                <TechnologyCard title="Pebble" year="2012" description="Kickstarter smartwatch that started a revolution." inventor="Eric Migicovsky" />
                <TechnologyCard title="Google Glass" year="2013" description="Augmented reality wearable computer." inventor="Google" />
                <TechnologyCard title="Apple Watch" year="2015" description="Best-selling smartwatch worldwide." inventor="Apple" />
                <TechnologyCard title="Samsung Galaxy Watch" year="2018" description="Premium Android smartwatch." inventor="Samsung" />
                <TechnologyCard title="AirPods" year="2016" description="True wireless earbuds phenomenon." inventor="Apple" />
                <TechnologyCard title="Oura Ring" year="2015" description="Health tracking in a ring." inventor="Oura Health" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Wearable Technology" />
            <Timeline events={timelineEvents} title="Wearables Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Wearables" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Wearables" images={carouselImages} />
        </PageContainer>
    );
}
