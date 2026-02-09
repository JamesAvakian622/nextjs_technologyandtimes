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
    { year: '1500s', title: 'Pocket Watches', description: 'Portable timepieces emerge.' },
    { year: '1868', title: 'Wristwatch', description: 'Patek Philippe creates first wristwatch.' },
    { year: '1926', title: 'Rolex Oyster', description: 'First waterproof wristwatch.' },
    { year: '1969', title: 'Quartz Revolution', description: 'Seiko introduces quartz movement.' },
    { year: '2015', title: 'Apple Watch', description: 'Smartwatches go mainstream.' },
];

export default function WatchesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⌚ Watches & Timepieces</Title>
                <Subtitle>From sundials to smartwatches, humans have always sought to measure time.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Patek Philippe" year="1839" description="Swiss luxury watchmaker." inventor="Antoine Norbert de Patek" />
                <TechnologyCard title="Omega" year="1848" description="Swiss precision timepieces." inventor="Louis Brandt" />
                <TechnologyCard title="Rolex" year="1905" description="Most recognized luxury watch brand." inventor="Hans Wilsdorf" />
                <TechnologyCard title="Seiko" year="1881" description="Japanese watchmaking pioneer." inventor="Kintaro Hattori" />
                <TechnologyCard title="Quartz Movement" year="1969" description="Seiko creates first quartz wristwatch." inventor="Seiko" />
                <TechnologyCard title="Casio G-Shock" year="1983" description="Indestructible digital watch." inventor="Kikuo Ibe" />
                <TechnologyCard title="Swatch" year="1983" description="Affordable Swiss fashion watches." inventor="Nicolas Hayek" />
                <TechnologyCard title="Apple Watch" year="2015" description="Smartwatch market leader." inventor="Apple" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Watch History" />
            <Timeline events={timelineEvents} title="Watch Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Watches" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Watches" images={[]} />
        </PageContainer>
    );
}
