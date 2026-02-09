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
    { year: '1787', title: 'Constitution', description: 'Federal system established.' },
    { year: '1789', title: 'First Congress', description: 'Government begins.' },
    { year: '1803', title: 'Judicial Review', description: 'Marbury v. Madison.' },
    { year: '1913', title: 'Federal Reserve', description: 'Central bank created.' },
    { year: '2020s', title: 'Modern Governance', description: 'Digital government era.' },
];

export default function FederalGovtPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏛️ Federal Government</Title>
                <Subtitle>The structure and history of the United States federal government.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Executive Branch" year="1789" description="President and Cabinet." inventor="U.S. Constitution" />
                <TechnologyCard title="Legislative Branch" year="1789" description="Congress makes laws." inventor="U.S. Constitution" />
                <TechnologyCard title="Judicial Branch" year="1789" description="Supreme Court." inventor="U.S. Constitution" />
                <TechnologyCard title="Cabinet Departments" year="1789" description="Executive agencies." inventor="Washington" />
                <TechnologyCard title="Federal Agencies" year="1800s" description="Government bureaus." inventor="Congress" />
                <TechnologyCard title="National Security" year="1947" description="NSC and CIA created." inventor="Truman" />
                <TechnologyCard title="Federal Budget" year="Annual" description="Government spending." inventor="OMB" />
                <TechnologyCard title="Federal Courts" year="1789" description="Court system." inventor="Judiciary Act" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Federal Government" />
            <Timeline events={timelineEvents} title="Federal Government Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Federal Government" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Federal Government" images={[]} />
        </PageContainer>
    );
}
