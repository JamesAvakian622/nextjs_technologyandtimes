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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Crocodile', description: 'Ancient reptile' },
    { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800', title: 'Turtle', description: 'Shelled reptile' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Reptiles', description: 'Cold-blooded survivors' },
];

const timelineEvents = [
    { year: '320M BC', title: 'First Reptiles', description: 'Reptiles evolve from amphibians.' },
    { year: '252M BC', title: 'Mesozoic Era', description: 'Age of reptiles begins.' },
    { year: '66M BC', title: 'Extinction', description: 'Dinosaurs go extinct, some reptiles survive.' },
    { year: 'Present', title: 'Conservation', description: 'Many species threatened.' },
];

export default function ReptilesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦎 Reptiles</Title>
                <Subtitle>Cold-blooded vertebrates with scales - from tiny geckos to massive crocodiles.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Saltwater Crocodile" year="Crocodylus porosus" description="Largest living reptile, up to 20+ feet." inventor="Australia/Asia" />
                <TechnologyCard title="Komodo Dragon" year="Varanus komodoensis" description="Largest lizard, venomous bite." inventor="Indonesia" />
                <TechnologyCard title="Green Sea Turtle" year="Chelonia mydas" description="Ancient mariner, up to 5 feet long." inventor="Oceans" />
                <TechnologyCard title="King Cobra" year="Ophiophagus hannah" description="Longest venomous snake, 18+ feet." inventor="Asia" />
                <TechnologyCard title="Galápagos Tortoise" year="Chelonoidis nigra" description="Can live 150+ years." inventor="Galápagos Islands" />
                <TechnologyCard title="Chameleon" year="Chamaeleonidae" description="Color-changing lizards with 360° vision." inventor="Africa/Madagascar" />
                <TechnologyCard title="Python" year="Pythonidae" description="Non-venomous constrictors, some 20+ feet." inventor="Africa/Asia/Australia" />
                <TechnologyCard title="Alligator" year="Alligator" description="American and Chinese species." inventor="Americas/China" />
            </Grid>
            <YouTubeEmbed videoId="4x_SMH-FPiI" title="Reptiles Documentary" />
            <Timeline events={timelineEvents} title="Reptile Evolution" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Reptiles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Reptiles" images={carouselImages} />
        </PageContainer>
    );
}
