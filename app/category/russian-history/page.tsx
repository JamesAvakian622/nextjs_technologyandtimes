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
    { year: '882', title: 'Kievan Rus', description: 'First Russian state.' },
    { year: '1547', title: 'Tsardom', description: 'Ivan the Terrible crowned.' },
    { year: '1917', title: 'Revolution', description: 'Bolsheviks take power.' },
    { year: '1945', title: 'Superpower', description: 'USSR at peak influence.' },
    { year: '1991', title: 'USSR Collapse', description: 'Soviet Union dissolves.' },
];

export default function RussianHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💂 Russian History</Title>
                <Subtitle>From Kievan Rus to the Russian Federation, a vast empire's story.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Kievan Rus" year="882-1240" description="First Eastern Slavic state." inventor="Rurik Dynasty" />
                <TechnologyCard title="Ivan the Terrible" year="1547-1584" description="First Tsar of Russia." inventor="Russia" />
                <TechnologyCard title="Peter the Great" year="1682-1725" description="Modernized Russia, built St. Petersburg." inventor="Russia" />
                <TechnologyCard title="Catherine the Great" year="1762-1796" description="Expanded Russian Empire." inventor="Russia" />
                <TechnologyCard title="Russian Revolution" year="1917" description="Bolsheviks seize power." inventor="Lenin" />
                <TechnologyCard title="Soviet Union" year="1922-1991" description="Communist superpower." inventor="Lenin, Stalin" />
                <TechnologyCard title="Cold War" year="1947-1991" description="Ideological conflict with West." inventor="USSR vs USA" />
                <TechnologyCard title="Russian Federation" year="1991-Present" description="Post-Soviet Russia." inventor="Boris Yeltsin" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Russian History" />
            <Timeline events={timelineEvents} title="Russian History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Russian History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Russian History" images={[]} />
        </PageContainer>
    );
}
