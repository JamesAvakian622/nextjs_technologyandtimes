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
    { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Smartphone', description: 'Modern mobile device' },
    { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', title: 'iPhone', description: 'Apple smartphone' },
    { url: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800', title: 'Android Phone', description: 'Google ecosystem' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200', title: 'Smartphone Revolution', description: 'Computers in our pockets' },
    { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200', title: 'Mobile Technology', description: 'Connected everywhere' },
];

const timelineEvents = [
    { year: '1973', title: 'First Cell Phone Call', description: 'Motorola DynaTAC prototype.' },
    { year: '1983', title: 'Commercial Cell Phones', description: 'DynaTAC 8000X released.' },
    { year: '1992', title: 'First Smartphone', description: 'IBM Simon PDA phone.' },
    { year: '2007', title: 'iPhone Revolution', description: 'Apple changes everything.' },
    { year: '2008', title: 'Android Launch', description: 'Google\'s mobile OS debuts.' },
];

export default function CellphonesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📱 Cell Phones</Title>
                <Subtitle>From brick phones to smartphones, mobile devices have transformed how we live, work, and communicate.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="DynaTAC 8000X" year="1983" description="First commercial cell phone, $3,995." inventor="Motorola" />
                <TechnologyCard title="Nokia 1011" year="1992" description="First mass-produced GSM phone." inventor="Nokia" />
                <TechnologyCard title="Motorola StarTAC" year="1996" description="First flip phone." inventor="Motorola" />
                <TechnologyCard title="BlackBerry" year="1999" description="Email on the go for business." inventor="RIM" />
                <TechnologyCard title="iPhone" year="2007" description="Revolutionized the smartphone market." inventor="Apple" />
                <TechnologyCard title="Android" year="2008" description="Open-source mobile operating system." inventor="Google" />
                <TechnologyCard title="Galaxy S Series" year="2010" description="Samsung's flagship smartphone line." inventor="Samsung" />
                <TechnologyCard title="5G Phones" year="2019" description="Next-generation connectivity." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Cell Phone Evolution" />
            <Timeline events={timelineEvents} title="Cell Phone Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cell Phones" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cell Phones" images={carouselImages} />
        </PageContainer>
    );
}
