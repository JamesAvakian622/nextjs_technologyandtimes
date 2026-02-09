import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Physics = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Laws of Physics',
        description: 'Explore the fundamental laws governing the universe',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Physics' }, { '@type': 'Person', name: 'Albert Einstein' }, { '@type': 'Person', name: 'Isaac Newton' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800', title: 'Particle', description: 'Particle physics' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800', title: 'Space', description: 'Cosmos' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800', title: 'Lab', description: 'Research' },
        { url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800', title: 'Atoms', description: 'Atomic structure' },
        { url: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800', title: 'Energy', description: 'Lightning' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=800', title: 'Light', description: 'Spectrum' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800', title: 'Stars', description: 'Astrophysics' },
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800', title: 'Science', description: 'Laboratory' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=1200', title: 'Classical', description: '1687 - Newton\'s laws of motion' },
        { url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200', title: 'Electromagnetism', description: '1860s - Maxwell\'s equations' },
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200', title: 'Relativity', description: '1905-1915 - Einstein\'s theory' },
        { url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1200', title: 'Quantum', description: '1920s - Quantum mechanics' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200', title: 'Modern', description: 'Present - Standard Model' }
    ];

    const timelineEvents = [
        { year: '1687', title: 'Newton', description: 'Laws of motion, gravity.' },
        { year: '1865', title: 'Maxwell', description: 'Electromagnetism unified.' },
        { year: '1905', title: 'Relativity', description: 'Einstein changes physics.' },
        { year: '1920s', title: 'Quantum', description: 'Atomic physics emerges.' },
        { year: '2012', title: 'Higgs', description: 'Boson confirmed at CERN.' }
    ];

    return (
        <PageContainer>
            <SEO title="Laws of Physics" description="Explore fundamental physics" keywords="physics, Newton, Einstein, quantum, relativity" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Laws of Physics</Title>
                <Subtitle>From Newton's apple to quantum mechanics, physics describes the fundamental forces and particles of our universe.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Newton's Laws" year="1687" description="Motion and universal gravitation." inventor="Isaac Newton" />
                <TechnologyCard title="Thermodynamics" year="1850s" description="Heat, energy, entropy." inventor="Various" />
                <TechnologyCard title="Electromagnetism" year="1865" description="Light as electromagnetic waves." inventor="James Maxwell" />
                <TechnologyCard title="Relativity" year="1905" description="Space, time, E=mc²." inventor="Albert Einstein" />
                <TechnologyCard title="Quantum Mechanics" year="1920s" description="Atomic and subatomic behavior." inventor="Bohr, Heisenberg" />
            </Grid>
            <YouTubeEmbed videoId="CBrsWPCp_rs" title="The Laws of Physics - Science Documentary" />
            <Timeline events={timelineEvents} title="Physics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Physics" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Physics" images={carouselImages} />
        </PageContainer>
    );
};

export default Physics;
