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
    { url: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800', title: 'Vinyl Record', description: 'Analog audio' },
    { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Speakers', description: 'Home audio' },
    { url: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800', title: 'Headphones', description: 'Personal listening' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=1200', title: 'Audio Excellence', description: 'Sound technology evolution' },
];

const timelineEvents = [
    { year: '1877', title: 'Phonograph', description: 'Edison invents sound recording.' },
    { year: '1925', title: 'Electric Recording', description: 'Microphone-based recording.' },
    { year: '1963', title: 'Cassette Tape', description: 'Philips introduces compact cassette.' },
    { year: '1982', title: 'Compact Disc', description: 'Digital audio arrives.' },
    { year: '2001', title: 'iPod', description: 'Apple transforms portable music.' },
];

export default function AudioVideoPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎵 Audio & Video</Title>
                <Subtitle>From phonographs to streaming, audio and video technology has transformed entertainment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Phonograph" year="1877" description="First device to record and play sound." inventor="Thomas Edison" />
                <TechnologyCard title="Radio Broadcasting" year="1920" description="KDKA begins regular broadcasts." inventor="Westinghouse" />
                <TechnologyCard title="Vinyl LP" year="1948" description="Long-playing record revolutionizes music." inventor="Columbia Records" />
                <TechnologyCard title="Cassette Tape" year="1963" description="Portable, recordable audio format." inventor="Philips" />
                <TechnologyCard title="VHS" year="1976" description="Home video recording revolution." inventor="JVC" />
                <TechnologyCard title="Compact Disc" year="1982" description="Digital audio format with perfect playback." inventor="Sony/Philips" />
                <TechnologyCard title="DVD" year="1995" description="Digital video disc format." inventor="Various" />
                <TechnologyCard title="iPod" year="2001" description="1,000 songs in your pocket." inventor="Apple" />
                <TechnologyCard title="Spotify" year="2008" description="Music streaming revolution." inventor="Daniel Ek" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Audio Video History" />
            <Timeline events={timelineEvents} title="Audio & Video Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Audio & Video" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Audio & Video" images={carouselImages} />
        </PageContainer>
    );
}
