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
    { year: '4.5B BCE', title: 'Earth Forms', description: 'Planet formation.' },
    { year: '3.8B BCE', title: 'First Life', description: 'Life begins.' },
    { year: '200M BCE', title: 'Pangaea Splits', description: 'Continents separate.' },
    { year: '1912', title: 'Continental Drift', description: 'Wegener theory.' },
    { year: '1960s', title: 'Plate Tectonics', description: 'Modern geology.' },
];

export default function EarthPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌍 The Earth</Title>
                <Subtitle>Our home planet - its geology, atmosphere, and natural systems.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Plate Tectonics" year="1960s" description="Moving continents." inventor="Various Scientists" />
                <TechnologyCard title="Atmosphere" year="Ancient" description="Protective gases." inventor="Nature" />
                <TechnologyCard title="Magnetosphere" year="1600" description="Magnetic shield." inventor="William Gilbert" />
                <TechnologyCard title="Ice Ages" year="Study" description="Climate cycles." inventor="Geology" />
                <TechnologyCard title="Ring of Fire" year="Study" description="Volcanic belt." inventor="Geology" />
                <TechnologyCard title="Core Structure" year="1936" description="Inner/outer core." inventor="Inge Lehmann" />
                <TechnologyCard title="Gaia Hypothesis" year="1970s" description="Living system." inventor="James Lovelock" />
                <TechnologyCard title="Climate Science" year="1800s" description="Global systems." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="The Earth" />
            <Timeline events={timelineEvents} title="Earth Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Earth" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Earth" images={[]} />
        </PageContainer>
    );
}
