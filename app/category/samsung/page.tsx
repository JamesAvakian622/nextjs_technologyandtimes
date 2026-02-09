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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', title: 'Samsung Galaxy', description: 'Flagship smartphone' },
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Samsung TV', description: 'QLED display' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1200', title: 'Samsung Innovation', description: 'Korean technology giant' },
];

const timelineEvents = [
    { year: '1938', title: 'Samsung Founded', description: 'Lee Byung-chul starts trading company.' },
    { year: '1969', title: 'Samsung Electronics', description: 'Electronics division established.' },
    { year: '1988', title: 'Semiconductors', description: 'Samsung enters chip manufacturing.' },
    { year: '2010', title: 'Galaxy S', description: 'First Galaxy smartphone launched.' },
    { year: '2020s', title: 'Foldables', description: 'Galaxy Fold leads foldable phones.' },
];

export default function SamsungPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📱 Samsung (Korea)</Title>
                <Subtitle>From humble beginnings to global technology leader, Samsung is South Korea's largest conglomerate.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Samsung Founding" year="1938" description="Started as trading company in Korea." inventor="Lee Byung-chul" />
                <TechnologyCard title="Samsung Electronics" year="1969" description="Electronic manufacturing division." inventor="Samsung Group" />
                <TechnologyCard title="First DRAM Chip" year="1983" description="64K DRAM memory chip production." inventor="Samsung" />
                <TechnologyCard title="LCD Production" year="1991" description="First TFT-LCD panel production." inventor="Samsung" />
                <TechnologyCard title="Galaxy S Series" year="2010" description="Flagship Android smartphone line." inventor="Samsung" />
                <TechnologyCard title="Galaxy Note" year="2011" description="Pioneered large-screen phablet category." inventor="Samsung" />
                <TechnologyCard title="QLED TVs" year="2017" description="Quantum dot display technology." inventor="Samsung" />
                <TechnologyCard title="Galaxy Fold" year="2019" description="First mainstream foldable smartphone." inventor="Samsung" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Samsung History" />
            <Timeline events={timelineEvents} title="Samsung Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Samsung" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Samsung" images={carouselImages} />
        </PageContainer>
    );
}
