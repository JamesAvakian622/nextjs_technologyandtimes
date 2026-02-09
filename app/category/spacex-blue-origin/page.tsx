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
    { year: '2002', title: 'SpaceX Founded', description: 'Elon Musk starts rocket company.' },
    { year: '2010', title: 'Falcon 9', description: 'First successful SpaceX launch.' },
    { year: '2015', title: 'First Landing', description: 'Rocket lands vertically.' },
    { year: '2020', title: 'Crew Dragon', description: 'First commercial crew to ISS.' },
    { year: '2021', title: 'Starship', description: 'Super heavy rocket tests begin.' },
];

export default function SpaceXPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🛰️ SpaceX & Blue Origin</Title>
                <Subtitle>Private space companies pioneering commercial space exploration.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="SpaceX Founded" year="2002" description="Private space exploration company." inventor="Elon Musk" />
                <TechnologyCard title="Blue Origin" year="2000" description="New Shepard suborbital vehicle." inventor="Jeff Bezos" />
                <TechnologyCard title="Falcon 9" year="2010" description="Reusable rocket technology." inventor="SpaceX" />
                <TechnologyCard title="Dragon Capsule" year="2012" description="First private spacecraft to ISS." inventor="SpaceX" />
                <TechnologyCard title="Falcon Heavy" year="2018" description="Most powerful operational rocket." inventor="SpaceX" />
                <TechnologyCard title="Crew Dragon" year="2020" description="First commercial crew to ISS." inventor="SpaceX" />
                <TechnologyCard title="Starlink" year="2019" description="Satellite internet constellation." inventor="SpaceX" />
                <TechnologyCard title="Starship" year="2023" description="Fully reusable super heavy rocket." inventor="SpaceX" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="SpaceX History" />
            <Timeline events={timelineEvents} title="Commercial Space Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="SpaceX" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="SpaceX" images={[]} />
        </PageContainer>
    );
}
