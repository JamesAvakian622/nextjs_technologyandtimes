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
    { year: '600 BCE', title: 'Greek Philosophy', description: 'Thales begins Western philosophy.' },
    { year: '500 BCE', title: 'Confucius', description: 'Chinese philosophical tradition.' },
    { year: '400 BCE', title: 'Socrates', description: 'Socratic method develops.' },
    { year: '1600s', title: 'Enlightenment', description: 'Age of Reason begins.' },
    { year: '1900s', title: 'Modern Philosophy', description: 'Existentialism and beyond.' },
];

export default function PhilosophyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🤔 Philosophy & Thought</Title>
                <Subtitle>The great thinkers who have shaped our understanding of existence, knowledge, and ethics.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Socrates" year="470-399 BCE" description="Father of Western philosophy." inventor="Athens" />
                <TechnologyCard title="Plato" year="428-348 BCE" description="Theory of Forms, Plato's Republic." inventor="Athens" />
                <TechnologyCard title="Aristotle" year="384-322 BCE" description="Logic, ethics, and natural science." inventor="Stagira" />
                <TechnologyCard title="Confucius" year="551-479 BCE" description="Chinese ethical philosophy." inventor="China" />
                <TechnologyCard title="Buddha" year="563-483 BCE" description="Founder of Buddhism." inventor="India" />
                <TechnologyCard title="René Descartes" year="1596-1650" description="I think, therefore I am." inventor="France" />
                <TechnologyCard title="Immanuel Kant" year="1724-1804" description="Critique of Pure Reason." inventor="Germany" />
                <TechnologyCard title="Friedrich Nietzsche" year="1844-1900" description="God is dead philosophy." inventor="Germany" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Philosophy History" />
            <Timeline events={timelineEvents} title="Philosophy Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Philosophy" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Philosophy" images={[]} />
        </PageContainer>
    );
}
