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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', title: 'Code Editor', description: 'Modern IDE with syntax highlighting' },
    { url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800', title: 'Programming', description: 'Software development' },
    { url: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800', title: 'Database', description: 'Data management systems' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200', title: 'Modern Development', description: 'Code editors and IDEs' },
    { url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200', title: 'Programming Languages', description: 'From COBOL to Python' },
];

const timelineEvents = [
    { year: '1957', title: 'FORTRAN', description: 'First high-level programming language.' },
    { year: '1972', title: 'C Language', description: 'Dennis Ritchie creates C at Bell Labs.' },
    { year: '1983', title: 'C++', description: 'Bjarne Stroustrup adds OOP to C.' },
    { year: '1991', title: 'Python', description: 'Guido van Rossum releases Python.' },
    { year: '1995', title: 'Java & JavaScript', description: 'Two major languages debut.' },
    { year: '2014', title: 'Swift', description: 'Apple releases Swift for iOS development.' },
];

export default function SoftwarePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💿 Software & Programming</Title>
                <Subtitle>From punch cards to cloud computing, explore the evolution of software development.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="FORTRAN" year="1957" description="First high-level programming language for scientific computing." inventor="IBM / John Backus" />
                <TechnologyCard title="COBOL" year="1959" description="Business-oriented language still running banking systems." inventor="Grace Hopper" />
                <TechnologyCard title="C Language" year="1972" description="Foundation of modern operating systems." inventor="Dennis Ritchie" />
                <TechnologyCard title="MS-DOS" year="1981" description="Microsoft's disk operating system for IBM PC." inventor="Microsoft" />
                <TechnologyCard title="Windows" year="1985" description="GUI-based operating system that dominates desktop computing." inventor="Microsoft" />
                <TechnologyCard title="Linux" year="1991" description="Open-source Unix-like kernel powering servers worldwide." inventor="Linus Torvalds" />
                <TechnologyCard title="Python" year="1991" description="Simple, readable language now leading in AI/ML." inventor="Guido van Rossum" />
                <TechnologyCard title="Java" year="1995" description="Write once, run anywhere. Enterprise standard." inventor="Sun Microsystems" />
                <TechnologyCard title="JavaScript" year="1995" description="The language of the web, now everywhere." inventor="Brendan Eich" />
                <TechnologyCard title="Swift" year="2014" description="Modern language for Apple platforms." inventor="Apple" />
            </Grid>
            <YouTubeEmbed videoId="Dv7gLpW91DM" title="History of Programming Languages" />
            <Timeline events={timelineEvents} title="Software Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Software" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Software" images={carouselImages} />
        </PageContainer>
    );
}
