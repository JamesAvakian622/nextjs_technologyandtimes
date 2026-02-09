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
    { year: '1776', title: 'Independence', description: 'United States founded.' },
    { year: '1803', title: 'Louisiana Purchase', description: 'Territory doubles.' },
    { year: '1861', title: 'Civil War', description: 'Union preserved.' },
    { year: '1969', title: 'Moon Landing', description: 'American achievement.' },
    { year: '2001', title: '9/11', description: 'Terrorist attacks change nation.' },
];

export default function AmericanHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦅 American History</Title>
                <Subtitle>The story of the United States from colonial times to the present day.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Colonial America" year="1607-1776" description="European settlement and growth." inventor="British Colonists" />
                <TechnologyCard title="American Revolution" year="1775-1783" description="Independence from Britain." inventor="Founding Fathers" />
                <TechnologyCard title="Constitution" year="1787" description="Framework of American government." inventor="Constitutional Convention" />
                <TechnologyCard title="Civil War" year="1861-1865" description="Preserved Union, ended slavery." inventor="Abraham Lincoln" />
                <TechnologyCard title="Industrial Revolution" year="1870s-1920s" description="America becomes industrial power." inventor="Industrialists" />
                <TechnologyCard title="World Wars" year="1917-1945" description="America emerges as superpower." inventor="U.S. Military" />
                <TechnologyCard title="Civil Rights Movement" year="1954-1968" description="Fight for racial equality." inventor="MLK Jr., Rosa Parks" />
                <TechnologyCard title="Space Age" year="1969" description="First humans on the Moon." inventor="NASA" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="American History" />
            <Timeline events={timelineEvents} title="American History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="American History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="American History" images={[]} />
        </PageContainer>
    );
}
