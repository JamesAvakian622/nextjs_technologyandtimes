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

const WallStreet = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Wall Street & Stock Markets',
        description: 'Explore the history of Wall Street, NYSE, NASDAQ, and stock market evolution',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Organization', name: 'New York Stock Exchange' },
            { '@type': 'Organization', name: 'NASDAQ' },
            { '@type': 'Thing', name: 'Dow Jones Industrial Average' },
            { '@type': 'Thing', name: 'S&P 500' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', title: 'Stock Market', description: 'Trading floor' },
        { url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800', title: 'Charts', description: 'Market analysis' },
        { url: 'https://images.unsplash.com/photo-1468254095679-bbcba94a7066?w=800', title: 'Wall Street', description: 'Financial district' },
        { url: 'https://images.unsplash.com/photo-1565373679580-fc0cb538f49d?w=800', title: 'Bull Statue', description: 'Wall Street bull' },
        { url: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=800', title: 'Stock Ticker', description: 'Market prices' },
        { url: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=800', title: 'Candlestick', description: 'Chart patterns' },
        { url: 'https://images.unsplash.com/photo-1554244933-d876deb6b2ff?w=800', title: 'Trader', description: 'Trading professional' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', title: 'NYSE', description: 'Stock exchange' },
        { url: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800', title: 'Finance', description: 'Money management' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Businessman', description: 'Corporate world' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', title: 'Analytics', description: 'Data analysis' },
        { url: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800', title: 'Success', description: 'Financial growth' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1468254095679-bbcba94a7066?w=1200', title: 'NYSE Founded', description: '1792 - Buttonwood Agreement' },
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200', title: 'Dow Jones', description: '1896 - Industrial Average created' },
        { url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200', title: '1929 Crash', description: 'Black Tuesday devastates market' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'Post-War Boom', description: '1950s-60s - Market expands' },
        { url: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=1200', title: 'NASDAQ', description: '1971 - First electronic exchange' },
        { url: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=1200', title: 'Tech Bubble', description: '1990s - Dot-com boom' },
        { url: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1200', title: '2008 Crisis', description: 'Financial system nearly collapses' },
        { url: 'https://images.unsplash.com/photo-1565373679580-fc0cb538f49d?w=1200', title: 'Modern Era', description: '2024 - S&P 500 hits 5,000' }
    ];

    const timelineEvents = [
        { year: '1792', title: 'NYSE Founded', description: 'Buttonwood Agreement creates NYSE.' },
        { year: '1896', title: 'Dow Jones', description: 'Industrial Average created.' },
        { year: '1929', title: '1929 Crash', description: 'Black Tuesday triggers Depression.' },
        { year: '1971', title: 'NASDAQ', description: 'First electronic exchange.' },
        { year: '2008', title: 'Financial Crisis', description: 'Lehman Brothers collapse.' },
        { year: '2024', title: 'AI Rally', description: 'S&P 500 hits 5,000.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Wall Street & Stock Markets"
                description="Explore the history of Wall Street, NYSE, NASDAQ, and stock market evolution"
                keywords="Wall Street, NYSE, NASDAQ, stock market, Dow Jones, S&P 500"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Wall Street & Stock Markets</Title>
                <Subtitle>From the Buttonwood Agreement to AI-driven trading, Wall Street has been the epicenter of global capitalism for 230 years.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="NYSE" year="1792+" description="$25+ trillion. World's largest exchange." inventor="24 Stockbrokers" />
                <TechnologyCard title="NASDAQ" year="1971+" description="Tech-heavy. Apple, Microsoft, Amazon, Google." inventor="NASD" />
                <TechnologyCard title="Dow Jones" year="1896+" description="30 major companies. Started at 40, now 37,000+." inventor="Charles Dow" />
                <TechnologyCard title="S&P 500" year="1957+" description="500 largest U.S. companies. $40+ trillion." inventor="Standard & Poor's" />
                <TechnologyCard title="Electronic Trading" year="1970s+" description="High-frequency trading. Millions/second." inventor="Various" />
                <TechnologyCard title="Index Funds" year="1976+" description="$10+ trillion in index funds today." inventor="John Bogle" />
                <TechnologyCard title="Online Brokerages" year="1990s+" description="Robinhood, Schwab. Commission-free trading." inventor="Various" />
                <TechnologyCard title="Circuit Breakers" year="1987+" description="Trading halts during extreme volatility." inventor="SEC" />
            </Grid>

            <YouTubeEmbed videoId="KZMfmUNUtJc" title="Wall Street" />
            <Timeline events={timelineEvents} title="Wall Street History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Wall Street" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Wall Street" images={carouselImages} />
        </PageContainer>
    );
};

export default WallStreet;
