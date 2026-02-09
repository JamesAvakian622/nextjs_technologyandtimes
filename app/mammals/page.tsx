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
    { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800', title: 'Lion', description: 'King of the jungle' },
    { url: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800', title: 'Elephant', description: 'Largest land mammal' },
    { url: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=800', title: 'Tiger', description: 'Endangered big cat' },
    { url: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800', title: 'Giraffe', description: 'Tallest land animal' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=1200', title: 'African Safari', description: 'Wildlife in their natural habitat' },
    { url: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200', title: 'Gentle Giants', description: 'Elephants in the wild' },
];

const timelineEvents = [
    { year: '65M BC', title: 'Mammal Rise', description: 'After dinosaur extinction, mammals diversify.' },
    { year: '55M BC', title: 'Primates', description: 'First primates appear.' },
    { year: '2.5M BC', title: 'Homo Genus', description: 'Early humans evolve.' },
    { year: '10,000 BC', title: 'Domestication', description: 'Dogs, cats, livestock domesticated.' },
    { year: '1758', title: 'Linnaeus', description: 'Modern taxonomy established.' },
    { year: 'Present', title: 'Conservation', description: 'Protecting endangered species.' },
];

export default function MammalsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦁 Mammals</Title>
                <Subtitle>Warm-blooded vertebrates with fur or hair, from tiny shrews to mighty whales.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="African Lion" year="Panthera leo" description="The king of the jungle, apex predator of the savanna." inventor="Africa" />
                <TechnologyCard title="African Elephant" year="Loxodonta" description="Largest land animal, highly intelligent and social." inventor="Africa" />
                <TechnologyCard title="Blue Whale" year="Balaenoptera musculus" description="Largest animal to ever exist, up to 100 feet long." inventor="Oceans" />
                <TechnologyCard title="Chimpanzee" year="Pan troglodytes" description="Our closest relative, sharing 98% of our DNA." inventor="Africa" />
                <TechnologyCard title="Gray Wolf" year="Canis lupus" description="Ancestor of domestic dogs, pack hunters." inventor="Northern Hemisphere" />
                <TechnologyCard title="Giant Panda" year="Ailuropoda melanoleuca" description="Beloved bear species native to China." inventor="China" />
                <TechnologyCard title="Bengal Tiger" year="Panthera tigris" description="Endangered big cat, fewer than 4,000 remain." inventor="Asia" />
                <TechnologyCard title="Bottlenose Dolphin" year="Tursiops truncatus" description="Highly intelligent marine mammal." inventor="Oceans" />
            </Grid>
            <YouTubeEmbed videoId="AwK3GgLw8bM" title="Amazing Mammals Documentary" />
            <Timeline events={timelineEvents} title="Mammal Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Mammals" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Mammals" images={carouselImages} />
        </PageContainer>
    );
}
