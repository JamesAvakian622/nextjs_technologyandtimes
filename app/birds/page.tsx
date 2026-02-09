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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Eagle', description: 'Majestic bird of prey' },
    { url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800', title: 'Owl', description: 'Nocturnal hunter' },
    { url: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800', title: 'Parrot', description: 'Colorful tropical bird' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Birds of Prey', description: 'Masters of the sky' },
    { url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200', title: 'Diversity', description: 'Over 10,000 species worldwide' },
];

const timelineEvents = [
    { year: '150M BC', title: 'Archaeopteryx', description: 'First known bird, transitional dinosaur.' },
    { year: '66M BC', title: 'Diversification', description: 'Birds diversify after dinosaur extinction.' },
    { year: '40M BC', title: 'Modern Birds', description: 'Most modern bird families appear.' },
    { year: '1758', title: 'Classification', description: 'Linnaeus classifies bird species.' },
    { year: '1903', title: 'Wright Brothers', description: 'Humans achieve powered flight.' },
    { year: 'Present', title: 'Conservation', description: '1,500 species face extinction.' },
];

export default function BirdsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦅 Birds</Title>
                <Subtitle>Feathered dinosaur descendants that conquered the skies with over 10,000 species.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bald Eagle" year="Haliaeetus leucocephalus" description="Symbol of the United States, apex predator." inventor="North America" />
                <TechnologyCard title="Emperor Penguin" year="Aptenodytes forsteri" description="Largest penguin, survives Antarctic winters." inventor="Antarctica" />
                <TechnologyCard title="Peregrine Falcon" year="Falco peregrinus" description="Fastest animal on Earth, 240+ mph dive." inventor="Worldwide" />
                <TechnologyCard title="African Grey Parrot" year="Psittacus erithacus" description="Highly intelligent, can learn 1000+ words." inventor="Africa" />
                <TechnologyCard title="Ostrich" year="Struthio camelus" description="Largest living bird, flightless, 9 ft tall." inventor="Africa" />
                <TechnologyCard title="Hummingbird" year="Trochilidae" description="Smallest birds, can fly backwards." inventor="Americas" />
                <TechnologyCard title="Great Horned Owl" year="Bubo virginianus" description="Powerful nocturnal predator with silent flight." inventor="Americas" />
                <TechnologyCard title="Flamingo" year="Phoenicopterus" description="Pink color from diet, stands on one leg." inventor="Worldwide" />
            </Grid>
            <YouTubeEmbed videoId="1LXRxDjgVmM" title="Amazing Birds Documentary" />
            <Timeline events={timelineEvents} title="Bird Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Birds" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Birds" images={carouselImages} />
        </PageContainer>
    );
}
