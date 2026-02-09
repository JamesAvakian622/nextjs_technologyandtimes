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
    { year: '1878', title: 'ABA Founded', description: 'American Bar Association.' },
    { year: '1908', title: 'Ethics Rules', description: 'Canons of Professional Ethics.' },
    { year: '1969', title: 'Model Code', description: 'ABA Model Code of Ethics.' },
    { year: '1983', title: 'Model Rules', description: 'Modern ethical standards.' },
    { year: '2020s', title: 'Legal Tech', description: 'AI transforms law practice.' },
];

export default function AttorneysPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚖️ Types of Attorneys</Title>
                <Subtitle>The various specializations within the legal profession.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Criminal Defense" year="Ancient" description="Defending the accused." inventor="Legal System" />
                <TechnologyCard title="Corporate Lawyers" year="1800s" description="Business legal counsel." inventor="Corporate Law" />
                <TechnologyCard title="Family Law" year="1800s" description="Divorce, custody, adoption." inventor="Legal System" />
                <TechnologyCard title="Real Estate Attorneys" year="Colonial Era" description="Property transactions." inventor="Property Law" />
                <TechnologyCard title="Immigration Lawyers" year="1900s" description="Visa and citizenship." inventor="Immigration Law" />
                <TechnologyCard title="Tax Attorneys" year="1913" description="IRS and tax disputes." inventor="Tax Code" />
                <TechnologyCard title="Intellectual Property" year="1790" description="Patents, trademarks, copyright." inventor="IP Law" />
                <TechnologyCard title="Environmental Law" year="1970" description="EPA and regulations." inventor="Environmental Law" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Types of Attorneys" />
            <Timeline events={timelineEvents} title="Legal Profession Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Attorneys" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Attorneys" images={[]} />
        </PageContainer>
    );
}
