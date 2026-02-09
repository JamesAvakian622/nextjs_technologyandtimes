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
    { year: '3000 BCE', title: 'First Houses', description: 'Permanent structures built.' },
    { year: '27 BCE', title: 'Roman Architecture', description: 'Colosseum era begins.' },
    { year: '1889', title: 'Eiffel Tower', description: 'Modern iron architecture.' },
    { year: '1931', title: 'Empire State', description: 'Skyscraper era arrives.' },
    { year: '2010', title: 'Burj Khalifa', description: 'World\'s tallest building.' },
];

export default function HousingPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏡 Housing & Architecture</Title>
                <Subtitle>The evolution of human dwellings and architectural achievements.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Pyramids of Giza" year="2560 BCE" description="Ancient Egyptian wonders." inventor="Ancient Egyptians" />
                <TechnologyCard title="Parthenon" year="438 BCE" description="Greek temple architecture." inventor="Phidias" />
                <TechnologyCard title="Colosseum" year="80 CE" description="Roman amphitheater engineering." inventor="Roman Empire" />
                <TechnologyCard title="Gothic Cathedrals" year="1100s" description="Flying buttress innovation." inventor="Medieval builders" />
                <TechnologyCard title="Eiffel Tower" year="1889" description="Iron lattice tower icon." inventor="Gustave Eiffel" />
                <TechnologyCard title="Empire State Building" year="1931" description="Art Deco skyscraper." inventor="Shreve, Lamb & Harmon" />
                <TechnologyCard title="Sydney Opera House" year="1973" description="Modernist architectural icon." inventor="Jørn Utzon" />
                <TechnologyCard title="Burj Khalifa" year="2010" description="World's tallest building." inventor="Adrian Smith" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Architecture History" />
            <Timeline events={timelineEvents} title="Architecture Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Housing" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Housing" images={[]} />
        </PageContainer>
    );
}
