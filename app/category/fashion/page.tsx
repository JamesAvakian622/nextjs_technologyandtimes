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
    { year: '1858', title: 'Haute Couture', description: 'Charles Worth creates fashion house.' },
    { year: '1909', title: 'Chanel', description: 'Coco Chanel opens her shop.' },
    { year: '1947', title: 'New Look', description: 'Christian Dior revolutionizes fashion.' },
    { year: '1980s', title: 'Power Dressing', description: 'Business fashion transforms.' },
    { year: '2000s', title: 'Fast Fashion', description: 'Zara, H&M change retail.' },
];

export default function FashionPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>👗 Fashion & Clothing</Title>
                <Subtitle>From royal courts to runway shows, fashion has always been a form of self-expression.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Sewing Machine" year="1846" description="Mass production of clothing." inventor="Elias Howe" />
                <TechnologyCard title="Levi's Jeans" year="1873" description="Denim workwear becomes fashion." inventor="Levi Strauss" />
                <TechnologyCard title="Chanel" year="1909" description="Revolutionized women's fashion." inventor="Coco Chanel" />
                <TechnologyCard title="Zipper" year="1913" description="Changed clothing fasteners." inventor="Gideon Sundback" />
                <TechnologyCard title="Christian Dior" year="1947" description="The 'New Look' transformed post-war fashion." inventor="Christian Dior" />
                <TechnologyCard title="Ralph Lauren" year="1967" description="American designer lifestyle brand." inventor="Ralph Lauren" />
                <TechnologyCard title="Nike" year="1971" description="Athletic wear becomes fashion." inventor="Phil Knight" />
                <TechnologyCard title="Zara" year="1975" description="Fast fashion revolution." inventor="Amancio Ortega" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Fashion History" />
            <Timeline events={timelineEvents} title="Fashion Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Fashion" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Fashion" images={[]} />
        </PageContainer>
    );
}
