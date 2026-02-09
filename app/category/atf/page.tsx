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
    { year: '1791', title: 'Revenue Act', description: 'Tax collection begins.' },
    { year: '1920', title: 'Prohibition', description: 'ATF role expands.' },
    { year: '1934', title: 'NFA', description: 'Firearm regulation.' },
    { year: '1972', title: 'ATF Created', description: 'Separate bureau formed.' },
    { year: '2003', title: 'DOJ Transfer', description: 'Moved from Treasury.' },
];

export default function ATFPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🔫 ATF (Firearms, Tobacco & Alcohol)</Title>
                <Subtitle>The Bureau of Alcohol, Tobacco, Firearms and Explosives.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="ATF Founded" year="1972" description="Bureau created." inventor="Treasury Dept" />
                <TechnologyCard title="Firearms Regulation" year="1934" description="National Firearms Act." inventor="Congress" />
                <TechnologyCard title="Gun Control Act" year="1968" description="Licensing and registration." inventor="Congress" />
                <TechnologyCard title="Brady Bill" year="1993" description="Background checks." inventor="Congress" />
                <TechnologyCard title="Tobacco Regulation" year="1952" description="Tax enforcement." inventor="ATF" />
                <TechnologyCard title="Alcohol Regulation" year="1933" description="Post-Prohibition era." inventor="ATF" />
                <TechnologyCard title="Explosives" year="1970" description="Licensing required." inventor="Congress" />
                <TechnologyCard title="Arson Investigation" year="Present" description="Fire crime investigation." inventor="ATF" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="ATF History" />
            <Timeline events={timelineEvents} title="ATF Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="ATF" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="ATF" images={[]} />
        </PageContainer>
    );
}
