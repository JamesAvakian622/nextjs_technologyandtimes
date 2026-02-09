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
    { url: 'https://images.unsplash.com/photo-1501776192086-602832fae6e6?w=800', title: 'White House', description: 'Executive residence' },
    { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800', title: 'Capitol', description: 'US Congress' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1501776192086-602832fae6e6?w=1200', title: 'The White House', description: 'Home of US Presidents since 1800' },
    { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200', title: 'US Capitol', description: 'Legislative branch headquarters' },
];

const timelineEvents = [
    { year: '1789', title: 'Washington', description: 'First President inaugurated.' },
    { year: '1861', title: 'Lincoln', description: 'Civil War and abolition of slavery.' },
    { year: '1933', title: 'FDR', description: 'New Deal and WWII leadership.' },
    { year: '1969', title: 'Nixon', description: 'Moon landing, Watergate.' },
    { year: '2009', title: 'Obama', description: 'First African American President.' },
];

export default function PresidentsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🇺🇸 U.S. Presidents</Title>
                <Subtitle>Leaders who shaped America from George Washington to the present day.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="George Washington" year="1789-1797" description="First President, established many executive traditions." inventor="1st President" />
                <TechnologyCard title="Thomas Jefferson" year="1801-1809" description="Declaration author, Louisiana Purchase." inventor="3rd President" />
                <TechnologyCard title="Abraham Lincoln" year="1861-1865" description="Preserved the Union, abolished slavery." inventor="16th President" />
                <TechnologyCard title="Theodore Roosevelt" year="1901-1909" description="Progressive era, national parks, Panama Canal." inventor="26th President" />
                <TechnologyCard title="Franklin D. Roosevelt" year="1933-1945" description="New Deal, WWII leadership, only 4-term president." inventor="32nd President" />
                <TechnologyCard title="John F. Kennedy" year="1961-1963" description="Space race, Cuban Missile Crisis." inventor="35th President" />
                <TechnologyCard title="Ronald Reagan" year="1981-1989" description="Cold War victory, economic policies." inventor="40th President" />
                <TechnologyCard title="Barack Obama" year="2009-2017" description="First African American President, ACA." inventor="44th President" />
            </Grid>
            <YouTubeEmbed videoId="DhYKo2LxfY4" title="U.S. Presidents Documentary" />
            <Timeline events={timelineEvents} title="Presidential Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Presidents" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Presidents" images={carouselImages} />
        </PageContainer>
    );
}
