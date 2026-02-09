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

const Energy = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Energy',
        description: 'Explore energy - from fossil fuels to renewable sources',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Energy' }, { '@type': 'Thing', name: 'Renewable Energy' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800', title: 'Solar', description: 'Solar panels' },
        { url: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800', title: 'Wind', description: 'Wind turbines' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Power', description: 'Power lines' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', title: 'Nuclear', description: 'Power plant' },
        { url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800', title: 'Sunset', description: 'Solar energy' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=800', title: 'Electric', description: 'EV charging' },
        { url: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=800', title: 'Oil', description: 'Fossil fuels' },
        { url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800', title: 'Hydro', description: 'Hydroelectric dam' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=1200', title: 'Fossil Fuels', description: '1800s - Industrial Revolution' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200', title: 'Nuclear', description: '1954 - First nuclear plant' },
        { url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200', title: 'Solar', description: '1970s - Solar technology grows' },
        { url: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200', title: 'Wind', description: '1980s - Wind farms emerge' },
        { url: 'https://images.unsplash.com/photo-1584276433295-4b49a252e5a1?w=1200', title: 'Electric', description: 'Present - Clean energy transition' }
    ];

    const timelineEvents = [
        { year: '1800s', title: 'Coal', description: 'Industrial Revolution.' },
        { year: '1859', title: 'Oil', description: 'First oil well drilled.' },
        { year: '1954', title: 'Nuclear', description: 'First power plant.' },
        { year: '1970s', title: 'Solar', description: 'Cells become practical.' },
        { year: 'Present', title: 'Renewables', description: 'Clean energy transition.' }
    ];

    return (
        <PageContainer>
            <SEO title="Energy" description="Explore energy sources" keywords="energy, solar, wind, nuclear, renewable, electricity" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Energy</Title>
                <Subtitle>From fossil fuels to renewables, energy powers civilization and shapes our planet's future.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Solar" year="1954" description="Clean, renewable. 3% of global power." inventor="Bell Labs" />
                <TechnologyCard title="Wind" year="1880s" description="12% of global electricity." inventor="James Blyth" />
                <TechnologyCard title="Nuclear" year="1954" description="10% of global electricity." inventor="Obninsk, Russia" />
                <TechnologyCard title="Fossil Fuels" year="1800s" description="Coal, oil, gas. 80% of energy." inventor="Industrial Age" />
                <TechnologyCard title="Hydroelectric" year="1882" description="16% of global electricity." inventor="H.J. Rogers" />
            </Grid>
            <YouTubeEmbed videoId="TpGGzF1FSZA" title="The Future of Energy - Documentary" />
            <Timeline events={timelineEvents} title="Energy History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Energy" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Energy" images={carouselImages} />
        </PageContainer>
    );
};

export default Energy;
