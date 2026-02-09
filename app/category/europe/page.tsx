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
    { year: '27 BCE', title: 'Roman Empire', description: 'Europe united under Rome.' },
    { year: '1215', title: 'Magna Carta', description: 'First constitution.' },
    { year: '1789', title: 'French Revolution', description: 'Democracy spreads.' },
    { year: '1945', title: 'WWII Ends', description: 'Europe in ruins.' },
    { year: '1993', title: 'EU Created', description: 'European unity.' },
];

export default function EuropePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏰 Europe</Title>
                <Subtitle>The seat of Western civilization, art, and the Age of Enlightenment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="United Kingdom" year="Present" description="Island nation with global influence." inventor="British Isles" />
                <TechnologyCard title="France" year="Present" description="Art, culture, and cuisine." inventor="Gaul/Frank Origin" />
                <TechnologyCard title="Germany" year="Present" description="Engineering and philosophy." inventor="Germanic Tribes" />
                <TechnologyCard title="Italy" year="Present" description="Heart of the Roman Empire." inventor="Roman Origin" />
                <TechnologyCard title="Eiffel Tower" year="1889" description="Paris landmark." inventor="Gustave Eiffel" />
                <TechnologyCard title="Colosseum" year="80 CE" description="Roman amphitheater." inventor="Roman Empire" />
                <TechnologyCard title="Big Ben" year="1859" description="London's iconic clock tower." inventor="UK" />
                <TechnologyCard title="European Union" year="1993" description="Political and economic union." inventor="Member States" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Europe" />
            <Timeline events={timelineEvents} title="European Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Europe" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Europe" images={[]} />
        </PageContainer>
    );
}
