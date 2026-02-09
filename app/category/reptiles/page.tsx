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
    { year: '320M BCE', title: 'First Reptiles', description: 'Reptiles evolve from amphibians.' },
    { year: '230M BCE', title: 'Dinosaur Era', description: 'Dinosaurs dominate Earth.' },
    { year: '66M BCE', title: 'Mass Extinction', description: 'Non-avian dinosaurs extinct.' },
    { year: '1758', title: 'Linnaeus', description: 'Reptile classification begins.' },
    { year: '2020s', title: 'Conservation', description: 'Many species endangered.' },
];

export default function ReptilesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦎 Reptiles</Title>
                <Subtitle>Cold-blooded vertebrates with scales, including snakes, lizards, and crocodilians.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Crocodile" year="Present" description="Ancient predators, largely unchanged." inventor="Nature" />
                <TechnologyCard title="Komodo Dragon" year="Present" description="Largest living lizard species." inventor="Nature" />
                <TechnologyCard title="Python" year="Present" description="Constrictor snakes of the tropics." inventor="Nature" />
                <TechnologyCard title="Sea Turtle" year="Present" description="Ancient marine reptiles." inventor="Nature" />
                <TechnologyCard title="Chameleon" year="Present" description="Color-changing lizards." inventor="Nature" />
                <TechnologyCard title="Cobra" year="Present" description="Venomous hooded snakes." inventor="Nature" />
                <TechnologyCard title="Iguana" year="Present" description="Large herbivorous lizards." inventor="Nature" />
                <TechnologyCard title="Rattlesnake" year="Present" description="Venomous pit vipers of Americas." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Reptiles" />
            <Timeline events={timelineEvents} title="Reptile Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Reptiles" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Reptiles" images={[]} />
        </PageContainer>
    );
}
