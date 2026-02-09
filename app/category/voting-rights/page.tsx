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
    { year: '1920', title: 'Women Vote', description: '19th Amendment ratified.' },
    { year: '1965', title: 'Voting Rights Act', description: 'Protects minority voters.' },
    { year: '1971', title: 'Age 18 Vote', description: '26th Amendment.' },
    { year: '2000', title: 'Florida Recount', description: 'Contested election.' },
    { year: '2020', title: 'Record Turnout', description: 'Most voters in US history.' },
];

export default function VotingRightsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🗳️ Voting Rights</Title>
                <Subtitle>The ongoing struggle for universal suffrage and democratic participation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="15th Amendment" year="1870" description="African American men can vote." inventor="U.S. Congress" />
                <TechnologyCard title="19th Amendment" year="1920" description="Women gain right to vote." inventor="Suffragists" />
                <TechnologyCard title="Civil Rights Act" year="1964" description="Outlawed discrimination." inventor="U.S. Congress" />
                <TechnologyCard title="Voting Rights Act" year="1965" description="Protected minority voters." inventor="LBJ/Congress" />
                <TechnologyCard title="26th Amendment" year="1971" description="18-year-olds can vote." inventor="U.S. Congress" />
                <TechnologyCard title="Motor Voter Act" year="1993" description="Easier voter registration." inventor="U.S. Congress" />
                <TechnologyCard title="Help America Vote" year="2002" description="Modernized voting." inventor="U.S. Congress" />
                <TechnologyCard title="Voting Access" year="Present" description="Ongoing debates continue." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Voting Rights" />
            <Timeline events={timelineEvents} title="Voting Rights Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Voting Rights" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Voting Rights" images={[]} />
        </PageContainer>
    );
}
