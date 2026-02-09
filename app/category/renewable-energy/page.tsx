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
    { year: '1839', title: 'Solar Cell', description: 'Photovoltaic effect discovered.' },
    { year: '1882', title: 'First Wind Farm', description: 'Windmill generates electricity.' },
    { year: '1954', title: 'Silicon Solar', description: 'Bell Labs breakthrough.' },
    { year: '2016', title: 'Paris Agreement', description: 'Global climate commitment.' },
    { year: '2020s', title: 'Green Transition', description: 'Renewables surpass fossil fuels.' },
];

export default function RenewableEnergyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>♻️ Renewable Energy</Title>
                <Subtitle>Clean energy sources powering a sustainable future for our planet.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Solar Power" year="1954" description="Electricity from sunlight." inventor="Bell Labs" />
                <TechnologyCard title="Wind Turbines" year="1970s" description="Modern wind energy era." inventor="Various" />
                <TechnologyCard title="Hydroelectric" year="1882" description="Power from water flow." inventor="Various" />
                <TechnologyCard title="Geothermal" year="1904" description="Earth's internal heat." inventor="Italy" />
                <TechnologyCard title="Tesla Powerwall" year="2015" description="Home battery storage." inventor="Tesla" />
                <TechnologyCard title="Electric Vehicles" year="2008" description="Tesla Roadster begins EV era." inventor="Tesla" />
                <TechnologyCard title="Offshore Wind" year="1991" description="Wind turbines at sea." inventor="Denmark" />
                <TechnologyCard title="Green Hydrogen" year="2020s" description="Hydrogen from renewables." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Renewable Energy" />
            <Timeline events={timelineEvents} title="Renewable Energy Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Renewable Energy" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Renewable Energy" images={[]} />
        </PageContainer>
    );
}
