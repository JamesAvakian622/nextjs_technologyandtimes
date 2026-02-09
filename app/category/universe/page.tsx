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
    { year: '13.8B BCE', title: 'Big Bang', description: 'Universe begins.' },
    { year: '4.6B BCE', title: 'Solar System', description: 'Our sun forms.' },
    { year: '1929', title: 'Expanding Universe', description: 'Hubble discovery.' },
    { year: '1965', title: 'CMB Discovery', description: 'Big Bang evidence.' },
    { year: '2019', title: 'Black Hole Image', description: 'First ever photograph.' },
];

export default function UniversePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌌 The Universe</Title>
                <Subtitle>The vast cosmic expanse containing all of space, time, matter, and energy.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Big Bang" year="13.8B years ago" description="Universe begins." inventor="Cosmology" />
                <TechnologyCard title="Dark Matter" year="1933" description="Invisible mass." inventor="Fritz Zwicky" />
                <TechnologyCard title="Dark Energy" year="1998" description="Accelerating expansion." inventor="Supernova Cosmology" />
                <TechnologyCard title="Black Holes" year="1916" description="Spacetime singularities." inventor="Karl Schwarzschild" />
                <TechnologyCard title="Galaxies" year="1924" description="Billions of star systems." inventor="Edwin Hubble" />
                <TechnologyCard title="Cosmic Microwave Background" year="1965" description="Big Bang radiation." inventor="Penzias & Wilson" />
                <TechnologyCard title="Multiverse Theory" year="1950s" description="Parallel universes." inventor="Hugh Everett" />
                <TechnologyCard title="Observable Universe" year="Present" description="93 billion light-years." inventor="Astronomy" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="The Universe" />
            <Timeline events={timelineEvents} title="Universe Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Universe" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Universe" images={[]} />
        </PageContainer>
    );
}
