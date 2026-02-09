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
    { year: '79 CE', title: 'Pompeii', description: 'Vesuvius eruption.' },
    { year: '1815', title: 'Tambora', description: 'Largest modern eruption.' },
    { year: '1883', title: 'Krakatoa', description: 'Massive explosion.' },
    { year: '1980', title: 'Mt. St. Helens', description: 'US eruption.' },
    { year: '2010', title: 'Eyjafjallajökull', description: 'Iceland disruption.' },
];

export default function VolcanoesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌋 Volcanoes</Title>
                <Subtitle>Earths powerful geological features that shape landscapes and climate.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Shield Volcanoes" year="Ancient" description="Hawaii type." inventor="Geology" />
                <TechnologyCard title="Stratovolcanoes" year="Ancient" description="Mt. Fuji type." inventor="Geology" />
                <TechnologyCard title="Ring of Fire" year="Ancient" description="Pacific volcanic belt." inventor="Plate Tectonics" />
                <TechnologyCard title="Kilauea" year="Active" description="Most active volcano." inventor="Hawaii" />
                <TechnologyCard title="Yellowstone" year="Ancient" description="Supervolcano." inventor="Geology" />
                <TechnologyCard title="Lava Types" year="Study" description="Pahoehoe and Aa." inventor="Volcanology" />
                <TechnologyCard title="Volcanic Monitoring" year="1900s" description="Eruption prediction." inventor="USGS" />
                <TechnologyCard title="Geothermal Energy" year="1904" description="Power from heat." inventor="Italy" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Volcanoes" />
            <Timeline events={timelineEvents} title="Volcano Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Volcanoes" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Volcanoes" images={[]} />
        </PageContainer>
    );
}
