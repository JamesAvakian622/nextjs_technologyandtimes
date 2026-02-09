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
    { url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800', title: 'iPhone', description: 'Apple smartphone' },
    { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Android Phone', description: 'Modern smartphone' },
    { url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800', title: 'Phone Apps', description: 'Mobile applications' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1200', title: 'Smartphone Era', description: 'From calls to pocket computers' },
    { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200', title: 'Mobile Revolution', description: 'Billions of devices worldwide' },
];

const timelineEvents = [
    { year: '1973', title: 'First Cell Call', description: 'Martin Cooper makes first mobile call.' },
    { year: '1983', title: 'Motorola DynaTAC', description: 'First commercial cell phone.' },
    { year: '1992', title: 'SMS Messaging', description: 'First text message sent.' },
    { year: '2007', title: 'iPhone', description: 'Apple reinvents the smartphone.' },
    { year: '2008', title: 'Android', description: 'Google releases Android OS.' },
    { year: '2019', title: '5G Networks', description: 'Next generation connectivity.' },
];

export default function CellPhonesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📱 Cell Phones</Title>
                <Subtitle>From brick phones to smartphones, mobile technology has connected the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Motorola DynaTAC" year="1983" description="First commercial handheld cell phone, weighed 2.5 lbs." inventor="Motorola" />
                <TechnologyCard title="Nokia 3310" year="2000" description="Legendary indestructible phone with Snake game." inventor="Nokia" />
                <TechnologyCard title="BlackBerry" year="2002" description="QWERTY keyboard revolutionized mobile email." inventor="RIM" />
                <TechnologyCard title="Motorola RAZR" year="2004" description="Iconic flip phone design, best-selling clamshell." inventor="Motorola" />
                <TechnologyCard title="iPhone" year="2007" description="Touchscreen smartphone that changed everything." inventor="Apple" />
                <TechnologyCard title="Samsung Galaxy" year="2009" description="Android flagship competing with iPhone." inventor="Samsung" />
                <TechnologyCard title="Google Pixel" year="2016" description="Pure Android experience with AI features." inventor="Google" />
                <TechnologyCard title="Foldable Phones" year="2019" description="Samsung Fold pioneered new form factor." inventor="Samsung" />
            </Grid>
            <YouTubeEmbed videoId="B_dj4UxhTSg" title="Evolution of Cell Phones" />
            <Timeline events={timelineEvents} title="Mobile Phone Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cell Phones" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cell Phones" images={carouselImages} />
        </PageContainer>
    );
}
