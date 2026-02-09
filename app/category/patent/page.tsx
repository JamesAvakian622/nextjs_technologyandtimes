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
    { year: '1474', title: 'Venice Patent', description: 'First patent statute.' },
    { year: '1790', title: 'US Patent Act', description: 'American patent system.' },
    { year: '1836', title: 'Patent Office', description: 'USPTO established.' },
    { year: '1952', title: 'Patent Act', description: 'Modern patent law.' },
    { year: '2011', title: 'AIA', description: 'First-to-file system.' },
];

export default function PatentPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📜 Patents</Title>
                <Subtitle>Legal protection for inventions and innovations.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Utility Patents" year="1790" description="New inventions." inventor="USPTO" />
                <TechnologyCard title="Design Patents" year="1842" description="Ornamental designs." inventor="USPTO" />
                <TechnologyCard title="Plant Patents" year="1930" description="New plant varieties." inventor="USPTO" />
                <TechnologyCard title="Provisional Patents" year="1995" description="Temporary protection." inventor="USPTO" />
                <TechnologyCard title="Patent Search" year="1836" description="Prior art research." inventor="USPTO" />
                <TechnologyCard title="Patent Prosecution" year="1790" description="Application process." inventor="USPTO" />
                <TechnologyCard title="Patent Litigation" year="1800s" description="Infringement lawsuits." inventor="Courts" />
                <TechnologyCard title="International Patents" year="1883" description="Paris Convention." inventor="WIPO" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Patents" />
            <Timeline events={timelineEvents} title="Patent Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Patents" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Patents" images={[]} />
        </PageContainer>
    );
}
