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
    { year: '1882', title: 'First Power Plant', description: 'Edison opens Pearl Street Station.' },
    { year: '1900s', title: 'Industrialization', description: 'Mass production begins.' },
    { year: '1950s', title: 'Suburbanization', description: 'American Dream homes.' },
    { year: '2008', title: 'Housing Crisis', description: 'Real estate bubble bursts.' },
    { year: '2020s', title: 'Remote Work', description: 'Housing markets transformed.' },
];

export default function RealEstatePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏠 Real Estate & Homes</Title>
                <Subtitle>The history of property ownership, development, and the housing market.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Property Rights" year="1215" description="Magna Carta establishes property law." inventor="England" />
                <TechnologyCard title="Levittown" year="1947" description="First mass-produced suburb." inventor="William Levitt" />
                <TechnologyCard title="FHA Loans" year="1934" description="Federal housing assistance." inventor="U.S. Government" />
                <TechnologyCard title="RE/MAX" year="1973" description="Real estate franchise model." inventor="Dave & Gail Liniger" />
                <TechnologyCard title="Zillow" year="2006" description="Online real estate marketplace." inventor="Rich Barton" />
                <TechnologyCard title="Airbnb" year="2008" description="Short-term rental platform." inventor="Brian Chesky" />
                <TechnologyCard title="WeWork" year="2010" description="Co-working space model." inventor="Adam Neumann" />
                <TechnologyCard title="iBuying" year="2014" description="Instant home buying companies." inventor="Opendoor" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Real Estate History" />
            <Timeline events={timelineEvents} title="Real Estate Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Real Estate" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Real Estate" images={[]} />
        </PageContainer>
    );
}
