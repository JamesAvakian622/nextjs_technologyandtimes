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

const Newspapers = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Newspapers & Journalism',
        description: 'Explore the history of newspapers from printing press to digital age',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Newspaper', name: 'New York Times' },
            { '@type': 'Newspaper', name: 'Washington Post' },
            { '@type': 'Newspaper', name: 'Wall Street Journal' },
            { '@type': 'Thing', name: 'Digital Journalism' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800', title: 'Newspaper', description: 'Traditional print media' },
        { url: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800', title: 'Press', description: 'Printing press' },
        { url: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800', title: 'News', description: 'Daily news delivery' },
        { url: 'https://images.unsplash.com/photo-1478145787956-f6f12c59624d?w=800', title: 'Journalism', description: 'Reporter at work' },
        { url: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=800', title: 'Newsstand', description: 'Newspaper sales' },
        { url: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=800', title: 'Digital News', description: 'Online journalism' },
        { url: 'https://images.unsplash.com/photo-1559163499-413811fb2344?w=800', title: 'Headlines', description: 'Breaking news' },
        { url: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?w=800', title: 'Media', description: 'News coverage' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200', title: 'Printing Press', description: '1440 - Gutenberg enables mass production' },
        { url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200', title: 'Major Papers', description: '1851 - New York Times founded' },
        { url: 'https://images.unsplash.com/photo-1478145787956-f6f12c59624d?w=1200', title: 'Investigative Era', description: '1970s - Watergate exposes corruption' },
        { url: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=1200', title: 'Digital News', description: '1996 - Online news emerges' },
        { url: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?w=1200', title: 'Social Media Era', description: 'Present - Mobile news dominates' }
    ];

    const timelineEvents = [
        { year: '1440', title: 'Printing Press', description: 'Gutenberg enables mass printing.' },
        { year: '1605', title: 'First Paper', description: 'First printed newspaper.' },
        { year: '1851', title: 'NY Times', description: 'Influential paper founded.' },
        { year: '1970s', title: 'Watergate', description: 'Investigative journalism peak.' },
        { year: '1996', title: 'Online News', description: 'Digital journalism begins.' },
        { year: 'Present', title: 'Mobile News', description: 'Apps dominate consumption.' }
    ];

    return (
        <PageContainer>
            <SEO title="Newspapers & Journalism" description="Explore the history of newspapers from printing press to digital age" keywords="newspapers, journalism, press, media, news" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Newspapers & Journalism</Title>
                <Subtitle>From ancient bulletins to digital news, newspapers have informed society and held power accountable for centuries.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Printing Press" year="1440" description="Gutenberg's invention enables mass news." inventor="Johannes Gutenberg" />
                <TechnologyCard title="Major Papers" year="1800s+" description="NY Times, Wall Street Journal, Washington Post." inventor="Various Publishers" />
                <TechnologyCard title="Yellow Journalism" year="1890s" description="Hearst and Pulitzer sensationalism." inventor="Hearst, Pulitzer" />
                <TechnologyCard title="Investigative" year="1900s+" description="Watergate, Pentagon Papers, Panama Papers." inventor="Journalists" />
                <TechnologyCard title="Digital News" year="1990s+" description="Online news, paywalls, 24/7 cycles." inventor="Internet Era" />
                <TechnologyCard title="Social Media" year="2010s+" description="Twitter, Facebook news distribution." inventor="Social platforms" />
            </Grid>
            <YouTubeEmbed videoId="QH1yhabvhcU" title="Journalism" />
            <Timeline events={timelineEvents} title="Newspaper History Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Newspapers" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Newspapers" images={carouselImages} />
        </PageContainer>
    );
};

export default Newspapers;
