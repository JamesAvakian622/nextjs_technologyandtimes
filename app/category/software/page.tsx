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
    { year: '1971', title: 'PC Software', description: 'First commercial programs.' },
    { year: '1981', title: 'MS-DOS', description: 'Microsoft operating system.' },
    { year: '1985', title: 'Windows 1.0', description: 'GUI operating system.' },
    { year: '1999', title: 'Napster', description: 'Digital distribution begins.' },
    { year: '2008', title: 'App Store', description: 'Mobile apps transform software.' },
];

export default function SoftwarePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💿 Software</Title>
                <Subtitle>The programs and applications that bring computers to life.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="MS-DOS" year="1981" description="Microsoft's first operating system." inventor="Microsoft" />
                <TechnologyCard title="Windows" year="1985" description="Graphical operating system." inventor="Microsoft" />
                <TechnologyCard title="Adobe Photoshop" year="1990" description="Image editing standard." inventor="Thomas & John Knoll" />
                <TechnologyCard title="Linux" year="1991" description="Open source operating system." inventor="Linus Torvalds" />
                <TechnologyCard title="Microsoft Office" year="1990" description="Productivity software suite." inventor="Microsoft" />
                <TechnologyCard title="Netscape Navigator" year="1994" description="First popular web browser." inventor="Netscape" />
                <TechnologyCard title="App Store" year="2008" description="Mobile app marketplace." inventor="Apple" />
                <TechnologyCard title="SaaS Era" year="2010s" description="Software as a Service model." inventor="Salesforce, etc." />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Software History" />
            <Timeline events={timelineEvents} title="Software Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Software" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Software" images={[]} />
        </PageContainer>
    );
}
