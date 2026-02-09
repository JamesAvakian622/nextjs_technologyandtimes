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
    { url: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=800', title: 'Airport Terminal', description: 'Modern air travel hub' },
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Aircraft Takeoff', description: 'Commercial flight departure' },
    { url: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800', title: 'First Class', description: 'Luxury airline cabin' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=1200', title: 'Modern Airports', description: 'Hub of global connectivity' },
    { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'Commercial Aviation', description: 'Connecting continents' },
];

const timelineEvents = [
    { year: '1914', title: 'First Airline', description: 'St. Petersburg-Tampa Airboat Line.' },
    { year: '1926', title: 'Deutsche Luft Hansa', description: 'Lufthansa founded.' },
    { year: '1930', title: 'United Airlines', description: 'Formed from merger.' },
    { year: '1970s', title: 'Deregulation', description: 'Competition transforms industry.' },
    { year: '2000s', title: 'Low-Cost Carriers', description: 'Southwest, Ryanair revolutionize.' },
];

export default function AirlinesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🛫 Airlines</Title>
                <Subtitle>The commercial airline industry connects billions of passengers across the globe every year.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Pan American World Airways" year="1927-1991" description="Pioneered international air travel and the jet age." inventor="Juan Trippe" />
                <TechnologyCard title="American Airlines" year="1930" description="World's largest airline by fleet size." inventor="C.R. Smith" />
                <TechnologyCard title="United Airlines" year="1926" description="Major American carrier with global network." inventor="Walter Varney" />
                <TechnologyCard title="Delta Air Lines" year="1924" description="Founded as crop-dusting company, now major carrier." inventor="C.E. Woolman" />
                <TechnologyCard title="Southwest Airlines" year="1967" description="Pioneer of low-cost carrier model." inventor="Herb Kelleher" />
                <TechnologyCard title="Emirates" year="1985" description="Dubai-based carrier, luxury service leader." inventor="UAE Government" />
                <TechnologyCard title="Singapore Airlines" year="1947" description="Known for exceptional service quality." inventor="Malayan Airways" />
                <TechnologyCard title="Ryanair" year="1984" description="Europe's largest low-cost carrier." inventor="Tony Ryan" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="History of Airlines" />
            <Timeline events={timelineEvents} title="Airline Industry Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Airlines" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Airlines" images={carouselImages} />
        </PageContainer>
    );
}
