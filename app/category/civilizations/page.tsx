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
    { year: '3100 BCE', title: 'Egypt Unified', description: 'Ancient Egyptian civilization.' },
    { year: '776 BCE', title: 'Ancient Greece', description: 'First Olympic Games.' },
    { year: '753 BCE', title: 'Rome Founded', description: 'Roman civilization begins.' },
    { year: '1776', title: 'American Independence', description: 'United States founded.' },
    { year: '1945', title: 'United Nations', description: 'Post-war world order.' },
];

export default function CivilizationsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏛️ Ancient Civilizations</Title>
                <Subtitle>The great civilizations that shaped human history and culture.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Mesopotamia" year="3500 BCE" description="Cradle of civilization in the Fertile Crescent." inventor="Sumerians" />
                <TechnologyCard title="Ancient Egypt" year="3100 BCE" description="Pyramids, pharaohs, and hieroglyphics." inventor="Egyptian Civilization" />
                <TechnologyCard title="Indus Valley" year="3300 BCE" description="Ancient civilization in South Asia." inventor="Harappan Culture" />
                <TechnologyCard title="Ancient China" year="2070 BCE" description="Xia Dynasty begins Chinese civilization." inventor="Yu the Great" />
                <TechnologyCard title="Ancient Greece" year="800 BCE" description="Democracy, philosophy, and arts." inventor="Greek City-States" />
                <TechnologyCard title="Roman Empire" year="27 BCE" description="Empire that shaped Western civilization." inventor="Augustus Caesar" />
                <TechnologyCard title="Maya Civilization" year="2000 BCE" description="Mesoamerican civilization and astronomy." inventor="Maya People" />
                <TechnologyCard title="Byzantine Empire" year="330 CE" description="Eastern Roman Empire continuation." inventor="Constantine I" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Ancient Civilizations" />
            <Timeline events={timelineEvents} title="Civilizations Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Civilizations" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Civilizations" images={[]} />
        </PageContainer>
    );
}
