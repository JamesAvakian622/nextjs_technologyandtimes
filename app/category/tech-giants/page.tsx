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
    { year: '1976', title: 'Apple Founded', description: 'Jobs and Wozniak in a garage.' },
    { year: '1998', title: 'Google Founded', description: 'Page and Brin revolutionize search.' },
    { year: '2004', title: 'Facebook', description: 'Social networking goes global.' },
    { year: '2007', title: 'iPhone', description: 'Apple transforms mobile.' },
    { year: '2020s', title: 'AI Era', description: 'Tech giants race for AI dominance.' },
];

export default function TechGiantsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💼 Tech Giants</Title>
                <Subtitle>The technology companies that have shaped our digital world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Apple" year="1976" description="Consumer electronics and software giant." inventor="Steve Jobs, Steve Wozniak" />
                <TechnologyCard title="Microsoft" year="1975" description="Windows and Office software empire." inventor="Bill Gates, Paul Allen" />
                <TechnologyCard title="Amazon" year="1994" description="From bookstore to everything store." inventor="Jeff Bezos" />
                <TechnologyCard title="Google" year="1998" description="Search engine and advertising powerhouse." inventor="Larry Page, Sergey Brin" />
                <TechnologyCard title="Facebook/Meta" year="2004" description="Social networking giant." inventor="Mark Zuckerberg" />
                <TechnologyCard title="Tesla" year="2003" description="Electric vehicles and clean energy." inventor="Elon Musk" />
                <TechnologyCard title="Netflix" year="1997" description="Streaming entertainment revolution." inventor="Reed Hastings" />
                <TechnologyCard title="Nvidia" year="1993" description="GPU and AI chip leader." inventor="Jensen Huang" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Tech Giants History" />
            <Timeline events={timelineEvents} title="Tech Giants Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Tech Giants" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Tech Giants" images={[]} />
        </PageContainer>
    );
}
