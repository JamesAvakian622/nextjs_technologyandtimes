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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800', title: 'Dog', description: 'Loyal companion' },
    { url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800', title: 'Cat', description: 'Independent feline' },
    { url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800', title: 'Golden Retriever', description: 'Family pet' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=1200', title: 'Beloved Pets', description: 'Family companions' },
    { url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200', title: 'Cats & Dogs', description: 'Most popular pets worldwide' },
];

const timelineEvents = [
    { year: '15,000 BC', title: 'Dogs Domesticated', description: 'First animal companions.' },
    { year: '7500 BC', title: 'Cats Domesticated', description: 'Near East grain storage protection.' },
    { year: '3000 BC', title: 'Horses', description: 'Transportation and work animals.' },
    { year: '1900s', title: 'Pet Industry', description: 'Commercial pet food developed.' },
    { year: 'Today', title: 'Pet Tech', description: 'Smart feeders, GPS trackers, pet cameras.' },
];

export default function PetsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐕 Pets</Title>
                <Subtitle>Our beloved animal companions, from loyal dogs to independent cats and beyond.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Dogs" year="15,000+ years" description="Man's best friend, 340+ breeds worldwide." inventor="Domesticated Worldwide" />
                <TechnologyCard title="Cats" year="10,000+ years" description="Independent companions, 70+ breeds." inventor="Domesticated Near East" />
                <TechnologyCard title="Fish" year="Ancient" description="Tropical, goldfish, bettas popular as pets." inventor="Aquariums Worldwide" />
                <TechnologyCard title="Birds" year="4,000+ years" description="Parrots, parakeets, canaries as companions." inventor="Ancient Egypt" />
                <TechnologyCard title="Hamsters" year="1930s" description="Syrian Golden Hamster became popular pet." inventor="Domesticated Syria" />
                <TechnologyCard title="Rabbits" year="Middle Ages" description="Fluffy companions, 50+ breeds." inventor="Domesticated Europe" />
                <TechnologyCard title="Guinea Pigs" year="3000 BC" description="Social rodents from South America." inventor="Andes Mountains" />
                <TechnologyCard title="Ferrets" year="2500+ years" description="Playful mustelids, require special care." inventor="Domesticated Europe" />
            </Grid>
            <YouTubeEmbed videoId="xfbXwpmAhJo" title="Amazing Pets Compilation" />
            <Timeline events={timelineEvents} title="Pet History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Pets" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Pets" images={carouselImages} />
        </PageContainer>
    );
}
