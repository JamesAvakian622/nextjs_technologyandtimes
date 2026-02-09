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
    { year: '1869', title: 'Periodic Table', description: 'Mendeleev organizes elements.' },
    { year: '1911', title: 'Atomic Nucleus', description: 'Rutherford discovers structure.' },
    { year: '1932', title: 'Neutron Discovery', description: 'Chadwick finds neutron.' },
    { year: '1945', title: 'Atomic Age', description: 'Nuclear power begins.' },
    { year: '2020s', title: 'New Elements', description: 'Super-heavy elements created.' },
];

export default function ChemistryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚗️ Chemistry</Title>
                <Subtitle>The central science studying matter, its properties, and transformations.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Periodic Table" year="1869" description="Organization of elements." inventor="Dmitri Mendeleev" />
                <TechnologyCard title="Atomic Theory" year="1803" description="Matter is made of atoms." inventor="John Dalton" />
                <TechnologyCard title="Radioactivity" year="1896" description="Discovery of radiation." inventor="Henri Becquerel" />
                <TechnologyCard title="Electron Discovery" year="1897" description="Subatomic particle found." inventor="J.J. Thomson" />
                <TechnologyCard title="DNA Structure" year="1953" description="Double helix discovered." inventor="Watson & Crick" />
                <TechnologyCard title="Plastics" year="1907" description="Synthetic materials era." inventor="Leo Baekeland" />
                <TechnologyCard title="Pharmaceuticals" year="1900s" description="Modern drug development." inventor="Various" />
                <TechnologyCard title="Nanotechnology" year="1980s" description="Molecular-scale engineering." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Chemistry" />
            <Timeline events={timelineEvents} title="Chemistry Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Chemistry" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Chemistry" images={[]} />
        </PageContainer>
    );
}
