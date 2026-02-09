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
    { year: '1789', title: 'Federal System', description: 'Constitution establishes framework.' },
    { year: '1913', title: 'Income Tax', description: '16th Amendment ratified.' },
    { year: '1934', title: 'SEC Created', description: 'Securities filings required.' },
    { year: '1996', title: 'EDGAR System', description: 'Electronic filing begins.' },
    { year: '2020s', title: 'Digital Filings', description: 'Online submissions standard.' },
];

export default function FilingsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📁 State and Federal Filings</Title>
                <Subtitle>Government registration and compliance requirements for businesses and individuals.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Business Registration" year="Colonial" description="State incorporation." inventor="State Law" />
                <TechnologyCard title="Tax Returns" year="1913" description="Annual IRS filings." inventor="IRS" />
                <TechnologyCard title="SEC Filings" year="1934" description="Public company reports." inventor="SEC" />
                <TechnologyCard title="10-K Reports" year="1934" description="Annual financial reports." inventor="SEC" />
                <TechnologyCard title="State Tax Filings" year="Various" description="State income taxes." inventor="States" />
                <TechnologyCard title="LLC Formation" year="1977" description="Limited liability companies." inventor="Wyoming" />
                <TechnologyCard title="Annual Reports" year="Various" description="State compliance." inventor="Sec of State" />
                <TechnologyCard title="EDGAR System" year="1996" description="Electronic SEC filings." inventor="SEC" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Government Filings" />
            <Timeline events={timelineEvents} title="Filings Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Filings" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Filings" images={[]} />
        </PageContainer>
    );
}
