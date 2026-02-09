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
    { year: '1888', title: 'Edison Films', description: 'Thomas Edison creates motion pictures.' },
    { year: '1927', title: 'The Jazz Singer', description: 'First talking picture.' },
    { year: '1939', title: 'Golden Age', description: 'Gone with the Wind, Wizard of Oz.' },
    { year: '1977', title: 'Star Wars', description: 'Blockbuster era begins.' },
    { year: '1995', title: 'Toy Story', description: 'First fully CGI feature film.' },
];

export default function MoviesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎬 Movies & Actors</Title>
                <Subtitle>From silent films to streaming, cinema has captivated audiences for over a century.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Motion Pictures" year="1888" description="Edison creates the kinetoscope." inventor="Thomas Edison" />
                <TechnologyCard title="Hollywood Founded" year="1910" description="Film industry moves to California." inventor="Various" />
                <TechnologyCard title="Charlie Chaplin" year="1914" description="Silent film comedy legend." inventor="Charlie Chaplin" />
                <TechnologyCard title="The Jazz Singer" year="1927" description="First feature-length talkie." inventor="Warner Bros" />
                <TechnologyCard title="Technicolor" year="1932" description="Color film becomes mainstream." inventor="Herbert Kalmus" />
                <TechnologyCard title="Star Wars" year="1977" description="Blockbuster era and special effects revolution." inventor="George Lucas" />
                <TechnologyCard title="Pixar" year="1995" description="Computer animation transforms filmmaking." inventor="John Lasseter" />
                <TechnologyCard title="Netflix Streaming" year="2007" description="Digital streaming replaces physical media." inventor="Netflix" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Movie History" />
            <Timeline events={timelineEvents} title="Movies Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Movies" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Movies" images={[]} />
        </PageContainer>
    );
}
