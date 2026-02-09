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
    { year: '1600', title: 'East India Company', description: 'First multinational corporation.' },
    { year: '1870', title: 'Standard Oil', description: 'Rockefeller creates oil empire.' },
    { year: '1911', title: 'Antitrust', description: 'Standard Oil broken up.' },
    { year: '1976', title: 'Apple Founded', description: 'Tech corporations rise.' },
    { year: '2020s', title: 'Big Tech', description: 'FAANG companies dominate.' },
];

export default function CorporationsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏢 Corporations</Title>
                <Subtitle>The business entities that have shaped the global economy.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="East India Company" year="1600" description="First multinational corporation." inventor="British Crown" />
                <TechnologyCard title="Standard Oil" year="1870" description="Oil industry monopoly." inventor="John D. Rockefeller" />
                <TechnologyCard title="General Electric" year="1892" description="Industrial conglomerate." inventor="Thomas Edison, J.P. Morgan" />
                <TechnologyCard title="AT&T" year="1885" description="Telecommunications giant." inventor="Alexander Graham Bell" />
                <TechnologyCard title="Walmart" year="1962" description="World's largest retailer." inventor="Sam Walton" />
                <TechnologyCard title="Apple" year="1976" description="Most valuable company ever." inventor="Steve Jobs, Steve Wozniak" />
                <TechnologyCard title="Amazon" year="1994" description="E-commerce and cloud leader." inventor="Jeff Bezos" />
                <TechnologyCard title="Microsoft" year="1975" description="Software and cloud giant." inventor="Bill Gates, Paul Allen" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Corporation History" />
            <Timeline events={timelineEvents} title="Corporation Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Corporations" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Corporations" images={[]} />
        </PageContainer>
    );
}
