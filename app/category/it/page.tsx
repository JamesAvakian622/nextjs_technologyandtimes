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
    { year: '1943', title: 'ENIAC', description: 'First general-purpose computer.' },
    { year: '1969', title: 'ARPANET', description: 'Internet precursor born.' },
    { year: '1981', title: 'IBM PC', description: 'Personal computing era.' },
    { year: '1991', title: 'World Wide Web', description: 'Tim Berners-Lee launches web.' },
    { year: '2020s', title: 'AI Revolution', description: 'Machine learning transforms IT.' },
];

export default function ITPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💻 Information Technology</Title>
                <Subtitle>The digital revolution that transformed how we work, communicate, and live.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="ENIAC" year="1945" description="First general-purpose computer." inventor="John Mauchly, J. Presper Eckert" />
                <TechnologyCard title="ARPANET" year="1969" description="Precursor to the Internet." inventor="DARPA" />
                <TechnologyCard title="IBM PC" year="1981" description="Personal computing revolution." inventor="IBM" />
                <TechnologyCard title="World Wide Web" year="1991" description="Hypertext system for Internet." inventor="Tim Berners-Lee" />
                <TechnologyCard title="Google" year="1998" description="Search engine that organized the web." inventor="Larry Page, Sergey Brin" />
                <TechnologyCard title="Cloud Computing" year="2006" description="AWS launches cloud services." inventor="Amazon" />
                <TechnologyCard title="iPhone" year="2007" description="Mobile computing paradigm shift." inventor="Apple" />
                <TechnologyCard title="ChatGPT" year="2022" description="AI assistant breakthrough." inventor="OpenAI" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="IT History" />
            <Timeline events={timelineEvents} title="IT Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="IT" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="IT" images={[]} />
        </PageContainer>
    );
}
