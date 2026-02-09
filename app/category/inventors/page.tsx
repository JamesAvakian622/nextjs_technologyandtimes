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
    { year: 'Ancient', title: 'Archimedes', description: 'Greek mathematician.' },
    { year: '1500s', title: 'Da Vinci', description: 'Renaissance polymath.' },
    { year: '1700s', title: 'Industrial Inventors', description: 'Steam power era.' },
    { year: '1800s', title: 'Edison & Tesla', description: 'Electricity pioneers.' },
    { year: '2000s', title: 'Tech Innovators', description: 'Digital revolution.' },
];

export default function InventorsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💡 Inventors & Scientists</Title>
                <Subtitle>The brilliant minds who shaped our understanding of the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Leonardo da Vinci" year="1452-1519" description="Renaissance polymath." inventor="Italy" />
                <TechnologyCard title="Isaac Newton" year="1643-1727" description="Laws of motion." inventor="England" />
                <TechnologyCard title="Thomas Edison" year="1847-1931" description="Light bulb inventor." inventor="USA" />
                <TechnologyCard title="Nikola Tesla" year="1856-1943" description="AC electricity." inventor="Serbia/USA" />
                <TechnologyCard title="Albert Einstein" year="1879-1955" description="Theory of relativity." inventor="Germany/USA" />
                <TechnologyCard title="Marie Curie" year="1867-1934" description="Radioactivity pioneer." inventor="Poland/France" />
                <TechnologyCard title="Steve Jobs" year="1955-2011" description="Apple and iPhone." inventor="USA" />
                <TechnologyCard title="Elon Musk" year="1971-" description="SpaceX and Tesla." inventor="South Africa/USA" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Inventors & Scientists" />
            <Timeline events={timelineEvents} title="Innovators Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Inventors" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Inventors" images={[]} />
        </PageContainer>
    );
}
