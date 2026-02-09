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
    { url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800', title: 'Piano', description: 'Grand piano' },
    { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800', title: 'Guitar', description: 'Acoustic guitar' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200', title: 'Musical Instruments', description: 'Tools of expression' },
];

const timelineEvents = [
    { year: '35000 BCE', title: 'First Flutes', description: 'Bone flutes discovered.' },
    { year: '1700s', title: 'Piano Invented', description: 'Cristofori creates piano.' },
    { year: '1931', title: 'Electric Guitar', description: 'Rickenbacker creates electric guitar.' },
    { year: '1983', title: 'MIDI Standard', description: 'Digital instrument communication.' },
];

export default function MusicalInstrumentsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎹 Musical Instruments</Title>
                <Subtitle>From ancient drums to digital synthesizers, instruments have shaped human culture.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Piano" year="1700" description="The king of instruments with 88 keys." inventor="Bartolomeo Cristofori" />
                <TechnologyCard title="Violin" year="1550s" description="Perfected in Cremona, Italy." inventor="Andrea Amati" />
                <TechnologyCard title="Electric Guitar" year="1931" description="Amplified sound changed music forever." inventor="Rickenbacker" />
                <TechnologyCard title="Synthesizer" year="1964" description="Moog synthesizer creates electronic music." inventor="Robert Moog" />
                <TechnologyCard title="Drum Kit" year="1918" description="Modern drum set configuration." inventor="Ludwig" />
                <TechnologyCard title="MIDI" year="1983" description="Digital interface for instruments." inventor="Dave Smith" />
                <TechnologyCard title="Autotune" year="1997" description="Pitch correction technology." inventor="Andy Hildebrand" />
                <TechnologyCard title="Digital Piano" year="1980s" description="Electronic alternatives to acoustic pianos." inventor="Yamaha, Roland" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Musical Instruments History" />
            <Timeline events={timelineEvents} title="Musical Instruments Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Musical Instruments" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Musical Instruments" images={carouselImages} />
        </PageContainer>
    );
}
