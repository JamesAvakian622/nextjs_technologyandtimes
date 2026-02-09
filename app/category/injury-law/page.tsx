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
    { year: '1800s', title: 'Personal Injury Law', description: 'Tort law develops.' },
    { year: '1960s', title: 'Consumer Protection', description: 'Class action lawsuits.' },
    { year: '1980s', title: 'White Collar Crime', description: 'Financial fraud prosecution.' },
    { year: '2000s', title: 'Mass Tort', description: 'Large-scale injury cases.' },
    { year: '2020s', title: 'Digital Crime', description: 'Cybercrime and fraud.' },
];

export default function InjuryLawPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏥 Injury, Accident, Financial & Criminal Law</Title>
                <Subtitle>Legal specializations dealing with harm, accidents, and criminal matters.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Personal Injury" year="1800s" description="Accident compensation." inventor="Tort Law" />
                <TechnologyCard title="Medical Malpractice" year="1800s" description="Healthcare negligence." inventor="Medical Law" />
                <TechnologyCard title="Auto Accidents" year="1900s" description="Vehicle collision claims." inventor="Insurance Law" />
                <TechnologyCard title="Workers Compensation" year="1911" description="Workplace injury benefits." inventor="Labor Law" />
                <TechnologyCard title="Financial Crimes" year="1930s" description="Fraud and embezzlement." inventor="Criminal Law" />
                <TechnologyCard title="Securities Fraud" year="1934" description="Investment deception." inventor="SEC" />
                <TechnologyCard title="Criminal Defense" year="Ancient" description="Defending accused." inventor="Legal System" />
                <TechnologyCard title="White Collar Crime" year="1939" description="Corporate crimes." inventor="Edwin Sutherland" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Injury & Criminal Law" />
            <Timeline events={timelineEvents} title="Legal Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Injury Law" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Injury Law" images={[]} />
        </PageContainer>
    );
}
