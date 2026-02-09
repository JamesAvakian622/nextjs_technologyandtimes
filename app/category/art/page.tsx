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
    { year: '30000 BCE', title: 'Cave Art', description: 'First visual expression.' },
    { year: '1503', title: 'Mona Lisa', description: 'Da Vinci masterpiece.' },
    { year: '1907', title: 'Cubism', description: 'Picasso transforms art.' },
    { year: '1960s', title: 'Pop Art', description: 'Warhol leads movement.' },
    { year: '2021', title: 'NFT Art', description: 'Digital art revolution.' },
];

export default function ArtPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎨 Art & Visual Arts</Title>
                <Subtitle>From cave paintings to digital masterpieces, the visual expression of humanity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Renaissance Art" year="1400-1600" description="Rebirth of classical art." inventor="Da Vinci, Michelangelo" />
                <TechnologyCard title="Impressionism" year="1860s" description="Light and color revolution." inventor="Monet, Renoir" />
                <TechnologyCard title="Cubism" year="1907" description="Abstract geometric art." inventor="Picasso, Braque" />
                <TechnologyCard title="Surrealism" year="1920s" description="Dreams and subconscious." inventor="Dalí, Magritte" />
                <TechnologyCard title="Pop Art" year="1950s" description="Mass culture as art." inventor="Warhol, Lichtenstein" />
                <TechnologyCard title="Street Art" year="1970s" description="Urban artistic expression." inventor="Basquiat, Banksy" />
                <TechnologyCard title="Digital Art" year="1990s" description="Computer-generated artwork." inventor="Various" />
                <TechnologyCard title="NFT Art" year="2021" description="Blockchain-verified digital art." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Art History" />
            <Timeline events={timelineEvents} title="Art Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Art" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Art" images={[]} />
        </PageContainer>
    );
}
