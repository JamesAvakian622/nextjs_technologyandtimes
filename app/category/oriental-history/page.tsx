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
    { year: '1644', title: 'Qing Dynasty', description: 'Last Chinese imperial dynasty.' },
    { year: '1868', title: 'Meiji Restoration', description: 'Japan modernizes.' },
    { year: '1911', title: 'Chinese Republic', description: 'Fall of Qing Dynasty.' },
    { year: '1949', title: 'PRC Founded', description: 'Mao establishes Communist China.' },
    { year: '1980s', title: 'Economic Boom', description: 'Asian Tigers rise.' },
];

export default function OrientalHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏯 Oriental History</Title>
                <Subtitle>The rich histories of China, Japan, Korea, and East Asia.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Chinese Dynasties" year="2100 BCE - 1912 CE" description="World's oldest continuous civilization." inventor="Various" />
                <TechnologyCard title="Confucius" year="551 BCE" description="Chinese philosophy founder." inventor="China" />
                <TechnologyCard title="Silk Road" year="130 BCE" description="Trade route connecting East and West." inventor="Han Dynasty" />
                <TechnologyCard title="Imperial Japan" year="660 BCE - 1945" description="Island nation's rise." inventor="Various Emperors" />
                <TechnologyCard title="Korean Kingdoms" year="57 BCE - 1897" description="Three Kingdoms and Joseon." inventor="Korea" />
                <TechnologyCard title="Meiji Restoration" year="1868" description="Japan's rapid modernization." inventor="Emperor Meiji" />
                <TechnologyCard title="Communist China" year="1949" description="People's Republic established." inventor="Mao Zedong" />
                <TechnologyCard title="Asian Tigers" year="1960s-1990s" description="Economic miracles of East Asia." inventor="South Korea, Taiwan, etc." />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Oriental History" />
            <Timeline events={timelineEvents} title="Oriental History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Oriental History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Oriental History" images={[]} />
        </PageContainer>
    );
}
