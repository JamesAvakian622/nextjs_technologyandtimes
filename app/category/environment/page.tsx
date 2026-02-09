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
    { year: '1970', title: 'Earth Day', description: 'Environmental movement begins.' },
    { year: '1987', title: 'Montreal Protocol', description: 'Ozone protection agreement.' },
    { year: '1997', title: 'Kyoto Protocol', description: 'Climate change treaty.' },
    { year: '2015', title: 'Paris Agreement', description: 'Global climate action.' },
    { year: '2020s', title: 'Net Zero', description: 'Carbon neutrality goals.' },
];

export default function EnvironmentPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌱 Environment & Climate</Title>
                <Subtitle>Understanding our planet's ecosystems and the fight against climate change.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Climate Science" year="1896" description="Arrhenius predicts greenhouse effect." inventor="Svante Arrhenius" />
                <TechnologyCard title="Earth Day" year="1970" description="Environmental awareness movement." inventor="Gaylord Nelson" />
                <TechnologyCard title="EPA Created" year="1970" description="U.S. Environmental Protection Agency." inventor="Richard Nixon" />
                <TechnologyCard title="Montreal Protocol" year="1987" description="Protected the ozone layer." inventor="United Nations" />
                <TechnologyCard title="IPCC" year="1988" description="Intergovernmental Panel on Climate Change." inventor="WMO/UNEP" />
                <TechnologyCard title="Kyoto Protocol" year="1997" description="First binding climate treaty." inventor="United Nations" />
                <TechnologyCard title="Paris Agreement" year="2015" description="Limit warming to 1.5°C." inventor="195 Nations" />
                <TechnologyCard title="Green New Deal" year="2019" description="Modern environmental policy proposal." inventor="AOC" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Environment" />
            <Timeline events={timelineEvents} title="Environment Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Environment" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Environment" images={[]} />
        </PageContainer>
    );
}
