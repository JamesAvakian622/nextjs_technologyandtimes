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
    { year: '1440', title: 'Printing Press', description: 'Gutenberg enables mass communication.' },
    { year: '1837', title: 'Telegraph', description: 'Electrical communication begins.' },
    { year: '1895', title: 'Radio', description: 'Wireless communication invented.' },
    { year: '1927', title: 'Television', description: 'Visual broadcasting begins.' },
    { year: '1991', title: 'World Wide Web', description: 'Internet for everyone.' },
];

export default function CommunicationsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📡 Communications & Media</Title>
                <Subtitle>From smoke signals to 5G, human communication technology has connected the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Printing Press" year="1440" description="Mass production of books and information." inventor="Johannes Gutenberg" />
                <TechnologyCard title="Telegraph" year="1837" description="First electrical communication system." inventor="Samuel Morse" />
                <TechnologyCard title="Radio" year="1895" description="Wireless communication technology." inventor="Guglielmo Marconi" />
                <TechnologyCard title="Television" year="1927" description="Visual broadcasting entertainment." inventor="Philo Farnsworth" />
                <TechnologyCard title="Satellite Communication" year="1962" description="Global communication via space." inventor="NASA/AT&T" />
                <TechnologyCard title="Email" year="1971" description="Electronic mail system." inventor="Ray Tomlinson" />
                <TechnologyCard title="World Wide Web" year="1991" description="Internet browser technology." inventor="Tim Berners-Lee" />
                <TechnologyCard title="Social Media" year="2004" description="Facebook launches social networking." inventor="Mark Zuckerberg" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Communications History" />
            <Timeline events={timelineEvents} title="Communications Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Communications" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Communications" images={[]} />
        </PageContainer>
    );
}
