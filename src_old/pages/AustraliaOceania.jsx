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

const AustraliaOceania = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Australia & Oceania',
        description: 'Explore Australia and the Pacific Islands',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'Australia' }, { '@type': 'Thing', name: 'Oceania' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800', title: 'Sydney', description: 'Sydney Opera House' },
        { url: 'https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=800', title: 'Great Barrier', description: 'Coral reef' },
        { url: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800', title: 'New Zealand', description: 'Mountains' },
        { url: 'https://images.unsplash.com/photo-1494233892892-84542a694e72?w=800', title: 'Fiji', description: 'Pacific island' },
        { url: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800', title: 'Tahiti', description: 'French Polynesia' },
        { url: 'https://images.unsplash.com/photo-1589823040815-3d0ce5e1cdfc?w=800', title: 'Uluru', description: 'Ayers Rock' },
        { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800', title: 'Koala', description: 'Australian wildlife' },
        { url: 'https://images.unsplash.com/photo-1609743522653-52354461eb27?w=800', title: 'Kangaroo', description: 'Iconic animal' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589823040815-3d0ce5e1cdfc?w=1200', title: 'First Peoples', description: '50,000+ years ago - Aboriginal settlement' },
        { url: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200', title: 'Polynesian', description: '3,000 years ago - Pacific exploration' },
        { url: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200', title: 'European', description: '1788 - British colony founded' },
        { url: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=1200', title: 'Independence', description: '1901 - Australia federation' },
        { url: 'https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=1200', title: 'Modern', description: 'Present - 45 million people' }
    ];

    const timelineEvents = [
        { year: '50,000 BCE', title: 'Aboriginals', description: 'First Australians arrive.' },
        { year: '1000 BCE', title: 'Polynesians', description: 'Pacific islands settled.' },
        { year: '1788', title: 'British', description: 'Australia colony founded.' },
        { year: '1901', title: 'Federation', description: 'Australia united.' },
        { year: 'Present', title: 'Today', description: '45 million people.' }
    ];

    return (
        <PageContainer>
            <SEO title="Australia & Oceania" description="Explore Australia and the Pacific" keywords="Australia, Oceania, Pacific Islands, Sydney, New Zealand" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Australia & Oceania</Title>
                <Subtitle>From the outback to tropical islands, this region spans the world's smallest continent and thousands of Pacific islands.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Australia" year="Continent" description="World's 6th largest country." inventor="Nature" />
                <TechnologyCard title="Great Barrier Reef" year="Natural" description="World's largest reef system." inventor="Nature" />
                <TechnologyCard title="New Zealand" year="Island Nation" description="Mountains and Maori culture." inventor="Nature" />
                <TechnologyCard title="Pacific Islands" year="25,000+" description="Melanesia, Micronesia, Polynesia." inventor="Nature" />
                <TechnologyCard title="Aboriginal Culture" year="50,000+ Years" description="World's oldest continuous culture." inventor="Indigenous" />
            </Grid>
            <YouTubeEmbed videoId="8p9sdeRxQZo" title="Australia & Oceania" />
            <Timeline events={timelineEvents} title="Australia & Oceania" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Australia & Oceania" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Australia & Oceania" images={carouselImages} />
        </PageContainer>
    );
};

export default AustraliaOceania;
