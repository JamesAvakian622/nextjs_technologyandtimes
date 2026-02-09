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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Electric Scooter', description: 'Urban micro-mobility' },
    { url: 'https://images.unsplash.com/photo-1565608087341-404b25492fee?w=800', title: 'Skateboard', description: 'Personal transportation' },
    { url: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=800', title: 'Segway', description: 'Self-balancing transport' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'E-Scooter Revolution', description: 'Changing urban landscapes' },
    { url: 'https://images.unsplash.com/photo-1565608087341-404b25492fee?w=1200', title: 'Electric Skateboards', description: 'Fun meets transportation' },
];

const timelineEvents = [
    { year: '1916', title: 'Motorized Scooter', description: 'Autoped debuts in New York.' },
    { year: '2001', title: 'Segway PT', description: 'Self-balancing personal transporter.' },
    { year: '2017', title: 'E-Scooter Sharing', description: 'Bird and Lime launch sharing services.' },
    { year: '2020s', title: 'Electric Everything', description: 'E-bikes, e-skateboards proliferate.' },
];

export default function MicromobilityPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🛴 Scooters & Micro-Mobility</Title>
                <Subtitle>Electric scooters and personal transportation devices are revolutionizing urban mobility.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Vespa" year="1946" description="Iconic Italian motor scooter." inventor="Piaggio" />
                <TechnologyCard title="Segway PT" year="2001" description="First successful self-balancing personal transporter." inventor="Dean Kamen" />
                <TechnologyCard title="Hoverboard" year="2015" description="Self-balancing scooter craze." inventor="Shane Chen" />
                <TechnologyCard title="Bird Scooters" year="2017" description="Pioneer of e-scooter sharing." inventor="Travis VanderZanden" />
                <TechnologyCard title="Lime" year="2017" description="Major micro-mobility sharing company." inventor="Toby Sun, Brad Bao" />
                <TechnologyCard title="Boosted Boards" year="2012" description="Premium electric skateboard pioneer." inventor="Sanjay Dastoor" />
                <TechnologyCard title="Onewheel" year="2014" description="Self-balancing electric skateboard." inventor="Kyle Doerksen" />
                <TechnologyCard title="Ninebot" year="2012" description="Chinese electric scooter manufacturer." inventor="Gao Lufeng" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Micro-Mobility Revolution" />
            <Timeline events={timelineEvents} title="Micro-Mobility Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Micro-Mobility" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Micro-Mobility" images={carouselImages} />
        </PageContainer>
    );
}
