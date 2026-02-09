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
    { year: '1700s', title: 'Piano Invention', description: 'Bartolomeo Cristofori.' },
    { year: '1800s', title: 'Violin Golden Age', description: 'Stradivarius instruments.' },
    { year: '1930s', title: 'Classical Recordings', description: 'Orchestras recorded.' },
    { year: '1960s', title: 'Early Music Revival', description: 'Period instruments.' },
    { year: '2020s', title: 'Virtual Orchestras', description: 'Digital performances.' },
];

export default function AcousticInstrumentsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎻 Acoustic & Orchestral Instruments</Title>
                <Subtitle>The classical instruments that form the foundation of Western music.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Violin" year="1500s" description="King of strings." inventor="Andrea Amati" />
                <TechnologyCard title="Piano" year="1700" description="Most versatile instrument." inventor="Bartolomeo Cristofori" />
                <TechnologyCard title="Cello" year="1500s" description="Rich bass tones." inventor="Italy" />
                <TechnologyCard title="Flute" year="Ancient" description="Wind instrument." inventor="Various" />
                <TechnologyCard title="Clarinet" year="1700" description="Woodwind essential." inventor="Johann Denner" />
                <TechnologyCard title="Trumpet" year="Ancient" description="Brass leader." inventor="Various" />
                <TechnologyCard title="Harp" year="Ancient" description="Angelic strings." inventor="Various" />
                <TechnologyCard title="Timpani" year="1700s" description="Orchestral drums." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Acoustic Instruments" />
            <Timeline events={timelineEvents} title="Instruments Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Acoustic Instruments" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Acoustic Instruments" images={[]} />
        </PageContainer>
    );
}
