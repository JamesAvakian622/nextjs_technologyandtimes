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
    { year: '12000 BCE', title: 'Dog Domestication', description: 'First pet animals.' },
    { year: '8000 BCE', title: 'Cat Domestication', description: 'Cats join human society.' },
    { year: '1800s', title: 'Pet Industry', description: 'Commercial pet food begins.' },
    { year: '1950s', title: 'Pet Population Boom', description: 'Pets become family members.' },
    { year: '2020s', title: 'Pet Tech', description: 'Smart pet products surge.' },
];

export default function PetsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐕 Pets</Title>
                <Subtitle>Domesticated animals that have become beloved members of human families.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Dogs" year="12000 BCE" description="Man's best friend domesticated." inventor="Early Humans" />
                <TechnologyCard title="Cats" year="8000 BCE" description="Domesticated in the Near East." inventor="Ancient Egyptians" />
                <TechnologyCard title="Goldfish" year="1000 CE" description="Ornamental fish from China." inventor="Chinese Breeders" />
                <TechnologyCard title="Parakeets" year="1800s" description="Popular pet birds." inventor="European Breeders" />
                <TechnologyCard title="Hamsters" year="1930" description="Syrian hamsters as pets." inventor="Israel Aharoni" />
                <TechnologyCard title="Guinea Pigs" year="1500s" description="Domesticated rodents from South America." inventor="Inca Civilization" />
                <TechnologyCard title="Rabbits" year="Medieval" description="Bred for fur, then as pets." inventor="French Monks" />
                <TechnologyCard title="Ferrets" year="2000 BCE" description="Domesticated for hunting." inventor="Ancient Humans" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Pets" />
            <Timeline events={timelineEvents} title="Pet Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Pets" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Pets" images={[]} />
        </PageContainer>
    );
}
