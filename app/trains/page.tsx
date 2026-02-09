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
    { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800', title: 'Steam Locomotive', description: 'Industrial revolution' },
    { url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800', title: 'Modern Train', description: 'High-speed rail' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200', title: 'Trains', description: 'Rail transportation history' },
];

const timelineEvents = [
    { year: '1804', title: 'First Steam Train', description: 'Trevithick\'s steam locomotive.' },
    { year: '1830', title: 'Liverpool-Manchester', description: 'First passenger railway.' },
    { year: '1869', title: 'Transcontinental', description: 'US railroad connects coasts.' },
    { year: '1964', title: 'Shinkansen', description: 'Japan launches bullet train.' },
    { year: '2020s', title: 'High Speed Rail', description: 'Global expansion continues.' },
];

export default function TrainsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚂 Trains</Title>
                <Subtitle>From steam engines to bullet trains, rail transportation shaped the modern world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Steam Locomotive" year="1804" description="Richard Trevithick invents first steam train." inventor="Richard Trevithick" />
                <TechnologyCard title="The Rocket" year="1829" description="Stephenson's revolutionary locomotive." inventor="Robert Stephenson" />
                <TechnologyCard title="Union Pacific Big Boy" year="1941" description="Largest steam locomotive ever built." inventor="Union Pacific" />
                <TechnologyCard title="Shinkansen" year="1964" description="Japanese bullet train, 200+ mph." inventor="JR Japan" />
                <TechnologyCard title="TGV" year="1981" description="French high-speed train." inventor="SNCF" />
                <TechnologyCard title="Eurostar" year="1994" description="Channel Tunnel service, London to Paris." inventor="Eurostar" />
                <TechnologyCard title="Shanghai Maglev" year="2004" description="Fastest commercial train, 268 mph." inventor="Transrapid" />
                <TechnologyCard title="CR Fuxing" year="2017" description="China's 350 km/h passenger service." inventor="CRRC" />
            </Grid>
            <YouTubeEmbed videoId="SFnMTHhKdkw" title="History of Trains" />
            <Timeline events={timelineEvents} title="Rail Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Trains" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Trains" images={carouselImages} />
        </PageContainer>
    );
}
