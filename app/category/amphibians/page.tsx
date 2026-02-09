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
    { year: '370M BCE', title: 'First Amphibians', description: 'Vertebrates leave water.' },
    { year: '200M BCE', title: 'Frog Evolution', description: 'Modern frogs evolve.' },
    { year: '1758', title: 'Classification', description: 'Linnaeus classifies amphibians.' },
    { year: '1990s', title: 'Decline Noticed', description: 'Global amphibian crisis.' },
    { year: '2020s', title: 'Conservation', description: 'Protection efforts grow.' },
];

export default function AmphibiansPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐸 Amphibians</Title>
                <Subtitle>Cold-blooded vertebrates that live dual lives in water and on land.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Frogs" year="Present" description="Most diverse amphibian group." inventor="Nature" />
                <TechnologyCard title="Toads" year="Present" description="Dry-skinned frog relatives." inventor="Nature" />
                <TechnologyCard title="Salamanders" year="Present" description="Tailed amphibians." inventor="Nature" />
                <TechnologyCard title="Newts" year="Present" description="Aquatic salamanders." inventor="Nature" />
                <TechnologyCard title="Caecilians" year="Present" description="Limbless amphibians." inventor="Nature" />
                <TechnologyCard title="Poison Dart Frogs" year="Present" description="Colorful toxic species." inventor="Nature" />
                <TechnologyCard title="Giant Salamander" year="Present" description="Largest living amphibian." inventor="Nature" />
                <TechnologyCard title="Axolotl" year="Present" description="Mexican salamander that stays aquatic." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Amphibians" />
            <Timeline events={timelineEvents} title="Amphibian Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Amphibians" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Amphibians" images={[]} />
        </PageContainer>
    );
}
