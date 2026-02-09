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
    { year: '10000 BCE', title: 'First Settlers', description: 'Indigenous civilizations.' },
    { year: '1532', title: 'Spanish Conquest', description: 'Inca Empire falls.' },
    { year: '1822', title: 'Brazilian Independence', description: 'From Portugal.' },
    { year: '2000s', title: 'Economic Growth', description: 'BRICS nation rises.' },
    { year: '2014', title: 'World Cup', description: 'Global spotlight on Brazil.' },
];

export default function SouthAmericaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌴 South America</Title>
                <Subtitle>From the Amazon rainforest to the Andes mountains, a continent of diversity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Brazil" year="Present" description="World's fifth largest country." inventor="Portuguese Colony" />
                <TechnologyCard title="Argentina" year="Present" description="European culture in South America." inventor="Spanish Colony" />
                <TechnologyCard title="Peru" year="Present" description="Home of the Inca Empire." inventor="Ancient Civilizations" />
                <TechnologyCard title="Amazon Rainforest" year="Present" description="World's largest rainforest." inventor="Nature" />
                <TechnologyCard title="Machu Picchu" year="1450" description="Inca citadel in the Andes." inventor="Inca Empire" />
                <TechnologyCard title="Andes Mountains" year="Present" description="World's longest mountain range." inventor="Nature" />
                <TechnologyCard title="Iguazu Falls" year="Present" description="Spectacular waterfall system." inventor="Nature" />
                <TechnologyCard title="Patagonia" year="Present" description="Wilderness at the end of the world." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="South America" />
            <Timeline events={timelineEvents} title="South American Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="South America" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="South America" images={[]} />
        </PageContainer>
    );
}
