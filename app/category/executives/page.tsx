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
    { year: '1913', title: 'Henry Ford', description: 'Assembly line production.' },
    { year: '1976', title: 'Steve Jobs', description: 'Apple Computer founded.' },
    { year: '1994', title: 'Jeff Bezos', description: 'Amazon founded.' },
    { year: '2004', title: 'Mark Zuckerberg', description: 'Facebook founded.' },
    { year: '2021', title: 'Elon Musk', description: 'Richest person in world.' },
];

export default function ExecutivesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>👔 Executives & Leaders</Title>
                <Subtitle>The visionary business leaders who shaped industries and changed the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Elon Musk" year="1971" description="Tesla, SpaceX, X founder." inventor="South Africa/USA" />
                <TechnologyCard title="Jeff Bezos" year="1964" description="Amazon founder." inventor="USA" />
                <TechnologyCard title="Tim Cook" year="1960" description="Apple CEO." inventor="USA" />
                <TechnologyCard title="Satya Nadella" year="1967" description="Microsoft CEO." inventor="India/USA" />
                <TechnologyCard title="Warren Buffett" year="1930" description="Berkshire Hathaway chairman." inventor="USA" />
                <TechnologyCard title="Jensen Huang" year="1963" description="NVIDIA CEO." inventor="Taiwan/USA" />
                <TechnologyCard title="Sundar Pichai" year="1972" description="Google/Alphabet CEO." inventor="India/USA" />
                <TechnologyCard title="Mary Barra" year="1961" description="General Motors CEO." inventor="USA" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Business Executives" />
            <Timeline events={timelineEvents} title="Business Leaders Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Executives" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Executives" images={[]} />
        </PageContainer>
    );
}
