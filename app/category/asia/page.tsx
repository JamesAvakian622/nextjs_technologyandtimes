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
    { year: '2500 BCE', title: 'Indus Valley', description: 'Ancient civilization.' },
    { year: '221 BCE', title: 'Chinese Unification', description: 'Qin Dynasty founded.' },
    { year: '660 BCE', title: 'Imperial Japan', description: 'Japanese empire begins.' },
    { year: '1947', title: 'Indian Independence', description: 'British rule ends.' },
    { year: '2020s', title: 'Asian Century', description: 'Economic powerhouse.' },
];

export default function AsiaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏯 Asia</Title>
                <Subtitle>The largest continent, home to ancient civilizations and modern economies.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="China" year="Present" description="World's most populous country." inventor="5000+ years history" />
                <TechnologyCard title="India" year="Present" description="World's largest democracy." inventor="Ancient Civilization" />
                <TechnologyCard title="Japan" year="Present" description="Technology and tradition." inventor="Island Nation" />
                <TechnologyCard title="South Korea" year="Present" description="K-pop and tech power." inventor="Divided Peninsula" />
                <TechnologyCard title="Great Wall" year="221 BCE" description="World's longest wall." inventor="China" />
                <TechnologyCard title="Taj Mahal" year="1653" description="Monument to love." inventor="Shah Jahan" />
                <TechnologyCard title="Mount Everest" year="Present" description="World's highest peak." inventor="Nature" />
                <TechnologyCard title="Himalayas" year="Present" description="World's greatest mountain range." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Asia" />
            <Timeline events={timelineEvents} title="Asian Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Asia" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Asia" images={[]} />
        </PageContainer>
    );
}
