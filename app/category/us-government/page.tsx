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
    { year: '1776', title: 'Declaration of Independence', description: 'United States founded.' },
    { year: '1787', title: 'Constitution', description: 'Framework of government.' },
    { year: '1791', title: 'Bill of Rights', description: 'First 10 amendments.' },
    { year: '1863', title: 'Emancipation Proclamation', description: 'End of slavery.' },
    { year: '1964', title: 'Civil Rights Act', description: 'Landmark legislation.' },
];

export default function UsGovernmentPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏛️ U.S. Government</Title>
                <Subtitle>The structure and evolution of the United States federal government.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Declaration of Independence" year="1776" description="Founded the United States of America." inventor="Thomas Jefferson" />
                <TechnologyCard title="U.S. Constitution" year="1787" description="Framework for American government." inventor="Founding Fathers" />
                <TechnologyCard title="Bill of Rights" year="1791" description="First 10 amendments protecting freedoms." inventor="James Madison" />
                <TechnologyCard title="Supreme Court" year="1789" description="Highest court in the land." inventor="Judiciary Act" />
                <TechnologyCard title="Emancipation Proclamation" year="1863" description="Freed enslaved people in rebel states." inventor="Abraham Lincoln" />
                <TechnologyCard title="19th Amendment" year="1920" description="Women's right to vote." inventor="Suffragettes" />
                <TechnologyCard title="Civil Rights Act" year="1964" description="Prohibited discrimination." inventor="Lyndon B. Johnson" />
                <TechnologyCard title="Voting Rights Act" year="1965" description="Protected minority voting rights." inventor="Congress" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="U.S. Government History" />
            <Timeline events={timelineEvents} title="U.S. Government Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="U.S. Government" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="U.S. Government" images={[]} />
        </PageContainer>
    );
}
