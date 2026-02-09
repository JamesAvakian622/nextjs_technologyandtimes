import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Cryptocurrency = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Cryptocurrency & Blockchain',
        description: 'Explore the evolution of cryptocurrency from Bitcoin to DeFi and NFTs',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Thing', name: 'Bitcoin' },
            { '@type': 'Thing', name: 'Ethereum' },
            { '@type': 'Thing', name: 'Blockchain' },
            { '@type': 'Thing', name: 'DeFi' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800', title: 'Bitcoin', description: 'Digital gold' },
        { url: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800', title: 'Ethereum', description: 'Smart contracts' },
        { url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800', title: 'Trading', description: 'Digital assets' },
        { url: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800', title: 'Blockchain', description: 'Distributed ledger' },
        { url: 'https://images.unsplash.com/photo-1643488072099-cf41636f1432?w=800', title: 'NFT Art', description: 'Digital collectibles' },
        { url: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=800', title: 'Mining', description: 'Crypto hardware' },
        { url: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=800', title: 'Wallet', description: 'Digital storage' },
        { url: 'https://images.unsplash.com/photo-1634704784915-aacf363b021f?w=800', title: 'DeFi', description: 'Decentralized finance' },
        { url: 'https://images.unsplash.com/photo-1609554496796-c345a5335ceb?w=800', title: 'Charts', description: 'Price tracking' },
        { url: 'https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800', title: 'Altcoins', description: 'Various cryptos' },
        { url: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800', title: 'Exchange', description: 'Trading platform' },
        { url: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=800', title: 'Web3', description: 'Decentralized web' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200', title: 'Bitcoin Launch', description: '2009 - First cryptocurrency goes live' },
        { url: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=1200', title: 'Early Mining', description: '2010-2013 - GPU mining era' },
        { url: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=1200', title: 'Ethereum Era', description: '2015 - Smart contracts revolutionize' },
        { url: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200', title: 'ICO Boom', description: '2017 - Bitcoin reaches $20,000' },
        { url: 'https://images.unsplash.com/photo-1634704784915-aacf363b021f?w=1200', title: 'DeFi Summer', description: '2020 - Decentralized finance explodes' },
        { url: 'https://images.unsplash.com/photo-1643488072099-cf41636f1432?w=1200', title: 'NFT Explosion', description: '2021 - Digital art hits $40B market' },
        { url: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200', title: 'Institutional Era', description: '2022-23 - Major companies adopt' },
        { url: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?w=1200', title: 'Bitcoin ETFs', description: '2024 - Wall Street adoption begins' }
    ];

    const timelineEvents = [
        { year: '2008', title: 'Whitepaper', description: 'Satoshi Nakamoto publishes Bitcoin.' },
        { year: '2015', title: 'Ethereum', description: 'Smart contracts launch.' },
        { year: '2017', title: 'ICO Boom', description: 'Bitcoin reaches $20,000.' },
        { year: '2021', title: 'NFTs', description: '$40B digital art market.' },
        { year: '2021', title: 'ATH', description: 'Bitcoin hits $69,000.' },
        { year: '2024', title: 'ETFs', description: 'SEC approves Bitcoin ETFs.' }
    ];

    return (
        <PageContainer>
            <SEO title="Cryptocurrency & Blockchain" description="Explore cryptocurrency from Bitcoin to DeFi" keywords="cryptocurrency, Bitcoin, Ethereum, blockchain, DeFi, NFT" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Cryptocurrency & Blockchain</Title>
                <Subtitle>From Bitcoin's genesis to decentralized finance, cryptocurrency has revolutionized money in just 15 years.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Bitcoin (BTC)" year="2009+" description="Digital gold. $1+ trillion market cap." inventor="Satoshi Nakamoto" />
                <TechnologyCard title="Ethereum (ETH)" year="2015+" description="Smart contracts, DeFi, NFTs, dApps." inventor="Vitalik Buterin" />
                <TechnologyCard title="Blockchain" year="2008+" description="Distributed ledger technology." inventor="Satoshi Nakamoto" />
                <TechnologyCard title="DeFi" year="2020+" description="Decentralized lending and trading." inventor="Various protocols" />
                <TechnologyCard title="NFTs" year="2021+" description="Unique digital art and collectibles." inventor="Various platforms" />
                <TechnologyCard title="Stablecoins" year="2014+" description="USDT, USDC pegged to dollar." inventor="Tether, Circle" />
                <TechnologyCard title="Exchanges" year="2010+" description="Coinbase, Binance, Kraken." inventor="Various" />
                <TechnologyCard title="Bitcoin ETFs" year="2024" description="Institutional adoption begins." inventor="BlackRock, Fidelity" />
            </Grid>
            <YouTubeEmbed videoId="Zoz9gvhLgpM" title="Cryptocurrency" />
            <Timeline events={timelineEvents} title="Cryptocurrency Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cryptocurrency" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cryptocurrency" images={carouselImages} />
        </PageContainer>
    );
};

export default Cryptocurrency;
