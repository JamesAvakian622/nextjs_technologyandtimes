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
    { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800', title: 'Road Bike', description: 'Professional racing bicycle' },
    { url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800', title: 'Mountain Bike', description: 'Off-road cycling' },
    { url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800', title: 'City Bike', description: 'Urban commuter' },
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'BMX', description: 'Extreme sport bicycle' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1200', title: 'Road Racing', description: 'Speed and endurance' },
    { url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1200', title: 'Mountain Biking', description: 'Adventure trails' },
    { url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1200', title: 'City Cycling', description: 'Urban transportation' },
];

const timelineEvents = [
    { year: '1817', title: 'Draisine', description: 'First two-wheeled vehicle by Karl Drais.' },
    { year: '1863', title: 'Velocipede', description: 'Pedal-powered bicycle emerges.' },
    { year: '1885', title: 'Safety Bicycle', description: 'Modern bicycle design with chain drive.' },
    { year: '1970s', title: 'Mountain Bikes', description: 'Off-road cycling takes off in California.' },
    { year: '1990s', title: 'Carbon Fiber Era', description: 'Lightweight materials revolutionize racing.' },
    { year: '2010s', title: 'E-Bikes', description: 'Electric-assisted bicycles gain popularity.' },
];

export default function BicyclesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚴 Bicycles</Title>
                <Subtitle>From penny-farthings to carbon fiber racing machines, bicycles remain humanity's most efficient form of transportation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Draisine" year="1817" description="First two-wheeled, human-propelled machine." inventor="Karl Drais" />
                <TechnologyCard title="Penny-Farthing" year="1870s" description="High-wheel bicycle for speed enthusiasts." inventor="James Starley" />
                <TechnologyCard title="Safety Bicycle" year="1885" description="Chain-driven design that became standard." inventor="John Kemp Starley" />
                <TechnologyCard title="Schwinn" year="1895" description="Iconic American bicycle manufacturer." inventor="Ignaz Schwinn" />
                <TechnologyCard title="Tour de France" year="1903" description="The world's most prestigious cycling race began." inventor="Henri Desgrange" />
                <TechnologyCard title="Mountain Bikes" year="1970s" description="Off-road cycling revolution from Marin County." inventor="Gary Fisher, Charlie Kelly" />
                <TechnologyCard title="BMX Racing" year="1970s" description="Extreme bicycle motocross sport." inventor="Scot Breithaupt" />
                <TechnologyCard title="Electric Bikes" year="2010s" description="Motor-assisted cycling for commuters." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="History of Bicycles" />
            <Timeline events={timelineEvents} title="Bicycle Evolution" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Bicycles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Bicycles" images={carouselImages} />
        </PageContainer>
    );
}
