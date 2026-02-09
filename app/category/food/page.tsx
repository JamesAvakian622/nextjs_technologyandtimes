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
    { year: '10000 BCE', title: 'Agriculture Begins', description: 'Farming transforms humanity.' },
    { year: '1850s', title: 'Industrial Food', description: 'Mass production of food.' },
    { year: '1906', title: 'Pure Food Act', description: 'FDA created in US.' },
    { year: '1954', title: 'Fast Food', description: 'McDonald\'s franchise model.' },
    { year: '2000s', title: 'Farm to Table', description: 'Local food movement grows.' },
];

export default function FoodPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🍔 Food & Agriculture</Title>
                <Subtitle>The history of farming, cuisine, and how we feed the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Agriculture" year="10000 BCE" description="Farming revolution begins." inventor="Early Humans" />
                <TechnologyCard title="Irrigation" year="6000 BCE" description="Water management for crops." inventor="Mesopotamia" />
                <TechnologyCard title="Pasteurization" year="1864" description="Made milk safe to drink." inventor="Louis Pasteur" />
                <TechnologyCard title="Refrigeration" year="1876" description="Preserved food for transport." inventor="Carl von Linde" />
                <TechnologyCard title="McDonald's" year="1940" description="Fast food restaurant chain." inventor="McDonald Brothers" />
                <TechnologyCard title="Green Revolution" year="1960s" description="High-yield crop varieties." inventor="Norman Borlaug" />
                <TechnologyCard title="Organic Movement" year="1970s" description="Chemical-free farming." inventor="Various Farmers" />
                <TechnologyCard title="GMO Foods" year="1994" description="Genetically modified crops." inventor="Flavr Savr Tomato" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Food History" />
            <Timeline events={timelineEvents} title="Food Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Food" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Food" images={[]} />
        </PageContainer>
    );
}
