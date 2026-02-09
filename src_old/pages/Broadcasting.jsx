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

const Broadcasting = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Broadcasting & Media',
        description: 'Explore the history of radio and television broadcasting',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Organization', name: 'NBC' },
            { '@type': 'Organization', name: 'CBS' },
            { '@type': 'Organization', name: 'CNN' },
            { '@type': 'Thing', name: 'Television' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800', title: 'Microphone', description: 'Radio broadcasting' },
        { url: 'https://images.unsplash.com/photo-1593078165899-c7d2ac0d6aea?w=800', title: 'TV Studio', description: 'Television production' },
        { url: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800', title: 'Antenna', description: 'Broadcast transmission' },
        { url: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800', title: 'News Studio', description: 'News broadcasting' },
        { url: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=800', title: 'Camera', description: 'Video production' },
        { url: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800', title: 'Streaming', description: 'Digital media' },
        { url: 'https://images.unsplash.com/photo-1589903308904-1010c2294adc?w=800', title: 'Podcast', description: 'Audio content' },
        { url: 'https://images.unsplash.com/photo-1598743400863-0201c7e1445b?w=800', title: 'Satellite', description: 'Signal transmission' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200', title: 'Radio Era', description: '1920 - KDKA Pittsburgh begins broadcasting' },
        { url: 'https://images.unsplash.com/photo-1593078165899-c7d2ac0d6aea?w=1200', title: 'TV Begins', description: '1939 - NBC demonstrates television' },
        { url: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200', title: '24/7 News', description: '1980 - CNN launches cable news' },
        { url: 'https://images.unsplash.com/photo-1598743400863-0201c7e1445b?w=1200', title: 'Satellite TV', description: '1990s - Hundreds of channels available' },
        { url: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=1200', title: 'Streaming', description: 'Present - YouTube, Netflix dominate' }
    ];

    const timelineEvents = [
        { year: '1920', title: 'Radio', description: 'KDKA begins regular broadcasts.' },
        { year: '1927', title: 'NBC', description: 'First major network founded.' },
        { year: '1939', title: 'Television', description: 'TV demonstrated at World\'s Fair.' },
        { year: '1980', title: 'CNN', description: '24-hour news begins.' },
        { year: '2005', title: 'YouTube', description: 'User-generated video emerges.' },
        { year: 'Present', title: 'Streaming', description: 'On-demand content dominates.' }
    ];

    return (
        <PageContainer>
            <SEO title="Broadcasting & Media" description="Explore the history of radio and television broadcasting" keywords="broadcasting, radio, TV, media, NBC, CBS, CNN, streaming" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Broadcasting & Media</Title>
                <Subtitle>From radio waves to streaming video, broadcasting has transformed how we share information and entertainment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Radio Broadcasting" year="1920+" description="AM/FM reaches billions worldwide." inventor="Marconi & pioneers" />
                <TechnologyCard title="Major Networks" year="1920s+" description="NBC, CBS, ABC dominate for decades." inventor="RCA, Paley" />
                <TechnologyCard title="TV Golden Age" year="1950s-60s" description="I Love Lucy, news anchors become icons." inventor="TV Industry" />
                <TechnologyCard title="Cable Revolution" year="1980s+" description="CNN, MTV, ESPN. Hundreds of channels." inventor="Ted Turner" />
                <TechnologyCard title="Streaming" year="2000s+" description="YouTube, Netflix, Spotify disrupt." inventor="Internet Companies" />
                <TechnologyCard title="Podcasting" year="2004+" description="On-demand audio content." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="db-zuOuAjF8" title="Broadcasting" />
            <Timeline events={timelineEvents} title="Broadcasting Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Broadcasting" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Broadcasting" images={carouselImages} />
        </PageContainer>
    );
};

export default Broadcasting;
