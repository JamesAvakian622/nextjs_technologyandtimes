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
    { year: '1776', title: 'U.S. Founded', description: 'Declaration of Independence.' },
    { year: '1867', title: 'Canada', description: 'Confederation of Canada.' },
    { year: '1959', title: 'Alaska', description: 'Alaska becomes 49th state.' },
    { year: '1993', title: 'NAFTA', description: 'North American free trade.' },
    { year: '2020', title: 'USMCA', description: 'Trade agreement updated.' },
];

export default function NorthAmericaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌎 North America</Title>
                <Subtitle>The third largest continent, home to diverse landscapes and cultures.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="United States" year="1776" description="Federal republic of 50 states." inventor="Founding Fathers" />
                <TechnologyCard title="Canada" year="1867" description="Second largest country by area." inventor="Confederation" />
                <TechnologyCard title="Mexico" year="1821" description="Third most populous North American nation." inventor="Independence Movement" />
                <TechnologyCard title="Grand Canyon" year="Present" description="Iconic American natural wonder." inventor="Colorado River" />
                <TechnologyCard title="Niagara Falls" year="Present" description="Famous waterfalls on US-Canada border." inventor="Nature" />
                <TechnologyCard title="Rocky Mountains" year="Present" description="Major mountain range from Canada to US." inventor="Plate Tectonics" />
                <TechnologyCard title="Great Lakes" year="Present" description="Largest freshwater system in the world." inventor="Glacial Activity" />
                <TechnologyCard title="Silicon Valley" year="1971" description="Global technology and innovation hub." inventor="Tech Industry" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="North America" />
            <Timeline events={timelineEvents} title="North America Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="North America" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="North America" images={[]} />
        </PageContainer>
    );
}
