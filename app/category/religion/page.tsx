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
    { year: '1570 BCE', title: 'Judaism', description: 'Monotheism emerges.' },
    { year: '6th c BCE', title: 'Buddhism', description: 'Siddhartha Gautama enlightens.' },
    { year: '30 CE', title: 'Christianity', description: 'Jesus Christ ministry.' },
    { year: '622 CE', title: 'Islam', description: 'Prophet Muhammad hijra.' },
    { year: '1517', title: 'Reformation', description: 'Martin Luther 95 Theses.' },
];

export default function ReligionPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🙏 World Religions</Title>
                <Subtitle>The major religious traditions that have shaped human civilization and culture.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Hinduism" year="1500 BCE" description="Oldest major world religion." inventor="India" />
                <TechnologyCard title="Judaism" year="1300 BCE" description="Foundation of Abrahamic religions." inventor="Moses" />
                <TechnologyCard title="Buddhism" year="6th c BCE" description="Path to enlightenment." inventor="Siddhartha Gautama" />
                <TechnologyCard title="Confucianism" year="551 BCE" description="Chinese ethical tradition." inventor="Confucius" />
                <TechnologyCard title="Christianity" year="30 CE" description="World's largest religion." inventor="Jesus Christ" />
                <TechnologyCard title="Islam" year="622 CE" description="Second largest religion." inventor="Prophet Muhammad" />
                <TechnologyCard title="Sikhism" year="1500" description="Founded in Punjab region." inventor="Guru Nanak" />
                <TechnologyCard title="Protestantism" year="1517" description="Reformation movement." inventor="Martin Luther" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="World Religions" />
            <Timeline events={timelineEvents} title="Religion Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Religion" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Religion" images={[]} />
        </PageContainer>
    );
}
