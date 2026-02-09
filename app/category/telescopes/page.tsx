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
    { year: '1608', title: 'Telescope', description: 'First practical telescope.' },
    { year: '1668', title: 'Reflecting Telescope', description: 'Newton improves design.' },
    { year: '1990', title: 'Hubble Launch', description: 'Space telescope orbits.' },
    { year: '2009', title: 'Kepler Launch', description: 'Planet-hunting telescope.' },
    { year: '2021', title: 'JWST Launch', description: 'Webb telescope launches.' },
];

export default function TelescopesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🔭 Telescopes</Title>
                <Subtitle>Instruments that have revealed the wonders of the universe to humanity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="First Telescope" year="1608" description="Dutch invention for seeing far." inventor="Hans Lippershey" />
                <TechnologyCard title="Galilean Telescope" year="1609" description="Galileo observes Jupiter's moons." inventor="Galileo Galilei" />
                <TechnologyCard title="Newtonian Telescope" year="1668" description="Reflecting telescope design." inventor="Isaac Newton" />
                <TechnologyCard title="Hubble Space Telescope" year="1990" description="Iconic space observatory." inventor="NASA/ESA" />
                <TechnologyCard title="Keck Observatory" year="1993" description="Largest optical telescopes." inventor="Caltech" />
                <TechnologyCard title="Kepler Telescope" year="2009" description="Planet-hunting spacecraft." inventor="NASA" />
                <TechnologyCard title="Event Horizon Telescope" year="2019" description="First black hole image." inventor="International Team" />
                <TechnologyCard title="James Webb Telescope" year="2021" description="Most powerful space telescope." inventor="NASA/ESA/CSA" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Telescopes" />
            <Timeline events={timelineEvents} title="Telescope Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Telescopes" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Telescopes" images={[]} />
        </PageContainer>
    );
}
