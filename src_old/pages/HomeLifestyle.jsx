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

const HomeLifestyle = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Homes & Residential Architecture',
        description: 'Explore housing and architecture evolution from colonial homes to smart homes',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Smart Homes' },
            { '@type': 'Thing', name: 'Suburban Housing' },
            { '@type': 'Thing', name: 'Architecture' },
            { '@type': 'Thing', name: 'Sustainable Building' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', title: 'Modern Home', description: 'Contemporary architecture' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', title: 'Luxury House', description: 'High-end residential design' },
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', title: 'Suburban Home', description: 'Classic family residence' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', title: 'Pool House', description: 'Modern living lifestyle' },
        { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', title: 'Interior Design', description: 'Living room space' },
        { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', title: 'Kitchen', description: 'Modern kitchen design' },
        { url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800', title: 'Home Exterior', description: 'Residential architecture' },
        { url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800', title: 'Smart Home', description: 'Connected living technology' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', title: 'Colonial Era', description: '1600s - First permanent settlements in America' },
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200', title: 'Victorian Architecture', description: '1800s - Ornate design and craftsmanship' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', title: 'Suburban Boom', description: '1950s - Post-war housing development' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200', title: 'Modern Design', description: '2000s - Contemporary architecture' },
        { url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=1200', title: 'Smart Homes', description: 'Present - Connected and sustainable living' }
    ];

    const timelineEvents = [
        { year: '1600s', title: 'Colonial Homes', description: 'First permanent settlements in America.' },
        { year: '1800s', title: 'Victorian Era', description: 'Ornate architecture and craftsmanship.' },
        { year: '1950s', title: 'Suburban Boom', description: 'Post-war housing transforms lifestyle.' },
        { year: '1970s', title: 'Energy Crisis', description: 'Focus on insulation and efficiency.' },
        { year: '2000s', title: 'Smart Homes', description: 'Connected home technology emerges.' },
        { year: '2020s', title: 'Sustainability', description: 'Green building and solar power.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Homes & Residential Architecture"
                description="Explore housing and architecture evolution from colonial homes to smart homes"
                keywords="homes, architecture, housing, smart homes, residential, suburban"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Homes & Residential Architecture</Title>
                <Subtitle>From colonial settlements to smart homes, explore how housing and architecture have evolved over 400 years.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Colonial Homes" year="1600s-1700s" description="First permanent settlements with simple, functional design." inventor="Early settlers" />
                <TechnologyCard title="Victorian Era" year="1800s" description="Ornate architecture, craftsmanship, and decorative detail." inventor="Various architects" />
                <TechnologyCard title="Suburban Housing" year="1950s" description="Post-war development created modern American lifestyle." inventor="William Levitt" />
                <TechnologyCard title="Condos & Apartments" year="1960s+" description="Urban high-rise living for growing populations." inventor="Various developers" />
                <TechnologyCard title="Smart Homes" year="2000s+" description="Connected devices, automation, and voice control." inventor="Various tech companies" />
                <TechnologyCard title="Sustainable Building" year="2010s+" description="Green materials, solar power, energy efficiency." inventor="Green architects" />
            </Grid>

            <YouTubeEmbed videoId="N4FF7eJRZqU" title="The History of American Housing" />
            <Timeline events={timelineEvents} title="Housing Evolution Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Homes & Architecture" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Homes & Architecture" images={carouselImages} />
        </PageContainer>
    );
};

export default HomeLifestyle;
