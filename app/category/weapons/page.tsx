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
    { year: '3300 BCE', title: 'Bronze Age', description: 'First metal weapons.' },
    { year: '500 BCE', title: 'Iron Age', description: 'Superior iron weapons.' },
    { year: '1836', title: 'Colt Revolver', description: 'Mass production begins.' },
    { year: '1911', title: 'Machine Guns', description: 'WWI changes warfare.' },
    { year: '1945', title: 'Nuclear Weapons', description: 'Atomic age begins.' },
];

export default function WeaponsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚔️ Weapons & Defense</Title>
                <Subtitle>The evolution of weapons technology from ancient swords to modern defense systems.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Sword" year="3300 BCE" description="First metal weapons." inventor="Bronze Age" />
                <TechnologyCard title="Bow & Arrow" year="10000 BCE" description="Ranged weapons evolve." inventor="Various Cultures" />
                <TechnologyCard title="Gunpowder" year="9th Century" description="Chinese invention changes war." inventor="China" />
                <TechnologyCard title="Musket" year="1500s" description="Firearms transform warfare." inventor="Europe" />
                <TechnologyCard title="Machine Gun" year="1884" description="Rapid-fire weapon." inventor="Hiram Maxim" />
                <TechnologyCard title="Tank" year="1916" description="Armored warfare begins." inventor="Britain" />
                <TechnologyCard title="Nuclear Weapons" year="1945" description="Most destructive weapons." inventor="Manhattan Project" />
                <TechnologyCard title="Stealth Technology" year="1980s" description="Radar-invisible aircraft." inventor="Lockheed" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Weapons History" />
            <Timeline events={timelineEvents} title="Weapons Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Weapons" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Weapons" images={[]} />
        </PageContainer>
    );
}
