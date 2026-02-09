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
    { year: '1870', title: 'Federal Registration', description: 'First US trademark law.' },
    { year: '1905', title: 'Trademark Act', description: 'Comprehensive protection.' },
    { year: '1946', title: 'Lanham Act', description: 'Modern trademark law.' },
    { year: '1996', title: 'FTDA', description: 'Famous marks protection.' },
    { year: '2020s', title: 'Digital Trademarks', description: 'NFTs and domains.' },
];

export default function TrademarkPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>™️ Trademarks</Title>
                <Subtitle>Brand protection through registered marks and trade names.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Word Marks" year="Ancient" description="Brand names protected." inventor="USPTO" />
                <TechnologyCard title="Logo Marks" year="Ancient" description="Visual brand symbols." inventor="USPTO" />
                <TechnologyCard title="Service Marks" year="1946" description="Service brand protection." inventor="Lanham Act" />
                <TechnologyCard title="Trade Dress" year="1992" description="Product appearance." inventor="Courts" />
                <TechnologyCard title="Sound Marks" year="1950" description="Audio branding." inventor="USPTO" />
                <TechnologyCard title="Color Marks" year="1995" description="Brand colors protected." inventor="Qualitex" />
                <TechnologyCard title="Madrid Protocol" year="1996" description="International registration." inventor="WIPO" />
                <TechnologyCard title="Trademark Search" year="1870" description="Availability research." inventor="USPTO" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Trademarks" />
            <Timeline events={timelineEvents} title="Trademark Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Trademarks" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Trademarks" images={[]} />
        </PageContainer>
    );
}
