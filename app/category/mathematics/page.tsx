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
    { year: '300 BCE', title: 'Euclid', description: 'Elements of geometry.' },
    { year: '1600s', title: 'Calculus', description: 'Newton & Leibniz.' },
    { year: '1900', title: 'Hilbert Problems', description: 'Grand challenges set.' },
    { year: '1994', title: 'Fermat\'s Last', description: 'Andrew Wiles proves it.' },
    { year: '2003', title: 'Poincaré', description: 'Perelman solves conjecture.' },
];

export default function MathematicsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🔢 Mathematics</Title>
                <Subtitle>The language of the universe, from basic arithmetic to abstract theories.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Zero" year="458" description="Placeholder becomes number." inventor="Indian Mathematicians" />
                <TechnologyCard title="Algebra" year="820" description="Al-Khwarizmi develops algebra." inventor="Al-Khwarizmi" />
                <TechnologyCard title="Calculus" year="1666" description="Mathematics of change." inventor="Newton & Leibniz" />
                <TechnologyCard title="Probability" year="1654" description="Mathematics of chance." inventor="Pascal & Fermat" />
                <TechnologyCard title="Set Theory" year="1874" description="Foundation of modern math." inventor="Georg Cantor" />
                <TechnologyCard title="Relativity Math" year="1915" description="Tensor calculus for physics." inventor="Einstein, Grossmann" />
                <TechnologyCard title="Game Theory" year="1944" description="Mathematical strategy." inventor="von Neumann, Morgenstern" />
                <TechnologyCard title="Cryptography" year="1970s" description="Mathematical security." inventor="RSA & Others" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Mathematics" />
            <Timeline events={timelineEvents} title="Math Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Mathematics" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Mathematics" images={[]} />
        </PageContainer>
    );
}
