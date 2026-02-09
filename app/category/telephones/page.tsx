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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Rotary Phone', description: 'Classic dial telephone' },
    { url: 'https://images.unsplash.com/photo-1512446816042-444d641267d4?w=800', title: 'Landline', description: 'Home telephone' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Telephone Evolution', description: 'From rotary to digital' },
];

const timelineEvents = [
    { year: '1876', title: 'Telephone Invented', description: 'Bell patents the telephone.' },
    { year: '1892', title: 'Automatic Switchboard', description: 'Removes operators from calls.' },
    { year: '1963', title: 'Touch-Tone', description: 'Push-button phones introduced.' },
    { year: '1983', title: 'Cordless Phones', description: 'Wireless home phones.' },
];

export default function TelephonesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>☎️ Telephones</Title>
                <Subtitle>Alexander Graham Bell's invention revolutionized human communication forever.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Telephone" year="1876" description="First practical telephone." inventor="Alexander Graham Bell" />
                <TechnologyCard title="AT&T" year="1885" description="American Telephone & Telegraph founded." inventor="Bell Company" />
                <TechnologyCard title="Rotary Dial" year="1892" description="Allows direct dialing without operators." inventor="Almon Strowger" />
                <TechnologyCard title="Touch-Tone" year="1963" description="Push-button dialing replaces rotary." inventor="Bell Labs" />
                <TechnologyCard title="Cordless Phone" year="1965" description="Wireless home telephone." inventor="Various" />
                <TechnologyCard title="Caller ID" year="1987" description="Display incoming caller information." inventor="Bell Labs" />
                <TechnologyCard title="VoIP" year="1995" description="Voice over Internet Protocol." inventor="Vocaltec" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="History of Telephones" />
            <Timeline events={timelineEvents} title="Telephone Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Telephones" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Telephones" images={carouselImages} />
        </PageContainer>
    );
}
