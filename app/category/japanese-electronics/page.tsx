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
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Sony Camera', description: 'Alpha mirrorless' },
    { url: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800', title: 'PlayStation', description: 'Gaming console' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Japanese Innovation', description: 'Electronics mastery' },
];

const timelineEvents = [
    { year: '1889', title: 'Nintendo Founded', description: 'Started as playing card company.' },
    { year: '1946', title: 'Sony Founded', description: 'Tokyo Telecommunications Engineering.' },
    { year: '1958', title: 'Panasonic', description: 'Matsushita becomes Panasonic.' },
    { year: '1983', title: 'Nintendo Famicom', description: 'NES revolutionizes gaming.' },
    { year: '1994', title: 'PlayStation', description: 'Sony enters gaming market.' },
];

export default function JapaneseElectronicsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🇯🇵 Japanese Electronics</Title>
                <Subtitle>Japan's electronics industry has shaped global technology from Sony to Nintendo.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Sony" year="1946" description="Global entertainment and electronics giant." inventor="Akio Morita, Masaru Ibuka" />
                <TechnologyCard title="Panasonic" year="1918" description="Major Japanese electronics manufacturer." inventor="Konosuke Matsushita" />
                <TechnologyCard title="Nintendo" year="1889" description="Gaming giant that started with playing cards." inventor="Fusajiro Yamauchi" />
                <TechnologyCard title="Sony Walkman" year="1979" description="Portable music revolution." inventor="Sony" />
                <TechnologyCard title="Nintendo Entertainment System" year="1983" description="Revived home video games industry." inventor="Nintendo" />
                <TechnologyCard title="PlayStation" year="1994" description="Sony's gaming console empire." inventor="Ken Kutaragi" />
                <TechnologyCard title="Sharp LCD" year="1973" description="First LCD calculator displays." inventor="Sharp" />
                <TechnologyCard title="Toshiba Laptops" year="1985" description="T1100 - first mass-market laptop." inventor="Toshiba" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Japanese Electronics History" />
            <Timeline events={timelineEvents} title="Japanese Electronics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Japanese Electronics" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Japanese Electronics" images={carouselImages} />
        </PageContainer>
    );
}
