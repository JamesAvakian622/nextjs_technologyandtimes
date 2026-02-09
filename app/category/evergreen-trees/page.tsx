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
    { year: '430M BCE', title: 'First Plants', description: 'Plants colonize land.' },
    { year: '370M BCE', title: 'First Trees', description: 'Forests emerge.' },
    { year: '130M BCE', title: 'Flowering Plants', description: 'Angiosperms appear.' },
    { year: '1700s', title: 'Botany Science', description: 'Plant classification begins.' },
    { year: '2020s', title: 'Reforestation', description: 'Conservation efforts.' },
];

export default function EvergreenTreesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌲 Plants & Trees</Title>
                <Subtitle>The green foundation of life on Earth, from tiny mosses to giant sequoias.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Giant Sequoia" year="Present" description="Largest living organisms." inventor="Nature" />
                <TechnologyCard title="Coast Redwood" year="Present" description="Tallest trees on Earth." inventor="Nature" />
                <TechnologyCard title="Pine Trees" year="Present" description="Evergreen conifers." inventor="Nature" />
                <TechnologyCard title="Oak Trees" year="Present" description="Iconic hardwood trees." inventor="Nature" />
                <TechnologyCard title="Bamboo" year="Present" description="Fastest growing plant." inventor="Nature" />
                <TechnologyCard title="Rainforest Trees" year="Present" description="Tropical biodiversity." inventor="Nature" />
                <TechnologyCard title="Venus Flytrap" year="Present" description="Carnivorous plant." inventor="Nature" />
                <TechnologyCard title="Cacti" year="Present" description="Desert-adapted plants." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Plants and Trees" />
            <Timeline events={timelineEvents} title="Plant Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Plants" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Plants" images={[]} />
        </PageContainer>
    );
}
