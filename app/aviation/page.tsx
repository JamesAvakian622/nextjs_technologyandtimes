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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Wright Flyer', description: 'First powered flight' },
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Commercial Jet', description: 'Modern aviation' },
    { url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800', title: 'Cockpit', description: 'Flight deck technology' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'Commercial Aviation', description: 'Connecting the world' },
    { url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200', title: 'Modern Cockpit', description: 'Advanced avionics' },
];

const timelineEvents = [
    { year: '1903', title: 'First Flight', description: 'Wright Brothers achieve powered flight.' },
    { year: '1927', title: 'Transatlantic', description: 'Lindbergh crosses Atlantic solo.' },
    { year: '1947', title: 'Sound Barrier', description: 'Chuck Yeager breaks Mach 1.' },
    { year: '1969', title: 'Concorde', description: 'Supersonic passenger travel begins.' },
    { year: '1970', title: 'Boeing 747', description: 'Jumbo jet revolutionizes travel.' },
    { year: '2007', title: 'Airbus A380', description: 'Largest passenger aircraft.' },
];

export default function AviationPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>✈️ Aviation</Title>
                <Subtitle>From the Wright Brothers to supersonic jets, the history of human flight.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Wright Flyer" year="1903" description="First powered, heavier-than-air flight." inventor="Wright Brothers" />
                <TechnologyCard title="Spirit of St. Louis" year="1927" description="First solo transatlantic flight." inventor="Charles Lindbergh" />
                <TechnologyCard title="Douglas DC-3" year="1936" description="Revolutionary airliner that made air travel profitable." inventor="Douglas Aircraft" />
                <TechnologyCard title="Boeing B-17" year="1938" description="Flying Fortress, WWII strategic bomber." inventor="Boeing" />
                <TechnologyCard title="Bell X-1" year="1947" description="First aircraft to break the sound barrier." inventor="Bell Aircraft" />
                <TechnologyCard title="Boeing 707" year="1958" description="Launched the jet age for commercial travel." inventor="Boeing" />
                <TechnologyCard title="Concorde" year="1969" description="Supersonic passenger jet, Mach 2+ speed." inventor="BAC/Aérospatiale" />
                <TechnologyCard title="Boeing 747" year="1970" description="Jumbo jet that democratized air travel." inventor="Boeing" />
                <TechnologyCard title="F-22 Raptor" year="2005" description="Stealth air superiority fighter." inventor="Lockheed Martin" />
            </Grid>
            <YouTubeEmbed videoId="I6hQlpL2MA4" title="History of Aviation" />
            <Timeline events={timelineEvents} title="Aviation Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Aviation" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Aviation" images={carouselImages} />
        </PageContainer>
    );
}
