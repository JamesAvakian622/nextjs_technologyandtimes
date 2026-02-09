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
    { year: '20000 BCE', title: 'Cave Paintings', description: 'First recorded human dances.' },
    { year: '1581', title: 'Ballet', description: 'First professional ballet in France.' },
    { year: '1920s', title: 'Jazz Age', description: 'Charleston and swing dancing.' },
    { year: '1970s', title: 'Disco', description: 'Dance floor culture explodes.' },
    { year: '2010s', title: 'Viral Dances', description: 'TikTok dance challenges.' },
];

export default function DancePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💃 Dance & Choreography</Title>
                <Subtitle>Dance is one of humanity's oldest and most universal forms of artistic expression.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ballet" year="1581" description="Classical dance form from French courts." inventor="Catherine de Medici" />
                <TechnologyCard title="Waltz" year="1780s" description="Revolutionary partner dance." inventor="Vienna" />
                <TechnologyCard title="Tango" year="1880s" description="Passionate Argentine dance." inventor="Buenos Aires" />
                <TechnologyCard title="Jazz Dance" year="1920s" description="African-American dance innovation." inventor="Various" />
                <TechnologyCard title="Breakdancing" year="1970s" description="Hip hop dance culture from NYC." inventor="DJ Kool Herc" />
                <TechnologyCard title="Michael Jackson" year="1983" description="Moonwalk and music video choreography." inventor="Michael Jackson" />
                <TechnologyCard title="Hip Hop Dance" year="1990s" description="Street dance becomes mainstream." inventor="Various" />
                <TechnologyCard title="TikTok Dances" year="2019" description="Viral dance challenges reach billions." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Dance History" />
            <Timeline events={timelineEvents} title="Dance Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Dance" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Dance" images={[]} />
        </PageContainer>
    );
}
