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

const Forbes500 = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Forbes 500 & Top Corporations',
        description: 'Explore the world\'s largest corporations and their evolution',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Corporation', name: 'Apple Inc.' },
            { '@type': 'Corporation', name: 'Microsoft' },
            { '@type': 'Corporation', name: 'Amazon' },
            { '@type': 'Corporation', name: 'NVIDIA' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', title: 'Skyscrapers', description: 'Corporate HQ' },
        { url: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=800', title: 'Office Building', description: 'Modern architecture' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800', title: 'Tech Campus', description: 'Silicon Valley' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Boardroom', description: 'Corporate meeting' },
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', title: 'Stock Market', description: 'Trading floor' },
        { url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800', title: 'Charts', description: 'Market performance' },
        { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800', title: 'Tech Office', description: 'Workspace' },
        { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800', title: 'Data Center', description: 'Cloud computing' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Executive', description: 'Business leader' },
        { url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800', title: 'Factory', description: 'Manufacturing' },
        { url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800', title: 'Banking', description: 'Financial services' },
        { url: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=800', title: 'Success', description: 'Business growth' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=1200', title: 'Colonial Era', description: '1613 - Shirley Plantation, first American business' },
        { url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200', title: 'Early Banking', description: '1784 - Bank of New York founded' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', title: 'Industrial Era', description: '1850s - Corporations dominate economy' },
        { url: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=1200', title: 'Fortune 500', description: '1955 - First corporate ranking' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1200', title: 'Forbes Era', description: '1983 - Forbes 400 launched' },
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200', title: 'Tech Rise', description: '2000s - Technology leads' },
        { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200', title: 'Trillion Club', description: '2018 - Apple hits $1 trillion' },
        { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200', title: 'AI Revolution', description: '2024 - 7 companies worth $1T+' }
    ];

    const timelineEvents = [
        { year: '1613', title: 'Shirley Plantation', description: 'Oldest American business still operating.' },
        { year: '1636', title: 'Harvard University', description: 'Oldest corporation in Americas.' },
        { year: '1752', title: 'Pennsylvania Hospital', description: 'First hospital in America.' },
        { year: '1784', title: 'Bank of New York', description: 'Oldest bank in continuous operation.' },
        { year: '1792', title: 'Cigna Insurance', description: 'Oldest insurance company.' },
        { year: '1801', title: 'DuPont', description: 'Chemical giant founded.' },
        { year: '1837', title: 'Procter & Gamble', description: 'Consumer goods pioneer.' },
        { year: '1850', title: 'American Express', description: 'Financial services begin.' },
        { year: '1892', title: 'General Electric', description: 'Edison\'s legacy incorporated.' },
        { year: '1955', title: 'Fortune 500', description: 'First corporate ranking published.' },
        { year: '2018', title: 'Trillion Dollar', description: 'Apple first $1T company.' },
        { year: '2024', title: 'AI Era', description: 'NVIDIA joins trillion dollar club.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Forbes 500 & Top Corporations"
                description="Explore the world's largest corporations and their evolution"
                keywords="Forbes 500, Fortune 500, corporations, Apple, Microsoft, Amazon"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Forbes 500 & Top Corporations</Title>
                <Subtitle>Track the rise of the world's largest companies from industrial giants to technology titans worth trillions.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Oldest: Shirley Plantation" year="1613" description="Virginia plantation, oldest American business still operating." inventor="Colonial Era" />
                <TechnologyCard title="Harvard University" year="1636" description="Oldest corporation in Americas, educational institution." inventor="Massachusetts Colony" />
                <TechnologyCard title="Bank of New York" year="1784" description="Oldest bank in continuous operation. Founded by Alexander Hamilton." inventor="Alexander Hamilton" />
                <TechnologyCard title="Cigna Insurance" year="1792" description="Oldest insurance company in America, originally INA." inventor="Philadelphia Merchants" />
                <TechnologyCard title="DuPont" year="1801" description="Chemical and materials science pioneer, 220+ years." inventor="E.I. du Pont" />
                <TechnologyCard title="Procter & Gamble" year="1837" description="Consumer goods titan. Tide, Pampers, Gillette." inventor="Procter & Gamble" />
                <TechnologyCard title="Apple Inc." year="1976+" description="$3+ trillion. iPhone, Mac, iPad, Services." inventor="Steve Jobs" />
                <TechnologyCard title="Microsoft" year="1975+" description="$3+ trillion. Windows, Azure, Office, AI." inventor="Bill Gates" />
                <TechnologyCard title="NVIDIA" year="1993+" description="$2+ trillion. AI chip leader." inventor="Jensen Huang" />
                <TechnologyCard title="Amazon" year="1994+" description="$1.5+ trillion. E-commerce, AWS cloud." inventor="Jeff Bezos" />
            </Grid>

            <YouTubeEmbed videoId="rStL7niR7gs" title="How Big Tech Became Worth Trillions" />
            <Timeline events={timelineEvents} title="Corporate Giants Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Top Corporations" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Top Corporations" images={carouselImages} />
        </PageContainer>
    );
};

export default Forbes500;
