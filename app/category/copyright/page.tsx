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
    { year: '1710', title: 'Statute of Anne', description: 'First copyright law.' },
    { year: '1790', title: 'US Copyright Act', description: 'American protection.' },
    { year: '1976', title: 'Copyright Act', description: 'Modern copyright law.' },
    { year: '1998', title: 'DMCA', description: 'Digital protection.' },
    { year: '2020s', title: 'AI Copyright', description: 'New challenges emerge.' },
];

export default function CopyrightPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>©️ Copyright</Title>
                <Subtitle>Legal protection for creative works and intellectual content.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Literary Works" year="1710" description="Books and writings." inventor="Statute of Anne" />
                <TechnologyCard title="Musical Works" year="1790" description="Songs and compositions." inventor="Copyright Act" />
                <TechnologyCard title="Visual Arts" year="1790" description="Images and artwork." inventor="Copyright Act" />
                <TechnologyCard title="Software" year="1980" description="Computer programs." inventor="Congress" />
                <TechnologyCard title="Film & Video" year="1912" description="Motion pictures." inventor="Congress" />
                <TechnologyCard title="Fair Use" year="1976" description="Limited use exceptions." inventor="Courts" />
                <TechnologyCard title="DMCA" year="1998" description="Digital protections." inventor="Congress" />
                <TechnologyCard title="Creative Commons" year="2001" description="Open licensing." inventor="Lawrence Lessig" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Copyright" />
            <Timeline events={timelineEvents} title="Copyright Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Copyright" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Copyright" images={[]} />
        </PageContainer>
    );
}
