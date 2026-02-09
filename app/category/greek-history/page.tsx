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
    { year: '2600 BCE', title: 'Minoan Civilization', description: 'Advanced Bronze Age culture.' },
    { year: '776 BCE', title: 'First Olympics', description: 'Ancient athletic games.' },
    { year: '508 BCE', title: 'Athenian Democracy', description: 'Birth of democracy.' },
    { year: '338 BCE', title: 'Macedonian Empire', description: 'Alexander the Great rises.' },
    { year: '146 BCE', title: 'Roman Conquest', description: 'Greece falls to Rome.' },
];

export default function GreekHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏛️ Greek History</Title>
                <Subtitle>The cradle of Western civilization, democracy, and philosophy.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Minoan Civilization" year="2600 BCE" description="Advanced Bronze Age culture on Crete." inventor="Crete" />
                <TechnologyCard title="Mycenaean Greece" year="1600 BCE" description="Heroic age of Greek myths." inventor="Mycenae" />
                <TechnologyCard title="Athenian Democracy" year="508 BCE" description="First democratic government." inventor="Cleisthenes" />
                <TechnologyCard title="Socrates" year="470 BCE" description="Father of Western philosophy." inventor="Athens" />
                <TechnologyCard title="Plato & Aristotle" year="400 BCE" description="Foundations of philosophy and science." inventor="Athens" />
                <TechnologyCard title="Alexander the Great" year="336-323 BCE" description="Conquered Persian Empire." inventor="Macedonia" />
                <TechnologyCard title="Hellenistic Period" year="323-31 BCE" description="Greek culture spreads worldwide." inventor="Successor States" />
                <TechnologyCard title="Byzantine Empire" year="330-1453 CE" description="Eastern Roman Empire in Greece." inventor="Constantinople" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Greek History" />
            <Timeline events={timelineEvents} title="Greek History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Greek History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Greek History" images={[]} />
        </PageContainer>
    );
}
