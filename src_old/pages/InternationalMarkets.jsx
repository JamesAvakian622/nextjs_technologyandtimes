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

const InternationalMarkets = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'International Markets & Global Exchanges',
        description: 'Explore global stock exchanges from London to Tokyo to Shanghai',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Organization', name: 'London Stock Exchange' },
            { '@type': 'Organization', name: 'Tokyo Stock Exchange' },
            { '@type': 'Organization', name: 'Hong Kong Stock Exchange' },
            { '@type': 'Organization', name: 'Shanghai Stock Exchange' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800', title: 'London', description: 'London financial district' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800', title: 'Tokyo', description: 'Tokyo city skyline' },
        { url: 'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?w=800', title: 'Hong Kong', description: 'Hong Kong harbor' },
        { url: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=800', title: 'Shanghai', description: 'Shanghai Pudong skyline' },
        { url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800', title: 'Frankfurt', description: 'German financial center' },
        { url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800', title: 'Paris', description: 'Paris cityscape' },
        { url: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=800', title: 'Singapore', description: 'Singapore skyline' },
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Trading', description: 'Global markets trading' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200', title: 'First Exchange', description: '1602 - Amsterdam Stock Exchange founded' },
        { url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200', title: 'Asian Markets', description: '1878 - Tokyo Stock Exchange established' },
        { url: 'https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=1200', title: 'China Opens', description: '1990 - Shanghai Exchange reopens' },
        { url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200', title: 'European Union', description: '2000 - Euronext forms cross-border exchange' },
        { url: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=1200', title: 'Global Integration', description: '2024 - $100+ trillion global market cap' }
    ];

    const timelineEvents = [
        { year: '1602', title: 'Amsterdam', description: 'World\'s first stock exchange.' },
        { year: '1801', title: 'London', description: 'LSE formally established.' },
        { year: '1878', title: 'Tokyo', description: 'TSE founded, Asia\'s largest.' },
        { year: '1990', title: 'Shanghai', description: 'China\'s market reopens.' },
        { year: '2000', title: 'Euronext', description: 'First cross-border European exchange.' },
        { year: '2024', title: 'Global', description: '$100+ trillion market cap worldwide.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="International Markets & Global Exchanges"
                description="Explore global stock exchanges from London to Tokyo to Shanghai"
                keywords="international markets, LSE, TSE, HKEX, SSE, global trading"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>International Markets & Global Exchanges</Title>
                <Subtitle>From Amsterdam's pioneering exchange to today's interconnected global markets worth $100+ trillion.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="London (LSE)" year="1801+" description="Europe's largest. $3+ trillion. FTSE 100." inventor="British merchants" />
                <TechnologyCard title="Tokyo (TSE)" year="1878+" description="Asia's largest. $6+ trillion. Nikkei 225." inventor="Japanese govt" />
                <TechnologyCard title="Hong Kong (HKEX)" year="1891+" description="Gateway to China. $5+ trillion. Hang Seng." inventor="Colonial traders" />
                <TechnologyCard title="Shanghai (SSE)" year="1990+" description="China's largest. $7+ trillion. SSE Composite." inventor="Chinese govt" />
                <TechnologyCard title="Euronext" year="2000+" description="Pan-European. Amsterdam, Paris, Brussels." inventor="European exchanges" />
                <TechnologyCard title="Frankfurt" year="1585+" description="Germany's DAX 40. Volkswagen, SAP, Siemens." inventor="Frankfurt merchants" />
                <TechnologyCard title="Toronto (TSX)" year="1861+" description="Canada's largest. $3+ trillion. Mining, energy." inventor="Canadian brokers" />
                <TechnologyCard title="Emerging Markets" year="1990s+" description="Brazil, India, South Korea. Rapid growth." inventor="Various" />
            </Grid>

            <YouTubeEmbed videoId="hlWNzpzWjj0" title="Markets" />
            <Timeline events={timelineEvents} title="Global Markets Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="International Markets" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="International Markets" images={carouselImages} />
        </PageContainer>
    );
};

export default InternationalMarkets;
