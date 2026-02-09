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
    { year: '1896', title: 'CPA Designation', description: 'First CPA law in NY.' },
    { year: '1913', title: 'Income Tax', description: '16th Amendment creates demand.' },
    { year: '1934', title: 'SEC Created', description: 'Audit requirements expand.' },
    { year: '2002', title: 'Sarbanes-Oxley', description: 'Stricter accounting rules.' },
    { year: '2020s', title: 'AI Accounting', description: 'Technology transforms field.' },
];

export default function CPAPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📊 CPA (Certified Public Accountants)</Title>
                <Subtitle>Licensed professionals who provide accounting, auditing, and tax services.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="CPA License" year="1896" description="First CPA law in New York." inventor="State Law" />
                <TechnologyCard title="Tax Preparation" year="1913" description="Income tax filing services." inventor="IRS" />
                <TechnologyCard title="Auditing" year="1930s" description="Financial statement verification." inventor="SEC" />
                <TechnologyCard title="AICPA" year="1887" description="Professional organization." inventor="Accountants" />
                <TechnologyCard title="Big 4 Firms" year="1900s" description="Deloitte, PwC, EY, KPMG." inventor="Major Firms" />
                <TechnologyCard title="CPA Exam" year="1917" description="Uniform certification test." inventor="AICPA" />
                <TechnologyCard title="GAAP" year="1930s" description="Accounting standards." inventor="FASB" />
                <TechnologyCard title="Forensic Accounting" year="1940s" description="Financial investigation." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="CPA Profession" />
            <Timeline events={timelineEvents} title="CPA Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="CPA" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="CPA" images={[]} />
        </PageContainer>
    );
}
