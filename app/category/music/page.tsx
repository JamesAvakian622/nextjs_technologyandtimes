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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800', title: 'Guitar', description: 'Electric guitar' },
    { url: 'https://images.unsplash.com/photo-1465821185615-20b3c260f655?w=800', title: 'Concert', description: 'Live performance' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200', title: 'Music Evolution', description: 'From classical to digital' },
];

const timelineEvents = [
    { year: '1877', title: 'Phonograph', description: 'Sound recording invented.' },
    { year: '1920s', title: 'Radio Era', description: 'Music broadcasting begins.' },
    { year: '1954', title: 'Rock and Roll', description: 'Elvis changes music forever.' },
    { year: '1981', title: 'MTV Launch', description: 'Music videos transform industry.' },
    { year: '2003', title: 'iTunes Store', description: 'Digital music purchases.' },
];

export default function MusicPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎸 Music & Artists</Title>
                <Subtitle>From classical composers to modern pop stars, music has always been the universal language.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Classical Music" year="1600s-1900s" description="Mozart, Beethoven, Bach defined Western music." inventor="European Composers" />
                <TechnologyCard title="Jazz" year="1900s" description="Born in New Orleans, defined American culture." inventor="Louis Armstrong, Duke Ellington" />
                <TechnologyCard title="Rock and Roll" year="1950s" description="Elvis, Chuck Berry revolutionized music." inventor="Elvis Presley" />
                <TechnologyCard title="The Beatles" year="1960s" description="British Invasion changed popular music." inventor="John, Paul, George, Ringo" />
                <TechnologyCard title="Hip Hop" year="1970s" description="Born in the Bronx, became global phenomenon." inventor="DJ Kool Herc" />
                <TechnologyCard title="MTV" year="1981" description="Music videos transform the industry." inventor="MTV Networks" />
                <TechnologyCard title="Digital Music" year="2000s" description="iTunes, Spotify revolutionize distribution." inventor="Various" />
                <TechnologyCard title="Streaming Era" year="2010s" description="Spotify, Apple Music dominate music consumption." inventor="Daniel Ek, Apple" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Music History" />
            <Timeline events={timelineEvents} title="Music Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Music" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Music" images={carouselImages} />
        </PageContainer>
    );
}
