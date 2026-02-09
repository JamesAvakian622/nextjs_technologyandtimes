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
    { year: '1690', title: 'First Newspaper', description: 'Publick Occurrences.' },
    { year: '1851', title: 'NY Times', description: 'Major paper founded.' },
    { year: '1896', title: 'Yellow Journalism', description: 'Sensational reporting.' },
    { year: '2000s', title: 'Digital News', description: 'Online journalism rises.' },
    { year: '2020s', title: 'News Crisis', description: 'Print decline continues.' },
];

export default function NewspapersPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📰 Newspapers & Journalism</Title>
                <Subtitle>The history of print journalism and the fourth estate.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="New York Times" year="1851" description="Paper of record." inventor="Henry Raymond" />
                <TechnologyCard title="Washington Post" year="1877" description="Political coverage." inventor="Stilson Hutchins" />
                <TechnologyCard title="Wall Street Journal" year="1889" description="Business journalism." inventor="Charles Dow" />
                <TechnologyCard title="The Guardian" year="1821" description="UK liberal paper." inventor="John Edward Taylor" />
                <TechnologyCard title="Pulitzer Prizes" year="1917" description="Journalism awards." inventor="Joseph Pulitzer" />
                <TechnologyCard title="USA Today" year="1982" description="National paper." inventor="Gannett" />
                <TechnologyCard title="Huffington Post" year="2005" description="Online news pioneer." inventor="Arianna Huffington" />
                <TechnologyCard title="Digital Subscriptions" year="2011" description="Paywalls emerge." inventor="NY Times" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Newspapers" />
            <Timeline events={timelineEvents} title="Journalism Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Newspapers" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Newspapers" images={[]} />
        </PageContainer>
    );
}
