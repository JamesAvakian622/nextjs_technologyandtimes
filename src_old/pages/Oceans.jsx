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

const Oceans = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Oceans',
        description: 'Explore Earth\'s oceans - covering 71% of our planet',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Ocean' }, { '@type': 'Thing', name: 'Marine Life' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800', title: 'Ocean', description: 'Deep blue sea' },
        { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', title: 'Waves', description: 'Ocean waves' },
        { url: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800', title: 'Coral', description: 'Coral reef' },
        { url: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800', title: 'Fish', description: 'Tropical fish' },
        { url: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800', title: 'Whale', description: 'Marine mammal' },
        { url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800', title: 'Beach', description: 'Coastline' },
        { url: 'https://images.unsplash.com/photo-1498623116890-37e912163d5d?w=800', title: 'Underwater', description: 'Deep sea' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800', title: 'Turtle', description: 'Sea turtle' },
        { url: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=800', title: 'Jellyfish', description: 'Marine life' },
        { url: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800', title: 'Dolphins', description: 'Ocean mammals' },
        { url: 'https://images.unsplash.com/photo-1497290756760-23ac55edf36f?w=800', title: 'Sunset', description: 'Ocean sunset' },
        { url: 'https://images.unsplash.com/photo-1468413253725-0d5181091126?w=800', title: 'Ship', description: 'Ocean voyage' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200', title: 'Ocean Formation', description: '4 Billion Years Ago - Oceans form' },
        { url: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200', title: 'Life Begins', description: '3.5 Billion Years Ago - First life in seas' },
        { url: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1200', title: 'Marine Diversity', description: 'Fish and coral evolve' },
        { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200', title: 'Age of Exploration', description: '1500s - Ocean voyages begin' },
        { url: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200', title: 'Whaling Era', description: 'Hunting affects populations' },
        { url: 'https://images.unsplash.com/photo-1498623116890-37e912163d5d?w=1200', title: 'Deep Sea Explored', description: '1960 - Mariana Trench visited' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200', title: 'Conservation', description: 'Marine protected areas grow' },
        { url: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=1200', title: 'Present Day', description: 'Protecting 71% of Earth' }
    ];

    const timelineEvents = [
        { year: '4 BYA', title: 'Oceans Form', description: 'Water covers Earth.' },
        { year: '3.5 BYA', title: 'Life Begins', description: 'First life in oceans.' },
        { year: '1500s', title: 'Exploration', description: 'Age of discovery.' },
        { year: '1960', title: 'Deep Dive', description: 'Mariana Trench explored.' },
        { year: 'Present', title: 'Conservation', description: 'Protecting 71% of Earth.' }
    ];

    return (
        <PageContainer>
            <SEO title="The Oceans" description="Explore Earth's oceans" keywords="oceans, Pacific, Atlantic, marine life, coral reefs" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>The Oceans</Title>
                <Subtitle>Covering 71% of Earth's surface, the five oceans contain 97% of all water and most of life on our planet.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Pacific Ocean" year="Largest" description="165 million km², 46% of all ocean water." inventor="Nature" />
                <TechnologyCard title="Atlantic Ocean" year="2nd Largest" description="Separates Americas from Europe/Africa." inventor="Nature" />
                <TechnologyCard title="Indian Ocean" year="3rd Largest" description="Warms surrounding continents." inventor="Nature" />
                <TechnologyCard title="Mariana Trench" year="Deepest" description="10,994 meters deep." inventor="Nature" />
                <TechnologyCard title="Marine Life" year="Diverse" description="Over 230,000 known species." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="l6N9DjnrSNs?start=84" title="Oceans" />
            <Timeline events={timelineEvents} title="Ocean History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Oceans" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Oceans" images={carouselImages} />
        </PageContainer>
    );
};

export default Oceans;
