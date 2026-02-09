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
    { year: '1665', title: 'Cells Discovered', description: 'Robert Hooke sees cells.' },
    { year: '1859', title: 'Evolution', description: 'Darwin publishes Origin.' },
    { year: '1953', title: 'DNA Structure', description: 'Double helix revealed.' },
    { year: '1996', title: 'Dolly the Sheep', description: 'First cloned mammal.' },
    { year: '2020', title: 'CRISPR', description: 'Gene editing revolution.' },
];

export default function BiologyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🧬 Biology</Title>
                <Subtitle>The science of life, from the smallest cells to entire ecosystems.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Cell Theory" year="1839" description="All life is made of cells." inventor="Schleiden & Schwann" />
                <TechnologyCard title="Evolution" year="1859" description="Natural selection theory." inventor="Charles Darwin" />
                <TechnologyCard title="Genetics" year="1866" description="Laws of inheritance." inventor="Gregor Mendel" />
                <TechnologyCard title="DNA Discovery" year="1953" description="Structure of genetic code." inventor="Watson & Crick" />
                <TechnologyCard title="Ecology" year="1900s" description="Study of ecosystems." inventor="Various" />
                <TechnologyCard title="Human Genome" year="2003" description="Complete human DNA map." inventor="International Team" />
                <TechnologyCard title="CRISPR" year="2012" description="Gene editing technology." inventor="Doudna & Charpentier" />
                <TechnologyCard title="Synthetic Biology" year="2010s" description="Engineering life." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Biology" />
            <Timeline events={timelineEvents} title="Biology Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Biology" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Biology" images={[]} />
        </PageContainer>
    );
}
