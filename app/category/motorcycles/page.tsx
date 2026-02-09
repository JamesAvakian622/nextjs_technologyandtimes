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
    { year: '1885', title: 'First Motorcycle', description: 'Daimler creates motorycle.' },
    { year: '1903', title: 'Harley-Davidson', description: 'American icon founded.' },
    { year: '1946', title: 'Vespa', description: 'Italian scooter launched.' },
    { year: '1959', title: 'Honda Super Cub', description: 'Best-selling motor vehicle.' },
    { year: '2000s', title: 'Sport Bikes', description: 'High-performance era.' },
];

export default function MotorcyclesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏍️ Motorcycles</Title>
                <Subtitle>Two-wheeled machines that combine freedom with speed and adventure.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="First Motorcycle" year="1885" description="Petroleum-powered two-wheeler." inventor="Gottlieb Daimler" />
                <TechnologyCard title="Harley-Davidson" year="1903" description="American motorcycle legend." inventor="William Harley, Arthur Davidson" />
                <TechnologyCard title="Indian Motorcycle" year="1901" description="America's first motorcycle company." inventor="George Hendee" />
                <TechnologyCard title="BMW Motorcycles" year="1923" description="German engineering excellence." inventor="BMW" />
                <TechnologyCard title="Vespa" year="1946" description="Iconic Italian scooter." inventor="Piaggio" />
                <TechnologyCard title="Honda Super Cub" year="1959" description="Best-selling motor vehicle ever." inventor="Honda" />
                <TechnologyCard title="Kawasaki Ninja" year="1984" description="High-performance sport bike." inventor="Kawasaki" />
                <TechnologyCard title="Ducati" year="1946" description="Italian racing excellence." inventor="Ducati Brothers" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Motorcycles History" />
            <Timeline events={timelineEvents} title="Motorcycle Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Motorcycles" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Motorcycles" images={[]} />
        </PageContainer>
    );
}
