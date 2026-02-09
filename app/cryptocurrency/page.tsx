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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800', title: 'Bitcoin', description: 'Digital gold' },
    { url: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800', title: 'Ethereum', description: 'Smart contracts' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200', title: 'Cryptocurrency', description: 'Digital assets revolution' },
    { url: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=1200', title: 'Blockchain', description: 'Decentralized technology' },
];

const timelineEvents = [
    { year: '2009', title: 'Bitcoin', description: 'Satoshi Nakamoto launches Bitcoin.' },
    { year: '2015', title: 'Ethereum', description: 'Vitalik Buterin launches smart contracts.' },
    { year: '2017', title: 'ICO Boom', description: 'Initial coin offerings surge.' },
    { year: '2021', title: 'NFT Craze', description: 'Digital art sells for millions.' },
    { year: '2024', title: 'Bitcoin ETF', description: 'SEC approves spot Bitcoin ETFs.' },
];

export default function CryptocurrencyPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>₿ Cryptocurrency</Title>
                <Subtitle>Digital currencies and blockchain technology reshaping finance and beyond.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bitcoin (BTC)" year="2009" description="First cryptocurrency, digital gold, store of value." inventor="Satoshi Nakamoto" />
                <TechnologyCard title="Ethereum (ETH)" year="2015" description="Smart contracts, DeFi, NFTs platform." inventor="Vitalik Buterin" />
                <TechnologyCard title="Litecoin (LTC)" year="2011" description="Silver to Bitcoins gold, faster transactions." inventor="Charlie Lee" />
                <TechnologyCard title="Ripple (XRP)" year="2012" description="Cross-border payments for banks." inventor="Ripple Labs" />
                <TechnologyCard title="Cardano (ADA)" year="2017" description="Proof-of-stake, peer-reviewed development." inventor="Charles Hoskinson" />
                <TechnologyCard title="Solana (SOL)" year="2020" description="High-speed blockchain for DeFi and NFTs." inventor="Anatoly Yakovenko" />
                <TechnologyCard title="Dogecoin (DOGE)" year="2013" description="Meme coin turned mainstream." inventor="Billy Markus" />
                <TechnologyCard title="Tether (USDT)" year="2014" description="Leading stablecoin pegged to USD." inventor="Tether Ltd" />
            </Grid>
            <YouTubeEmbed videoId="3xH1vBZGNZo" title="How Cryptocurrency Works" />
            <Timeline events={timelineEvents} title="Crypto Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cryptocurrency" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cryptocurrency" images={carouselImages} />
        </PageContainer>
    );
}
