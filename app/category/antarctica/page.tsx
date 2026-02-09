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
    { year: '1820', title: 'Discovery', description: 'First sighting of Antarctica.' },
    { year: '1911', title: 'South Pole Race', description: 'Amundsen reaches pole.' },
    { year: '1959', title: 'Antarctic Treaty', description: 'International protection.' },
    { year: '1985', title: 'Ozone Hole', description: 'Discovery above Antarctica.' },
    { year: '2020s', title: 'Climate Research', description: 'Ice core discoveries.' },
];

export default function AntarcticaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐧 Antarctica</Title>
                <Subtitle>Earth's coldest, driest, and most mysterious continent at the bottom of the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="South Pole" year="Present" description="Geographic bottom of Earth." inventor="Nature" />
                <TechnologyCard title="Emperor Penguins" year="Present" description="Antarctica's iconic residents." inventor="Nature" />
                <TechnologyCard title="McMurdo Station" year="1956" description="Largest Antarctic base." inventor="USA" />
                <TechnologyCard title="Antarctic Ice Sheet" year="Present" description="Contains 70% of Earth's freshwater." inventor="Nature" />
                <TechnologyCard title="Ross Ice Shelf" year="Present" description="Largest ice shelf in Antarctica." inventor="Nature" />
                <TechnologyCard title="Antarctic Treaty" year="1959" description="International peace agreement." inventor="12 Nations" />
                <TechnologyCard title="Mount Erebus" year="Present" description="Southernmost active volcano." inventor="Nature" />
                <TechnologyCard title="Climate Research" year="Present" description="Ice cores reveal Earth's history." inventor="Scientists" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Antarctica" />
            <Timeline events={timelineEvents} title="Antarctic Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Antarctica" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Antarctica" images={[]} />
        </PageContainer>
    );
}
