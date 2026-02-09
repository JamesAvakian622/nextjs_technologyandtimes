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
    { year: '1896', title: 'Chicago Tribune', description: 'First weather map published.' },
    { year: '1950', title: 'Computer Forecasting', description: 'First numerical prediction.' },
    { year: '1960', title: 'TIROS-1', description: 'First weather satellite.' },
    { year: '1988', title: 'IPCC Created', description: 'Climate research begins.' },
    { year: '2020s', title: 'Climate Crisis', description: 'Global warming accelerates.' },
];

export default function WeatherPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⛈️ Weather & Climate</Title>
                <Subtitle>Understanding atmospheric conditions and long-term climate patterns.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Thermometer" year="1714" description="Fahrenheit temperature measurement." inventor="Daniel Fahrenheit" />
                <TechnologyCard title="Barometer" year="1643" description="Atmospheric pressure measurement." inventor="Evangelista Torricelli" />
                <TechnologyCard title="Weather Radar" year="1940s" description="Detecting precipitation." inventor="Various" />
                <TechnologyCard title="Weather Satellite" year="1960" description="TIROS-1 launched." inventor="NASA" />
                <TechnologyCard title="Doppler Radar" year="1988" description="Storm tracking technology." inventor="NOAA" />
                <TechnologyCard title="Climate Models" year="1960s" description="Computer simulations of climate." inventor="Various Scientists" />
                <TechnologyCard title="Weather Apps" year="2007" description="Mobile weather forecasting." inventor="Various" />
                <TechnologyCard title="IPCC Reports" year="1988" description="International climate research." inventor="United Nations" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Weather & Climate" />
            <Timeline events={timelineEvents} title="Weather Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Weather" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Weather" images={[]} />
        </PageContainer>
    );
}
