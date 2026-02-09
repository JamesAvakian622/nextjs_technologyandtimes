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
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', title: 'DSLR Camera', description: 'Professional digital photography' },
    { url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800', title: 'Film Camera', description: 'Classic analog photography' },
    { url: 'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800', title: 'Mirrorless', description: 'Modern camera system' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200', title: 'Digital Revolution', description: 'Photography goes digital' },
    { url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1200', title: 'Film Era', description: 'Classic photography' },
];

const timelineEvents = [
    { year: '1826', title: 'First Photograph', description: 'Niépce creates first photograph.' },
    { year: '1888', title: 'Kodak Camera', description: 'George Eastman introduces Kodak.' },
    { year: '1975', title: 'Digital Camera', description: 'Kodak engineer creates first digital camera.' },
    { year: '2000s', title: 'DSLR Revolution', description: 'Digital SLRs become affordable.' },
    { year: '2010s', title: 'Mirrorless Era', description: 'Compact mirrorless cameras dominate.' },
];

export default function CamerasPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📷 Cameras</Title>
                <Subtitle>From daguerreotypes to mirrorless marvels, cameras have captured humanity's most precious moments.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Daguerreotype" year="1839" description="First practical photographic process." inventor="Louis Daguerre" />
                <TechnologyCard title="Kodak Camera" year="1888" description="Photography for everyone - 'You press the button, we do the rest.'" inventor="George Eastman" />
                <TechnologyCard title="Leica" year="1925" description="First 35mm camera for still photography." inventor="Oskar Barnack" />
                <TechnologyCard title="Polaroid" year="1948" description="Instant photography revolution." inventor="Edwin Land" />
                <TechnologyCard title="Canon AE-1" year="1976" description="Made SLR cameras accessible to consumers." inventor="Canon" />
                <TechnologyCard title="Digital Camera" year="1975" description="First digital camera invented at Kodak." inventor="Steven Sasson" />
                <TechnologyCard title="Canon EOS" year="1987" description="First fully electronic SLR system." inventor="Canon" />
                <TechnologyCard title="GoPro" year="2002" description="Action camera revolution." inventor="Nick Woodman" />
                <TechnologyCard title="Sony Alpha" year="2010" description="Mirrorless camera leader." inventor="Sony" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="History of Cameras" />
            <Timeline events={timelineEvents} title="Camera Evolution" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cameras" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cameras" images={carouselImages} />
        </PageContainer>
    );
}
