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
    { year: '387 BCE', title: 'Plato\'s Academy', description: 'First formal school.' },
    { year: '1088', title: 'University Bologna', description: 'First European university.' },
    { year: '1636', title: 'Harvard', description: 'First US university.' },
    { year: '1862', title: 'Land Grant Act', description: 'Public universities expand.' },
    { year: '2012', title: 'MOOCs', description: 'Online education rises.' },
];

export default function EducationPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎓 Education</Title>
                <Subtitle>The systems and institutions that pass knowledge from generation to generation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Ancient Schools" year="3000 BCE" description="Scribal training in Sumer." inventor="Mesopotamia" />
                <TechnologyCard title="Universities" year="1088" description="First European university." inventor="Bologna, Italy" />
                <TechnologyCard title="Public Education" year="1600s" description="Mass education begins." inventor="Prussia" />
                <TechnologyCard title="Harvard" year="1636" description="First American university." inventor="Massachusetts Colony" />
                <TechnologyCard title="Montessori" year="1907" description="Child-centered education." inventor="Maria Montessori" />
                <TechnologyCard title="Khan Academy" year="2008" description="Free online education." inventor="Salman Khan" />
                <TechnologyCard title="Coursera/edX" year="2012" description="University courses online." inventor="Various" />
                <TechnologyCard title="AI Tutoring" year="2020s" description="Personalized learning." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Education" />
            <Timeline events={timelineEvents} title="Education Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Education" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Education" images={[]} />
        </PageContainer>
    );
}
