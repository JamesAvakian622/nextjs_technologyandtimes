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
    { year: '1609', title: 'Galileo', description: 'First telescopic observations.' },
    { year: '1687', title: 'Principia', description: 'Newton explains gravity.' },
    { year: '1916', title: 'General Relativity', description: 'Einstein redefines space-time.' },
    { year: '1990', title: 'Hubble Telescope', description: 'Deep space observation.' },
    { year: '2021', title: 'JWST', description: 'New era of astronomy.' },
];

export default function AstronomyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>✨ Astronomy</Title>
                <Subtitle>The study of celestial objects and phenomena beyond Earth's atmosphere.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Sun" year="4.6B BCE" description="Our star at the center." inventor="Nature" />
                <TechnologyCard title="Moon" year="4.5B BCE" description="Earth's natural satellite." inventor="Nature" />
                <TechnologyCard title="Planets" year="Present" description="8 planets in our solar system." inventor="Nature" />
                <TechnologyCard title="Black Holes" year="Theory 1915" description="Gravity's ultimate objects." inventor="Einstein Theory" />
                <TechnologyCard title="Galaxies" year="1920s" description="Island universes discovered." inventor="Edwin Hubble" />
                <TechnologyCard title="Exoplanets" year="1992" description="Planets beyond our solar system." inventor="Various" />
                <TechnologyCard title="Dark Matter" year="1930s" description="Invisible mass in universe." inventor="Fritz Zwicky" />
                <TechnologyCard title="Big Bang" year="Theory 1927" description="Origin of the universe." inventor="Georges Lemaître" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Astronomy" />
            <Timeline events={timelineEvents} title="Astronomy Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Astronomy" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Astronomy" images={[]} />
        </PageContainer>
    );
}
