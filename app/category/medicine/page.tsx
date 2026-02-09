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
    { year: '400 BCE', title: 'Hippocrates', description: 'Father of medicine.' },
    { year: '1796', title: 'Vaccination', description: 'Edward Jenner creates smallpox vaccine.' },
    { year: '1928', title: 'Penicillin', description: 'First antibiotic discovered.' },
    { year: '1953', title: 'DNA Structure', description: 'Watson and Crick discover DNA.' },
    { year: '2020', title: 'mRNA Vaccines', description: 'COVID-19 vaccines developed rapidly.' },
];

export default function MedicinePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💊 Medicine & Healthcare</Title>
                <Subtitle>Medical advances have dramatically increased human lifespan and quality of life.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Hippocratic Oath" year="400 BCE" description="Foundation of medical ethics." inventor="Hippocrates" />
                <TechnologyCard title="Vaccination" year="1796" description="First vaccine for smallpox." inventor="Edward Jenner" />
                <TechnologyCard title="Anesthesia" year="1846" description="Pain-free surgery becomes possible." inventor="William Morton" />
                <TechnologyCard title="Germ Theory" year="1861" description="Understanding disease causation." inventor="Louis Pasteur" />
                <TechnologyCard title="X-Ray" year="1895" description="Medical imaging revolution." inventor="Wilhelm Röntgen" />
                <TechnologyCard title="Penicillin" year="1928" description="First antibiotic medicine." inventor="Alexander Fleming" />
                <TechnologyCard title="DNA Structure" year="1953" description="Blueprint of life discovered." inventor="Watson & Crick" />
                <TechnologyCard title="mRNA Vaccines" year="2020" description="Rapid vaccine development technology." inventor="Katalin Karikó" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Medical History" />
            <Timeline events={timelineEvents} title="Medicine Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Medicine" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Medicine" images={[]} />
        </PageContainer>
    );
}
