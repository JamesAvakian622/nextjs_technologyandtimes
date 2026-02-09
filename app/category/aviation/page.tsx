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
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Commercial Jet', description: 'Modern passenger aircraft' },
    { url: 'https://images.unsplash.com/photo-1559060716-a5dd70b4c0a8?w=800', title: 'Helicopter', description: 'Rotary-wing aircraft' },
    { url: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800', title: 'Fighter Jet', description: 'Military aviation' },
    { url: 'https://images.unsplash.com/photo-1583202075688-d6df6e3a4c19?w=800', title: 'Vintage Aircraft', description: 'Classic propeller plane' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'Commercial Aviation', description: 'Connecting the world' },
    { url: 'https://images.unsplash.com/photo-1559060716-a5dd70b4c0a8?w=1200', title: 'Helicopters', description: 'Vertical flight revolution' },
    { url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200', title: 'Private Aviation', description: 'Luxury air travel' },
];

const timelineEvents = [
    { year: '1903', title: 'Wright Flyer', description: 'First powered flight at Kitty Hawk.' },
    { year: '1927', title: 'Spirit of St. Louis', description: 'Lindbergh crosses Atlantic solo.' },
    { year: '1939', title: 'First Jet Aircraft', description: 'Heinkel He 178 flies.' },
    { year: '1947', title: 'Sound Barrier Broken', description: 'Chuck Yeager in Bell X-1.' },
    { year: '1969', title: 'Boeing 747', description: 'Jumbo jet revolutionizes air travel.' },
    { year: '2007', title: 'Airbus A380', description: 'World\'s largest passenger aircraft.' },
];

export default function AviationPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>✈️ Aviation & Helicopters</Title>
                <Subtitle>From the Wright Brothers to supersonic jets, aviation has connected the world and pushed the boundaries of human achievement.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Wright Flyer" year="1903" description="First successful powered airplane flight." inventor="Wright Brothers" />
                <TechnologyCard title="Boeing" year="1916" description="One of the world's largest aerospace companies." inventor="William Boeing" />
                <TechnologyCard title="First Helicopter" year="1939" description="VS-300 first practical helicopter." inventor="Igor Sikorsky" />
                <TechnologyCard title="Jet Engine" year="1939" description="Turbojet engine revolutionized aviation." inventor="Frank Whittle, Hans von Ohain" />
                <TechnologyCard title="Boeing 747" year="1969" description="The iconic Jumbo Jet that democratized air travel." inventor="Boeing" />
                <TechnologyCard title="Concorde" year="1976" description="Supersonic passenger aircraft (Mach 2.04)." inventor="BAC/Aérospatiale" />
                <TechnologyCard title="Airbus A380" year="2007" description="World's largest passenger aircraft with 853 capacity." inventor="Airbus" />
                <TechnologyCard title="Boeing 787 Dreamliner" year="2011" description="First airliner made primarily of composite materials." inventor="Boeing" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="History of Aviation" />
            <Timeline events={timelineEvents} title="Aviation Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Aviation" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Aviation" images={carouselImages} />
        </PageContainer>
    );
}
