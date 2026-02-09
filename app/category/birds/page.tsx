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
    { year: '150M BCE', title: 'First Birds', description: 'Archaeopteryx appears.' },
    { year: '66M BCE', title: 'Bird Survival', description: 'Birds survive asteroid.' },
    { year: '1785', title: 'Audubon', description: 'Bird illustration begins.' },
    { year: '1905', title: 'Audubon Society', description: 'Bird conservation starts.' },
    { year: '2020s', title: 'Climate Impact', description: 'Migration patterns change.' },
];

export default function BirdsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦅 Birds</Title>
                <Subtitle>Feathered vertebrates that evolved from dinosaurs and took to the skies.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bald Eagle" year="Present" description="Symbol of the United States." inventor="Nature" />
                <TechnologyCard title="Penguin" year="Present" description="Flightless birds of the Southern Hemisphere." inventor="Nature" />
                <TechnologyCard title="Hummingbird" year="Present" description="Smallest birds, can hover in place." inventor="Nature" />
                <TechnologyCard title="Ostrich" year="Present" description="Largest living bird species." inventor="Nature" />
                <TechnologyCard title="Parrot" year="Present" description="Highly intelligent, can mimic speech." inventor="Nature" />
                <TechnologyCard title="Owl" year="Present" description="Nocturnal predators with exceptional hearing." inventor="Nature" />
                <TechnologyCard title="Flamingo" year="Present" description="Long-legged birds with pink plumage." inventor="Nature" />
                <TechnologyCard title="Peacock" year="Present" description="Spectacular tail feather display." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Birds" />
            <Timeline events={timelineEvents} title="Bird Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Birds" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Birds" images={[]} />
        </PageContainer>
    );
}
