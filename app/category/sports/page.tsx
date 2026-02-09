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
    { year: '1896', title: 'First Olympics', description: 'Modern Olympics in Athens.' },
    { year: '1920', title: 'NFL Founded', description: 'American football league.' },
    { year: '1946', title: 'NBA Founded', description: 'Basketball becomes professional.' },
    { year: '1950', title: 'FIFA World Cup', description: 'First tournament in Brazil.' },
    { year: '2020', title: 'COVID Delays', description: 'Tokyo Olympics postponed.' },
];

export default function SportsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚽ Sports & Fitness</Title>
                <Subtitle>The history of athletic competition and physical fitness throughout human history.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ancient Olympics" year="776 BCE" description="Athletic competition in ancient Greece." inventor="Greece" />
                <TechnologyCard title="Modern Olympics" year="1896" description="Revival of international games." inventor="Pierre de Coubertin" />
                <TechnologyCard title="Baseball" year="1869" description="First professional team formed." inventor="Cincinnati Red Stockings" />
                <TechnologyCard title="Basketball" year="1891" description="Invented at YMCA training school." inventor="James Naismith" />
                <TechnologyCard title="American Football" year="1869" description="First college game played." inventor="Rutgers vs Princeton" />
                <TechnologyCard title="FIFA World Cup" year="1930" description="First international soccer tournament." inventor="FIFA" />
                <TechnologyCard title="Super Bowl" year="1967" description="Championship of American football." inventor="NFL" />
                <TechnologyCard title="ESPN" year="1979" description="24-hour sports television network." inventor="Bill Rasmussen" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Sports History" />
            <Timeline events={timelineEvents} title="Sports Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Sports" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Sports" images={[]} />
        </PageContainer>
    );
}
