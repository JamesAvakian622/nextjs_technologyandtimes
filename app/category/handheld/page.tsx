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
    { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800', title: 'Game Boy', description: 'Nintendo handheld' },
    { url: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800', title: 'Gaming Handheld', description: 'Portable gaming' },
    { url: 'https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=800', title: 'PSP', description: 'Sony portable' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=1200', title: 'Handheld Gaming', description: 'Games on the go' },
];

const timelineEvents = [
    { year: '1989', title: 'Game Boy', description: 'Nintendo revolutionizes portable gaming.' },
    { year: '1996', title: 'Palm Pilot', description: 'PDA era begins.' },
    { year: '2001', title: 'Game Boy Advance', description: '32-bit handheld gaming.' },
    { year: '2004', title: 'Nintendo DS', description: 'Dual-screen innovation.' },
    { year: '2005', title: 'PSP', description: 'Sony enters handheld market.' },
    { year: '2017', title: 'Nintendo Switch', description: 'Hybrid console/handheld.' },
];

export default function HandheldPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎮 Handheld Electronics</Title>
                <Subtitle>Portable gaming consoles and devices that put entertainment and productivity in your pocket.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Game Boy" year="1989" description="Best-selling handheld of its era." inventor="Nintendo" />
                <TechnologyCard title="Palm Pilot" year="1996" description="PDA that defined the category." inventor="Palm, Inc." />
                <TechnologyCard title="Game Boy Advance" year="2001" description="32-bit portable gaming." inventor="Nintendo" />
                <TechnologyCard title="Nintendo DS" year="2004" description="Dual-screen touchscreen gaming." inventor="Nintendo" />
                <TechnologyCard title="PlayStation Portable" year="2005" description="Sony's first handheld gaming device." inventor="Sony" />
                <TechnologyCard title="Nintendo 3DS" year="2011" description="Glasses-free 3D gaming." inventor="Nintendo" />
                <TechnologyCard title="PlayStation Vita" year="2012" description="Powerful portable gaming console." inventor="Sony" />
                <TechnologyCard title="Nintendo Switch" year="2017" description="Hybrid console/handheld success." inventor="Nintendo" />
                <TechnologyCard title="Steam Deck" year="2022" description="PC gaming in handheld form." inventor="Valve" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Handheld Gaming History" />
            <Timeline events={timelineEvents} title="Handheld Electronics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Handheld Electronics" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Handheld Electronics" images={carouselImages} />
        </PageContainer>
    );
}
