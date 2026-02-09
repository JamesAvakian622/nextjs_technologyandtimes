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
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Microchip', description: 'Semiconductor technology' },
    { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', title: 'Data Center', description: 'Cloud computing infrastructure' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Semiconductors', description: 'Foundation of modern tech' },
    { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200', title: 'Cloud Computing', description: 'Powering the digital world' },
];

const timelineEvents = [
    { year: '1976', title: 'Apple Founded', description: 'Jobs and Wozniak start Apple.' },
    { year: '1998', title: 'Google Inc.', description: 'Search engine incorporates.' },
    { year: '2004', title: 'Facebook', description: 'Social network launches.' },
    { year: '2010', title: 'Instagram', description: 'Photo sharing app debuts.' },
    { year: '2022', title: 'ChatGPT', description: 'Generative AI goes mainstream.' },
];

export default function CorporationsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏢 Corporations</Title>
                <Subtitle>The companies that shaped our world, from industrial giants to tech innovators.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Apple Inc." year="1976-Present" description="iPhone, Mac, iPad revolutionized personal computing." inventor="Steve Jobs" />
                <TechnologyCard title="Microsoft" year="1975-Present" description="Windows, Office, Azure cloud computing giant." inventor="Bill Gates" />
                <TechnologyCard title="Google (Alphabet)" year="1998-Present" description="Search, Android, YouTube, AI research leader." inventor="Page & Brin" />
                <TechnologyCard title="Amazon" year="1994-Present" description="E-commerce, AWS cloud, Alexa AI assistant." inventor="Jeff Bezos" />
                <TechnologyCard title="Meta (Facebook)" year="2004-Present" description="Facebook, Instagram, WhatsApp, VR." inventor="Mark Zuckerberg" />
                <TechnologyCard title="Tesla" year="2003-Present" description="Electric vehicles, solar energy, AI." inventor="Elon Musk" />
                <TechnologyCard title="NVIDIA" year="1993-Present" description="GPUs powering AI, gaming, and data centers." inventor="Jensen Huang" />
                <TechnologyCard title="OpenAI" year="2015-Present" description="ChatGPT, GPT-4, leading AI research." inventor="Sam Altman" />
            </Grid>
            <YouTubeEmbed videoId="hAqcxHNRiQA" title="History of Tech Giants" />
            <Timeline events={timelineEvents} title="Tech Corporation Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Corporations" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Corporations" images={carouselImages} />
        </PageContainer>
    );
}
