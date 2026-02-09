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
    { year: '3.5B BCE', title: 'First Life', description: 'Marine microorganisms.' },
    { year: '540M BCE', title: 'Cambrian Burst', description: 'Marine life diversifies.' },
    { year: '1872', title: 'HMS Challenger', description: 'First oceanographic expedition.' },
    { year: '1960', title: 'Mariana Trench', description: 'Deepest dive by humans.' },
    { year: '2020s', title: 'Ocean Conservation', description: 'Protection efforts grow.' },
];

export default function UnderwaterPlantsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🪸 Marine Life</Title>
                <Subtitle>The incredible diversity of life beneath the ocean waves.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Coral Reefs" year="Present" description="Underwater rainforests." inventor="Nature" />
                <TechnologyCard title="Kelp Forests" year="Present" description="Giant underwater algae." inventor="Nature" />
                <TechnologyCard title="Sea Anemones" year="Present" description="Colorful marine animals." inventor="Nature" />
                <TechnologyCard title="Starfish" year="Present" description="Arm-regenerating echinoderms." inventor="Nature" />
                <TechnologyCard title="Giant Squid" year="Present" description="Deep sea mysteries." inventor="Nature" />
                <TechnologyCard title="Deep Sea Vents" year="Present" description="Unique ecosystems." inventor="Nature" />
                <TechnologyCard title="Plankton" year="Present" description="Base of marine food web." inventor="Nature" />
                <TechnologyCard title="Sea Turtles" year="Present" description="Ancient ocean travelers." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Marine Life" />
            <Timeline events={timelineEvents} title="Marine Life Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Marine Life" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Marine Life" images={[]} />
        </PageContainer>
    );
}
