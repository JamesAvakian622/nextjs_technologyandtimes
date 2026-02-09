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
    { year: '27 BCE', title: 'Roman Empire', description: 'Augustus becomes emperor.' },
    { year: '476 CE', title: 'Fall of Rome', description: 'Western Roman Empire ends.' },
    { year: '1066', title: 'Norman Conquest', description: 'William conquers England.' },
    { year: '1789', title: 'French Revolution', description: 'Monarchy overthrown.' },
    { year: '1945', title: 'Post-War Europe', description: 'Rebuilding begins.' },
];

export default function EuropeanHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏰 European History</Title>
                <Subtitle>From ancient Rome to the European Union, the story of a continent.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Roman Empire" year="27 BCE - 476 CE" description="Foundation of European civilization." inventor="Augustus Caesar" />
                <TechnologyCard title="Medieval Period" year="500-1500 CE" description="Feudalism, castles, and knights." inventor="European Kingdoms" />
                <TechnologyCard title="Renaissance" year="14th-17th Century" description="Cultural and artistic rebirth." inventor="Italian City-States" />
                <TechnologyCard title="Reformation" year="1517" description="Protestant Christianity emerges." inventor="Martin Luther" />
                <TechnologyCard title="Age of Exploration" year="1400s-1600s" description="Europeans explore the world." inventor="Portugal, Spain" />
                <TechnologyCard title="Industrial Revolution" year="1760-1840" description="Mechanization transforms society." inventor="Britain" />
                <TechnologyCard title="World War I & II" year="1914-1945" description="Devastating conflicts reshape Europe." inventor="European Powers" />
                <TechnologyCard title="European Union" year="1993" description="Continental integration." inventor="Member States" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="European History" />
            <Timeline events={timelineEvents} title="European History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="European History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="European History" images={[]} />
        </PageContainer>
    );
}
