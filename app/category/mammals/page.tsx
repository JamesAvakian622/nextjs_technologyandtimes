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
    { year: '220M BCE', title: 'First Mammals', description: 'Early mammals evolve.' },
    { year: '66M BCE', title: 'Mammal Dominance', description: 'Mammals survive extinction.' },
    { year: '6M BCE', title: 'Great Apes', description: 'Human ancestors diverge.' },
    { year: '1758', title: 'Linnaeus', description: 'Classification system created.' },
    { year: '1859', title: 'Darwin', description: 'Evolution theory published.' },
];

export default function MammalsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦁 Mammals</Title>
                <Subtitle>Warm-blooded vertebrates that nurse their young with milk.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="African Elephant" year="Present" description="Largest land mammal on Earth." inventor="Nature" />
                <TechnologyCard title="Blue Whale" year="Present" description="Largest animal ever to exist." inventor="Nature" />
                <TechnologyCard title="Lion" year="Present" description="King of the African savanna." inventor="Nature" />
                <TechnologyCard title="Tiger" year="Present" description="Largest wild cat species." inventor="Nature" />
                <TechnologyCard title="Great Apes" year="Present" description="Our closest living relatives." inventor="Evolution" />
                <TechnologyCard title="Dolphins" year="Present" description="Highly intelligent marine mammals." inventor="Nature" />
                <TechnologyCard title="Bats" year="Present" description="Only mammals capable of sustained flight." inventor="Nature" />
                <TechnologyCard title="Platypus" year="Present" description="Egg-laying mammal from Australia." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Mammals" />
            <Timeline events={timelineEvents} title="Mammal Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Mammals" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Mammals" images={[]} />
        </PageContainer>
    );
}
