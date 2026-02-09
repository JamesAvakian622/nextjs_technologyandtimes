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
    { year: '200000 BCE', title: 'Human Origins', description: 'Homo sapiens in Africa.' },
    { year: '3000 BCE', title: 'Ancient Egypt', description: 'Nile civilization flourishes.' },
    { year: '1884', title: 'Berlin Conference', description: 'European colonization begins.' },
    { year: '1963', title: 'OAU Founded', description: 'African unity movement.' },
    { year: '2000s', title: 'African Rising', description: 'Economic growth accelerates.' },
];

export default function AfricaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦁 Africa</Title>
                <Subtitle>The birthplace of humanity with diverse cultures and landscapes.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ancient Egypt" year="3100 BCE" description="Pyramids and pharaohs." inventor="Nile Valley" />
                <TechnologyCard title="Great Zimbabwe" year="1100-1450 CE" description="Medieval African city." inventor="Shona Civilization" />
                <TechnologyCard title="Mali Empire" year="1235-1600" description="Golden age of West Africa." inventor="Mansa Musa" />
                <TechnologyCard title="Ethiopian Empire" year="1270-1974" description="Ancient Christian kingdom." inventor="Solomonic Dynasty" />
                <TechnologyCard title="South Africa" year="1994" description="End of apartheid." inventor="Nelson Mandela" />
                <TechnologyCard title="Serengeti" year="Present" description="World's greatest wildlife." inventor="Nature" />
                <TechnologyCard title="Victoria Falls" year="Present" description="World's largest waterfall." inventor="Nature" />
                <TechnologyCard title="Sahara Desert" year="Present" description="World's largest hot desert." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Africa" />
            <Timeline events={timelineEvents} title="African Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Africa" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Africa" images={[]} />
        </PageContainer>
    );
}
