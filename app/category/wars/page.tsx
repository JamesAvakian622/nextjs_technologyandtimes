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
    { year: '431 BCE', title: 'Peloponnesian War', description: 'Greek city-states conflict.' },
    { year: '1337', title: 'Hundred Years War', description: 'England vs France.' },
    { year: '1861', title: 'American Civil War', description: 'Union vs Confederacy.' },
    { year: '1914', title: 'World War I', description: 'The Great War.' },
    { year: '1939', title: 'World War II', description: 'Global conflict.' },
];

export default function WarsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚔️ Wars & Conflicts</Title>
                <Subtitle>Major wars and conflicts that have shaped the course of human history.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Peloponnesian War" year="431-404 BCE" description="Conflict between Athens and Sparta." inventor="Greek City-States" />
                <TechnologyCard title="Punic Wars" year="264-146 BCE" description="Rome vs Carthage for Mediterranean control." inventor="Rome/Carthage" />
                <TechnologyCard title="Crusades" year="1096-1291" description="Religious wars for the Holy Land." inventor="European Kingdoms" />
                <TechnologyCard title="American Revolution" year="1775-1783" description="Colonial independence from Britain." inventor="Founding Fathers" />
                <TechnologyCard title="American Civil War" year="1861-1865" description="Union vs Confederacy." inventor="Abraham Lincoln" />
                <TechnologyCard title="World War I" year="1914-1918" description="The Great War that reshaped Europe." inventor="Allied/Central Powers" />
                <TechnologyCard title="World War II" year="1939-1945" description="Global conflict against fascism." inventor="Allied/Axis Powers" />
                <TechnologyCard title="Cold War" year="1947-1991" description="U.S. vs Soviet Union ideological conflict." inventor="USA/USSR" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Wars History" />
            <Timeline events={timelineEvents} title="Wars Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Wars" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Wars" images={[]} />
        </PageContainer>
    );
}
