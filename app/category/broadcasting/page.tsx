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
    { year: '1920', title: 'Radio Age', description: 'Commercial radio begins.' },
    { year: '1941', title: 'TV Broadcasting', description: 'Commercial TV launches.' },
    { year: '1980', title: 'CNN', description: '24-hour news begins.' },
    { year: '2005', title: 'YouTube', description: 'Video streaming.' },
    { year: '2020s', title: 'Streaming Wars', description: 'Digital media dominates.' },
];

export default function BroadcastingPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📡 Broadcasting & Media</Title>
                <Subtitle>The evolution of radio, television, and digital broadcasting.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="NBC" year="1926" description="First major network." inventor="RCA" />
                <TechnologyCard title="CBS" year="1927" description="Eye network." inventor="William Paley" />
                <TechnologyCard title="ABC" year="1943" description="American Broadcasting." inventor="Edward Noble" />
                <TechnologyCard title="CNN" year="1980" description="24-hour news pioneer." inventor="Ted Turner" />
                <TechnologyCard title="Fox News" year="1996" description="Conservative news." inventor="Rupert Murdoch" />
                <TechnologyCard title="Netflix Streaming" year="2007" description="Streaming pioneer." inventor="Reed Hastings" />
                <TechnologyCard title="Disney+" year="2019" description="Entertainment streaming." inventor="Disney" />
                <TechnologyCard title="Podcasting" year="2004" description="Audio on demand." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Broadcasting" />
            <Timeline events={timelineEvents} title="Broadcasting Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Broadcasting" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Broadcasting" images={[]} />
        </PageContainer>
    );
}
