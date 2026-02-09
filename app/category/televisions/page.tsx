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
    { year: '1926', title: 'First Color TV', description: 'Demonstration of color television.' },
    { year: '1936', title: 'BBC Broadcasts', description: 'Regular TV service begins.' },
    { year: '1954', title: 'Color Broadcasting', description: 'Color TV becomes commercial.' },
    { year: '1997', title: 'Flat Panel', description: 'LCD and Plasma TVs emerge.' },
    { year: '2010s', title: '4K/8K Era', description: 'Ultra HD becomes standard.' },
];

export default function TelevisionsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📺 Televisions</Title>
                <Subtitle>From cathode ray tubes to OLED screens, televisions have transformed entertainment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Mechanical Television" year="1926" description="First television demonstration." inventor="John Logie Baird" />
                <TechnologyCard title="Electronic Television" year="1927" description="First all-electronic TV system." inventor="Philo Farnsworth" />
                <TechnologyCard title="Color Television" year="1953" description="First color TV broadcasts." inventor="CBS/RCA" />
                <TechnologyCard title="Remote Control" year="1956" description="Wireless TV control." inventor="Robert Adler" />
                <TechnologyCard title="LCD TV" year="1988" description="Flat panel displays arrive." inventor="Sharp" />
                <TechnologyCard title="Plasma TV" year="1997" description="Large flat screen technology." inventor="Fujitsu/Panasonic" />
                <TechnologyCard title="OLED TV" year="2013" description="Perfect blacks and contrast." inventor="LG" />
                <TechnologyCard title="8K Television" year="2018" description="Ultra-high definition frontier." inventor="Samsung/LG/Sony" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Television History" />
            <Timeline events={timelineEvents} title="Television Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Televisions" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Televisions" images={[]} />
        </PageContainer>
    );
}
