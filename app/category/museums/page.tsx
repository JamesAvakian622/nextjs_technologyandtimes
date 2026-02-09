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
    { year: '1683', title: 'Ashmolean Museum', description: 'First public museum.' },
    { year: '1793', title: 'Louvre Opens', description: 'Paris art museum public.' },
    { year: '1870', title: 'Metropolitan Museum', description: 'NYC art museum opens.' },
    { year: '1959', title: 'Guggenheim', description: 'Wright\'s spiral museum.' },
    { year: '1997', title: 'Guggenheim Bilbao', description: 'Museum architecture icon.' },
];

export default function MuseumsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏛️ Museums</Title>
                <Subtitle>World's great museums preserving art, history, science, and culture.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Louvre" year="1793" description="World's largest art museum in Paris." inventor="French Government" />
                <TechnologyCard title="British Museum" year="1753" description="London museum of human history." inventor="Sir Hans Sloane" />
                <TechnologyCard title="Metropolitan Museum" year="1870" description="NYC's largest art museum." inventor="John Jay" />
                <TechnologyCard title="Smithsonian" year="1846" description="World's largest museum complex." inventor="James Smithson" />
                <TechnologyCard title="Vatican Museums" year="1506" description="Art collections of the popes." inventor="Pope Julius II" />
                <TechnologyCard title="Hermitage" year="1764" description="Russian art and culture museum." inventor="Catherine the Great" />
                <TechnologyCard title="Guggenheim NYC" year="1959" description="Frank Lloyd Wright's spiral museum." inventor="Solomon Guggenheim" />
                <TechnologyCard title="MoMA" year="1929" description="Museum of Modern Art in NYC." inventor="Abby Aldrich Rockefeller" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Museums History" />
            <Timeline events={timelineEvents} title="Museums Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Museums" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Museums" images={[]} />
        </PageContainer>
    );
}
