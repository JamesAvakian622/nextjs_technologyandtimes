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
    { year: '230M BCE', title: 'First Dinosaurs', description: 'Dinosaurs appear on Earth.' },
    { year: '65M BCE', title: 'Mass Extinction', description: 'Non-avian dinosaurs die.' },
    { year: '1824', title: 'First Named', description: 'Megalosaurus named.' },
    { year: '1993', title: 'Jurassic Park', description: 'Pop culture phenomenon.' },
    { year: '2020s', title: 'New Discoveries', description: 'Feathered dinosaurs found.' },
];

export default function DinosaurPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦕 Dinosaurs</Title>
                <Subtitle>The ancient reptiles that dominated Earth for over 160 million years.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Tyrannosaurus Rex" year="68M BCE" description="King of the dinosaurs." inventor="Nature" />
                <TechnologyCard title="Velociraptor" year="75M BCE" description="Feathered pack hunter." inventor="Nature" />
                <TechnologyCard title="Triceratops" year="68M BCE" description="Three-horned herbivore." inventor="Nature" />
                <TechnologyCard title="Brachiosaurus" year="154M BCE" description="Towering long-necked giant." inventor="Nature" />
                <TechnologyCard title="Stegosaurus" year="155M BCE" description="Plated dinosaur." inventor="Nature" />
                <TechnologyCard title="Pteranodon" year="86M BCE" description="Flying reptile (pterosaur)." inventor="Nature" />
                <TechnologyCard title="Spinosaurus" year="97M BCE" description="Largest carnivorous dinosaur." inventor="Nature" />
                <TechnologyCard title="Archaeopteryx" year="150M BCE" description="Link between dinosaurs and birds." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Dinosaurs" />
            <Timeline events={timelineEvents} title="Dinosaur Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Dinosaurs" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Dinosaurs" images={[]} />
        </PageContainer>
    );
}
