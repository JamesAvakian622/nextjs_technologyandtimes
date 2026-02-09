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
    { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', title: 'Tropical Fish', description: 'Colorful reef dwellers' },
    { url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800', title: 'Shark', description: 'Ocean apex predator' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200', title: 'Underwater World', description: 'Diverse fish species' },
];

const timelineEvents = [
    { year: '530M BC', title: 'First Fish', description: 'Jawless fish appear.' },
    { year: '400M BC', title: 'Jawed Fish', description: 'Sharks and bony fish evolve.' },
    { year: '250M BC', title: 'Teleosts', description: 'Modern bony fish dominate.' },
    { year: 'Present', title: 'Overfishing', description: '30% of stocks overexploited.' },
];

export default function FishPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐟 Fish</Title>
                <Subtitle>Aquatic vertebrates with gills and fins - from tiny guppies to great white sharks.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Great White Shark" year="Carcharodon carcharias" description="Apex predator, up to 20 feet." inventor="Oceans" />
                <TechnologyCard title="Bluefin Tuna" year="Thunnus thynnus" description="Fast swimmer, prized for sushi." inventor="Atlantic/Pacific" />
                <TechnologyCard title="Clownfish" year="Amphiprion" description="Lives in sea anemones, 'Finding Nemo'." inventor="Indo-Pacific" />
                <TechnologyCard title="Salmon" year="Salmonidae" description="Amazing migration, spawns in rivers." inventor="N. Atlantic/Pacific" />
                <TechnologyCard title="Goldfish" year="Carassius auratus" description="Popular pet for 1000+ years." inventor="Domesticated China" />
                <TechnologyCard title="Betta Fish" year="Betta splendens" description="Beautiful fighting fish." inventor="Southeast Asia" />
                <TechnologyCard title="Ocean Sunfish" year="Mola mola" description="Heaviest bony fish, 5000+ lbs." inventor="Tropical Oceans" />
                <TechnologyCard title="Electric Eel" year="Electrophorus electricus" description="Can generate 860 volts." inventor="South America" />
            </Grid>
            <YouTubeEmbed videoId="HG7YRCmHTkI" title="Amazing Fish Documentary" />
            <Timeline events={timelineEvents} title="Fish Evolution" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Fish" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Fish" images={carouselImages} />
        </PageContainer>
    );
}
