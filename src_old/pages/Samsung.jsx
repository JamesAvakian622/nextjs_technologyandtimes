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

const Samsung = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Samsung',
        description: 'Explore Samsung\'s rise to tech dominance',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Organization', name: 'Samsung' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', title: 'Galaxy', description: 'Samsung phone' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'TV', description: 'Samsung display' },
        { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', title: 'Android', description: 'Galaxy device' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Appliances', description: 'Home electronics' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', title: 'Chips', description: 'Semiconductors' },
        { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', title: 'Memory', description: 'Storage devices' },
        { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', title: 'Tech', description: 'Technology' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Innovation', description: 'R&D' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Founded', description: '1938 - Trading company' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1200', title: 'Electronics', description: '1969 - Samsung Electronics' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200', title: 'Semiconductors', description: '1980s - Memory chip leader' },
        { url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1200', title: 'Galaxy', description: '2010 - Smartphone leader' },
        { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200', title: 'Present', description: '#1 smartphone maker' }
    ];

    const timelineEvents = [
        { year: '1938', title: 'Founded', description: 'Trading company.' },
        { year: '1969', title: 'Electronics', description: 'Samsung Electronics.' },
        { year: '1983', title: 'Memory', description: 'DRAM production.' },
        { year: '2010', title: 'Galaxy S', description: 'Smartphone success.' },
        { year: 'Present', title: '#1', description: 'Top smartphone maker.' }
    ];

    return (
        <PageContainer>
            <SEO title="Samsung" description="Explore Samsung's rise to dominance" keywords="Samsung, Galaxy, smartphones, semiconductors, displays" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Samsung</Title>
                <Subtitle>From trading company to the world's largest smartphone maker and semiconductor giant.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Galaxy S" year="2010" description="Android flagship line." inventor="Samsung" />
                <TechnologyCard title="AMOLED" year="2008" description="Display technology leader." inventor="Samsung" />
                <TechnologyCard title="Memory Chips" year="1983" description="World's #1 DRAM maker." inventor="Samsung" />
                <TechnologyCard title="Folding Phones" year="2019" description="Galaxy Fold innovation." inventor="Samsung" />
                <TechnologyCard title="TVs" year="2006+" description="Global TV market leader." inventor="Samsung" />
            </Grid>
            <YouTubeEmbed videoId="bMOm6-TJSdQ" title="Samsung" />
            <Timeline events={timelineEvents} title="Samsung Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Samsung" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Samsung" images={carouselImages} />
        </PageContainer>
    );
};

export default Samsung;
