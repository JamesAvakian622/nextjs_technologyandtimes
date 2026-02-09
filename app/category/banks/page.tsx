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
    { year: '1792', title: 'NYSE', description: 'New York Stock Exchange founded.' },
    { year: '1913', title: 'Federal Reserve', description: 'U.S. central bank created.' },
    { year: '1929', title: 'Stock Market Crash', description: 'Great Depression begins.' },
    { year: '2008', title: 'Financial Crisis', description: 'Global banking crisis.' },
    { year: '2020s', title: 'Fintech Revolution', description: 'Digital finance transforms banking.' },
];

export default function BanksPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏦 Banks & Finance</Title>
                <Subtitle>The institutions that power the global financial system.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bank of England" year="1694" description="World's second oldest central bank." inventor="William Paterson" />
                <TechnologyCard title="JPMorgan Chase" year="1799" description="Largest U.S. bank by assets." inventor="J.P. Morgan" />
                <TechnologyCard title="Goldman Sachs" year="1869" description="Leading investment bank." inventor="Marcus Goldman" />
                <TechnologyCard title="Federal Reserve" year="1913" description="U.S. central banking system." inventor="U.S. Congress" />
                <TechnologyCard title="Visa" year="1958" description="Global payments technology company." inventor="Bank of America" />
                <TechnologyCard title="Mastercard" year="1966" description="Global payments and technology company." inventor="Bank consortium" />
                <TechnologyCard title="PayPal" year="1998" description="Digital payments pioneer." inventor="Peter Thiel, Elon Musk" />
                <TechnologyCard title="Bitcoin" year="2009" description="First cryptocurrency." inventor="Satoshi Nakamoto" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Banking History" />
            <Timeline events={timelineEvents} title="Finance Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Banks" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Banks" images={[]} />
        </PageContainer>
    );
}
