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
    { year: '1941', title: 'Arcade Games', description: 'First coin-op games.' },
    { year: '1972', title: 'Pong', description: 'First successful video game.' },
    { year: '1985', title: 'NES', description: 'Nintendo revolution.' },
    { year: '2000', title: 'PS2 Era', description: 'Gaming goes mainstream.' },
    { year: '2020s', title: 'Cloud Gaming', description: 'Stream anywhere.' },
];

export default function VideoGamesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎮 Video Games</Title>
                <Subtitle>The evolution of interactive entertainment from Pong to modern gaming.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Pong" year="1972" description="First popular video game." inventor="Atari" />
                <TechnologyCard title="Space Invaders" year="1978" description="Arcade phenomenon." inventor="Taito" />
                <TechnologyCard title="Nintendo NES" year="1985" description="Home console revolution." inventor="Nintendo" />
                <TechnologyCard title="Game Boy" year="1989" description="Portable gaming." inventor="Nintendo" />
                <TechnologyCard title="PlayStation" year="1994" description="CD-ROM gaming era." inventor="Sony" />
                <TechnologyCard title="Xbox" year="2001" description="Microsoft enters gaming." inventor="Microsoft" />
                <TechnologyCard title="Wii" year="2006" description="Motion control gaming." inventor="Nintendo" />
                <TechnologyCard title="Fortnite" year="2017" description="Battle royale phenomenon." inventor="Epic Games" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Video Games" />
            <Timeline events={timelineEvents} title="Video Game Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Video Games" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Video Games" images={[]} />
        </PageContainer>
    );
}
