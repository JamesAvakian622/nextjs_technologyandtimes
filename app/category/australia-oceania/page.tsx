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
    { year: '65000 BCE', title: 'Aboriginal Arrival', description: 'First Australians arrive.' },
    { year: '1770', title: 'Cook Lands', description: 'British claim Australia.' },
    { year: '1901', title: 'Federation', description: 'Australian nation formed.' },
    { year: '1973', title: 'Sydney Opera House', description: 'Architectural icon opens.' },
    { year: '2000', title: 'Sydney Olympics', description: 'Games down under.' },
];

export default function AustraliaOceaniaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦘 Australia & Oceania</Title>
                <Subtitle>The island continent and Pacific nations with unique wildlife and cultures.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Australia" year="Present" description="Island continent down under." inventor="Aboriginal Heritage" />
                <TechnologyCard title="New Zealand" year="Present" description="Maori culture meets modernity." inventor="Polynesian Settlement" />
                <TechnologyCard title="Great Barrier Reef" year="Present" description="World's largest coral system." inventor="Nature" />
                <TechnologyCard title="Uluru" year="Present" description="Sacred Aboriginal rock formation." inventor="Nature" />
                <TechnologyCard title="Sydney Opera House" year="1973" description="Iconic architectural masterpiece." inventor="Jørn Utzon" />
                <TechnologyCard title="Polynesian Triangle" year="Present" description="Pacific island cultures." inventor="Polynesian Navigators" />
                <TechnologyCard title="Papua New Guinea" year="Present" description="Incredible cultural diversity." inventor="Melanesian Heritage" />
                <TechnologyCard title="Fiji" year="Present" description="Pacific island paradise." inventor="Fiji Islands" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Australia & Oceania" />
            <Timeline events={timelineEvents} title="Oceania Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Australia Oceania" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Australia Oceania" images={[]} />
        </PageContainer>
    );
}
