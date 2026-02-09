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

const MoneyFinance = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Money & Finance Evolution',
        description: 'Explore the history of banking, currency, and financial systems',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Organization', name: 'Federal Reserve' },
            { '@type': 'Thing', name: 'Credit Cards' },
            { '@type': 'Thing', name: 'Online Banking' },
            { '@type': 'Thing', name: 'Fintech' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800', title: 'Currency', description: 'Paper money' },
        { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', title: 'Credit Cards', description: 'Payment cards' },
        { url: 'https://images.unsplash.com/photo-1601597111126-d1c0f28f8dbe?w=800', title: 'Bank', description: 'Banking institution' },
        { url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800', title: 'Finance', description: 'Financial planning' },
        { url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800', title: 'Mobile Banking', description: 'Digital transactions' },
        { url: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=800', title: 'ATM', description: 'Cash machine' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', title: 'Trading', description: 'Financial markets' },
        { url: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800', title: 'Coins', description: 'Currency coins' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1200', title: 'Central Banking', description: '1694 - Bank of England founded' },
        { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200', title: 'Credit Cards', description: '1950 - Diners Club launches' },
        { url: 'https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?w=1200', title: 'ATMs', description: '1967 - 24/7 cash access' },
        { url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200', title: 'Online Banking', description: '1995 - Internet banking launches' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200', title: 'Fintech Era', description: '2024 - AI-powered banking' }
    ];

    const timelineEvents = [
        { year: '1694', title: 'Bank of England', description: 'First central bank.' },
        { year: '1913', title: 'Federal Reserve', description: 'U.S. central bank created.' },
        { year: '1950', title: 'Credit Cards', description: 'Diners Club launches.' },
        { year: '1995', title: 'Online Banking', description: 'Internet banking begins.' },
        { year: '2015', title: 'Fintech', description: 'Stripe, Square, Robinhood.' },
        { year: '2024', title: 'AI Banking', description: 'AI-powered finance.' }
    ];

    return (
        <PageContainer>
            <SEO title="Money & Finance Evolution" description="Explore the history of banking and financial systems" keywords="money, finance, banking, credit cards, fintech" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Money & Finance Evolution</Title>
                <Subtitle>From gold coins to digital wallets, the evolution of money has transformed how we save, spend, and invest.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Federal Reserve" year="1913+" description="U.S. central bank controls monetary policy." inventor="U.S. Congress" />
                <TechnologyCard title="Credit Cards" year="1950+" description="Visa, Mastercard. $4+ trillion annual." inventor="Frank McNamara" />
                <TechnologyCard title="ATMs" year="1967+" description="3+ million ATMs worldwide." inventor="John Shepherd-Barron" />
                <TechnologyCard title="SWIFT" year="1973+" description="$5+ trillion daily transactions." inventor="International banks" />
                <TechnologyCard title="Online Banking" year="1995+" description="80%+ of banking now online." inventor="Wells Fargo" />
                <TechnologyCard title="PayPal" year="1998+" description="$1+ trillion processed annually." inventor="Thiel, Musk" />
                <TechnologyCard title="Fintech" year="2010s+" description="Stripe, Square, Robinhood." inventor="Various startups" />
                <TechnologyCard title="BNPL" year="2015+" description="Affirm, Klarna, Afterpay." inventor="Fintech" />
            </Grid>
            <YouTubeEmbed videoId="A9Xq3FGjpZA" title="Finance" />
            <Timeline events={timelineEvents} title="Money & Finance Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Money & Finance" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Money & Finance" images={carouselImages} />
        </PageContainer>
    );
};

export default MoneyFinance;
