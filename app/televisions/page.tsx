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
    { url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=800', title: 'Television', description: 'Entertainment evolution' },
    { url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800', title: 'Smart TV', description: 'Connected entertainment' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200', title: 'TV Evolution', description: 'From cathode ray to OLED' },
    { url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=1200', title: 'Home Theater', description: 'Immersive entertainment' },
];

const timelineEvents = [
    { year: '1927', title: 'First TV', description: 'Philo Farnsworth demonstrates electronic TV.' },
    { year: '1954', title: 'Color TV', description: 'RCA broadcasts first color program.' },
    { year: '1997', title: 'Flat Panel', description: 'Plasma and LCD TVs introduced.' },
    { year: '2007', title: 'Streaming', description: 'Netflix streaming launches.' },
    { year: '2013', title: '4K Ultra HD', description: 'Ultra-high definition becomes mainstream.' },
    { year: '2020', title: '8K TV', description: 'Next-generation resolution arrives.' },
];

export default function TelevisionsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📺 Televisions</Title>
                <Subtitle>From black & white broadcasts to 8K streaming, the evolution of home entertainment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Mechanical Television" year="1920s" description="First TV systems using spinning disks." inventor="John Logie Baird" />
                <TechnologyCard title="Electronic Television" year="1927" description="Cathode ray tube revolutionizes broadcasting." inventor="Philo Farnsworth" />
                <TechnologyCard title="Color Television" year="1954" description="RCA and CBS broadcast in color." inventor="RCA" />
                <TechnologyCard title="Plasma TV" year="1997" description="Flat panel displays replace CRTs." inventor="Fujitsu" />
                <TechnologyCard title="LCD Television" year="2000s" description="Liquid crystal displays become dominant." inventor="Sharp" />
                <TechnologyCard title="LED/OLED TV" year="2010s" description="Superior contrast and color accuracy." inventor="LG/Samsung" />
                <TechnologyCard title="Smart TV" year="2010s" description="Internet-connected streaming devices." inventor="Various" />
                <TechnologyCard title="4K/8K Ultra HD" year="2013" description="Four times HD resolution." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="rjDXYxqsGpI" title="Evolution of Television" />
            <Timeline events={timelineEvents} title="Television Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Televisions" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Televisions" images={carouselImages} />
        </PageContainer>
    );
}
