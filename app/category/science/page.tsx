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
    { year: 'Ancient', title: 'Natural Philosophy', description: 'Origins of science.' },
    { year: '1600s', title: 'Scientific Revolution', description: 'Modern science begins.' },
    { year: '1800s', title: 'Specialization', description: 'Fields diverge.' },
    { year: '1900s', title: 'Quantum & Relativity', description: 'Physics revolution.' },
    { year: '2000s', title: 'Big Data Science', description: 'Computational methods.' },
];

export default function SciencePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🔬 Science</Title>
                <Subtitle>The systematic study of the natural world through observation and experimentation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Scientific Method" year="1600s" description="Systematic inquiry." inventor="Francis Bacon" />
                <TechnologyCard title="Physics" year="Ancient" description="Study of matter and energy." inventor="Various" />
                <TechnologyCard title="Chemistry" year="Ancient" description="Study of substances." inventor="Robert Boyle" />
                <TechnologyCard title="Biology" year="Ancient" description="Study of life." inventor="Aristotle" />
                <TechnologyCard title="Astronomy" year="Ancient" description="Study of cosmos." inventor="Various" />
                <TechnologyCard title="Geology" year="1700s" description="Study of Earth." inventor="James Hutton" />
                <TechnologyCard title="Peer Review" year="1665" description="Scientific validation." inventor="Royal Society" />
                <TechnologyCard title="STEM Education" year="2000s" description="Science education focus." inventor="NSF" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Science" />
            <Timeline events={timelineEvents} title="Science Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Science" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Science" images={[]} />
        </PageContainer>
    );
}
