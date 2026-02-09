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
    { year: '508M BCE', title: 'Cambrian Explosion', description: 'Fish ancestors evolve.' },
    { year: '400M BCE', title: 'Jawed Fish', description: 'Sharks and rays evolve.' },
    { year: '1700s', title: 'Fish Science', description: 'Ichthyology develops.' },
    { year: '1900s', title: 'Commercial Fishing', description: 'Industrial fishing begins.' },
    { year: '2020s', title: 'Overfishing Crisis', description: 'Conservation efforts grow.' },
];

export default function FishPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐟 Fish</Title>
                <Subtitle>Aquatic vertebrates that breathe through gills and live in water.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Great White Shark" year="Present" description="Apex ocean predator." inventor="Nature" />
                <TechnologyCard title="Salmon" year="Present" description="Famous for upstream migration." inventor="Nature" />
                <TechnologyCard title="Clownfish" year="Present" description="Lives among sea anemones." inventor="Nature" />
                <TechnologyCard title="Tuna" year="Present" description="Fast, powerful swimmers." inventor="Nature" />
                <TechnologyCard title="Seahorse" year="Present" description="Unique fish where males carry young." inventor="Nature" />
                <TechnologyCard title="Pufferfish" year="Present" description="Inflates when threatened." inventor="Nature" />
                <TechnologyCard title="Manta Ray" year="Present" description="Graceful filter feeders." inventor="Nature" />
                <TechnologyCard title="Anglerfish" year="Present" description="Deep sea fish with bioluminescent lure." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Fish" />
            <Timeline events={timelineEvents} title="Fish Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Fish" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Fish" images={[]} />
        </PageContainer>
    );
}
