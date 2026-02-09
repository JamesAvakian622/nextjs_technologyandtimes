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
    { year: '1804', title: 'First Locomotive', description: 'Trevithick\'s steam engine.' },
    { year: '1830', title: 'Liverpool-Manchester', description: 'First passenger railway.' },
    { year: '1869', title: 'Transcontinental', description: 'US railroads connected.' },
    { year: '1964', title: 'Shinkansen', description: 'Japanese bullet train.' },
    { year: '2020s', title: 'High-Speed Rail', description: 'Global expansion continues.' },
];

export default function TrainsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚂 Trains & Railways</Title>
                <Subtitle>The railways that connected continents and transformed transportation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Steam Locomotive" year="1804" description="First railway locomotive." inventor="Richard Trevithick" />
                <TechnologyCard title="Transcontinental Railroad" year="1869" description="Connected US coasts by rail." inventor="Central Pacific/Union Pacific" />
                <TechnologyCard title="Orient Express" year="1883" description="Legendary luxury train in Europe." inventor="CIWL" />
                <TechnologyCard title="Shinkansen" year="1964" description="World's first high-speed rail." inventor="Japan National Railways" />
                <TechnologyCard title="TGV" year="1981" description="French high-speed train." inventor="SNCF" />
                <TechnologyCard title="Eurostar" year="1994" description="Channel Tunnel passenger service." inventor="UK/France" />
                <TechnologyCard title="Maglev" year="2004" description="Magnetic levitation trains." inventor="Shanghai/Japan" />
                <TechnologyCard title="Hyperloop" year="2013" description="Proposed tube transport system." inventor="Elon Musk" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Trains History" />
            <Timeline events={timelineEvents} title="Railway Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Trains" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Trains" images={[]} />
        </PageContainer>
    );
}
