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
    { url: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800', title: 'Motorcycle', description: 'Freedom on two wheels' },
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Sport Bike', description: 'Speed and performance' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=1200', title: 'Motorcycles', description: 'Freedom and adventure' },
];

const timelineEvents = [
    { year: '1885', title: 'First Motorcycle', description: 'Daimler invents the motorcycle.' },
    { year: '1903', title: 'Harley-Davidson', description: 'American icon founded.' },
    { year: '1960s', title: 'Japanese Invasion', description: 'Honda, Yamaha, Kawasaki, Suzuki.' },
    { year: '2020s', title: 'Electric Bikes', description: 'Zero, Harley LiveWire lead EV market.' },
];

export default function MotorcyclesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏍️ Motorcycles</Title>
                <Subtitle>Two-wheeled freedom machines from cruisers to superbikes.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Daimler Reitwagen" year="1885" description="First internal combustion motorcycle." inventor="Gottlieb Daimler" />
                <TechnologyCard title="Harley-Davidson" year="1903-Present" description="American cruiser icon, V-twin heritage." inventor="William Harley" />
                <TechnologyCard title="Honda Gold Wing" year="1974-Present" description="Premier touring motorcycle." inventor="Honda" />
                <TechnologyCard title="Ducati Panigale" year="2012-Present" description="Italian superbike excellence." inventor="Ducati" />
                <TechnologyCard title="BMW R 1250 GS" year="2019-Present" description="Adventure touring king." inventor="BMW" />
                <TechnologyCard title="Kawasaki Ninja" year="1984-Present" description="Iconic sport bike line." inventor="Kawasaki" />
                <TechnologyCard title="Yamaha YZF-R1" year="1998-Present" description="1000cc supersport champion." inventor="Yamaha" />
                <TechnologyCard title="Indian Scout" year="2015-Present" description="American cruiser revival." inventor="Indian Motorcycle" />
            </Grid>
            <YouTubeEmbed videoId="GwZ_BpbfRoc" title="Motorcycle History" />
            <Timeline events={timelineEvents} title="Motorcycle Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Motorcycles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Motorcycles" images={carouselImages} />
        </PageContainer>
    );
}
