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
    { year: '2009', title: 'Bitcoin', description: 'First cryptocurrency launched.' },
    { year: '2015', title: 'Ethereum', description: 'Smart contracts platform.' },
    { year: '2017', title: 'ICO Boom', description: 'Token sales explode.' },
    { year: '2021', title: 'NFT Craze', description: 'Digital art tokens surge.' },
    { year: '2022', title: 'Crypto Winter', description: 'Market correction hits hard.' },
];

export default function CryptocurrencyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>₿ Cryptocurrency</Title>
                <Subtitle>Digital currencies and blockchain technology reshaping finance.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bitcoin" year="2009" description="First decentralized cryptocurrency." inventor="Satoshi Nakamoto" />
                <TechnologyCard title="Ethereum" year="2015" description="Smart contracts platform." inventor="Vitalik Buterin" />
                <TechnologyCard title="Litecoin" year="2011" description="Silver to Bitcoin's gold." inventor="Charlie Lee" />
                <TechnologyCard title="Ripple (XRP)" year="2012" description="Real-time gross settlement system." inventor="Chris Larsen, Jed McCaleb" />
                <TechnologyCard title="Dogecoin" year="2013" description="Meme coin that became serious." inventor="Billy Markus, Jackson Palmer" />
                <TechnologyCard title="DeFi" year="2020" description="Decentralized finance protocols." inventor="Various" />
                <TechnologyCard title="NFTs" year="2021" description="Non-fungible tokens for digital assets." inventor="Various" />
                <TechnologyCard title="Solana" year="2020" description="High-performance blockchain." inventor="Anatoly Yakovenko" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Cryptocurrency History" />
            <Timeline events={timelineEvents} title="Crypto Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cryptocurrency" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cryptocurrency" images={[]} />
        </PageContainer>
    );
}
