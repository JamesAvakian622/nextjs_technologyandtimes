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
    { year: '1600s', title: 'Galileo & Newton', description: 'Classical physics emerges.' },
    { year: '1865', title: 'Electromagnetism', description: 'Maxwell unifies forces.' },
    { year: '1905', title: 'Relativity', description: 'Einstein changes physics.' },
    { year: '1920s', title: 'Quantum Mechanics', description: 'New atomic theory.' },
    { year: '2012', title: 'Higgs Boson', description: 'Standard Model complete.' },
];

export default function PhysicsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚛️ Physics</Title>
                <Subtitle>The fundamental science studying matter, energy, and the laws of the universe.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Laws of Motion" year="1687" description="Foundation of classical mechanics." inventor="Isaac Newton" />
                <TechnologyCard title="Electromagnetism" year="1865" description="Unified light and electricity." inventor="James Clerk Maxwell" />
                <TechnologyCard title="Special Relativity" year="1905" description="E=mc², time and space." inventor="Albert Einstein" />
                <TechnologyCard title="Quantum Mechanics" year="1920s" description="Atomic and subatomic physics." inventor="Various" />
                <TechnologyCard title="Nuclear Physics" year="1932" description="Understanding the nucleus." inventor="Various" />
                <TechnologyCard title="Standard Model" year="1970s" description="Particle physics theory." inventor="Various" />
                <TechnologyCard title="Higgs Boson" year="2012" description="Mass-giving particle found." inventor="CERN" />
                <TechnologyCard title="Gravitational Waves" year="2015" description="Einstein's prediction confirmed." inventor="LIGO" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Physics" />
            <Timeline events={timelineEvents} title="Physics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Physics" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Physics" images={[]} />
        </PageContainer>
    );
}
