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
    { year: '1968', title: 'Apollo Program', description: 'Moon landing mission begins.' },
    { year: '1969', title: 'Moon Landing', description: 'Apollo 11 lands on moon.' },
    { year: '1981', title: 'Space Shuttle', description: 'Reusable spacecraft debuts.' },
    { year: '1998', title: 'ISS', description: 'International Space Station construction.' },
    { year: '2020', title: 'Commercial Crew', description: 'SpaceX launches astronauts.' },
];

export default function NasaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚀 NASA & Space Agencies</Title>
                <Subtitle>Government space agencies leading humanity's exploration of the cosmos.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="NASA Founded" year="1958" description="National Aeronautics and Space Administration." inventor="U.S. Government" />
                <TechnologyCard title="Mercury Program" year="1959" description="First American astronauts in space." inventor="NASA" />
                <TechnologyCard title="Apollo 11" year="1969" description="First humans on the Moon." inventor="NASA" />
                <TechnologyCard title="Skylab" year="1973" description="First American space station." inventor="NASA" />
                <TechnologyCard title="Space Shuttle" year="1981" description="Reusable crewed spacecraft." inventor="NASA" />
                <TechnologyCard title="Hubble Telescope" year="1990" description="Revolutionary space telescope." inventor="NASA/ESA" />
                <TechnologyCard title="International Space Station" year="1998" description="Orbiting research laboratory." inventor="NASA, Roscosmos, ESA, JAXA" />
                <TechnologyCard title="Mars Rovers" year="2004" description="Spirit and Opportunity explore Mars." inventor="NASA JPL" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="NASA History" />
            <Timeline events={timelineEvents} title="NASA Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="NASA" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="NASA" images={[]} />
        </PageContainer>
    );
}
