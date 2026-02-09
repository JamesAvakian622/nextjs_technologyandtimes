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
    { year: '5000 BCE', title: 'Ancient Cooking', description: 'First cuisines develop.' },
    { year: '1765', title: 'First Restaurant', description: 'Paris opens first.' },
    { year: '1920s', title: 'Fast Food', description: 'White Castle begins.' },
    { year: '1940s', title: 'McDonald\'s', description: 'Fast food revolution.' },
    { year: '2010s', title: 'Food Delivery', description: 'Apps transform dining.' },
];

export default function CuisinePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🍽️ Cuisine & Cooking</Title>
                <Subtitle>The culinary arts and food traditions that nourish humanity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="French Cuisine" year="1800s" description="Classical haute cuisine." inventor="France" />
                <TechnologyCard title="Italian Cuisine" year="Ancient" description="Mediterranean flavors." inventor="Italy" />
                <TechnologyCard title="Japanese Cuisine" year="Ancient" description="Sushi and umami." inventor="Japan" />
                <TechnologyCard title="Chinese Cuisine" year="Ancient" description="World's most diverse." inventor="China" />
                <TechnologyCard title="Indian Cuisine" year="Ancient" description="Spices and curries." inventor="India" />
                <TechnologyCard title="Mexican Cuisine" year="Ancient" description="Aztec and Spanish fusion." inventor="Mexico" />
                <TechnologyCard title="Michelin Stars" year="1926" description="Restaurant rating system." inventor="Michelin Guide" />
                <TechnologyCard title="Molecular Gastronomy" year="1988" description="Science meets cuisine." inventor="Ferran Adrià" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Cuisine" />
            <Timeline events={timelineEvents} title="Cuisine Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cuisine" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cuisine" images={[]} />
        </PageContainer>
    );
}
