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

const SouthAmerica = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'South America',
        description: 'Explore South America - Amazon, Andes, and vibrant cultures',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'South America' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800', title: 'Rio', description: 'Rio de Janeiro' },
        { url: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800', title: 'Machu Picchu', description: 'Inca ruins' },
        { url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800', title: 'Amazon', description: 'Rainforest' },
        { url: 'https://images.unsplash.com/photo-1591283815526-f6d00e43eb96?w=800', title: 'Argentina', description: 'Buenos Aires' },
        { url: 'https://images.unsplash.com/photo-1547057852-b3cdc0cf4aed?w=800', title: 'Andes', description: 'Mountain range' },
        { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', title: 'Iguazu Falls', description: 'Waterfall' },
        { url: 'https://images.unsplash.com/photo-1532168124353-88c05c06dfc5?w=800', title: 'Patagonia', description: 'Southern wilderness' },
        { url: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=800', title: 'Galapagos', description: 'Islands' },
        { url: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800', title: 'Christ the Redeemer', description: 'Rio landmark' },
        { url: 'https://images.unsplash.com/photo-1567596388756-f6d710c8fc07?w=800', title: 'Cartagena', description: 'Colombia coast' },
        { url: 'https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800', title: 'Lake Titicaca', description: 'Highest lake' },
        { url: 'https://images.unsplash.com/photo-1619546952812-520e98064a52?w=800', title: 'Salt Flats', description: 'Bolivia' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200', title: 'Ancient Peoples', description: '3000 BCE - Early civilizations' },
        { url: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200', title: 'Inca Empire', description: '1438-1533 - Great civilization' },
        { url: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200', title: 'Colonial Era', description: '1500s - Spanish/Portuguese rule' },
        { url: 'https://images.unsplash.com/photo-1591283815526-f6d00e43eb96?w=1200', title: 'Independence', description: '1800s - Nations break free' },
        { url: 'https://images.unsplash.com/photo-1547057852-b3cdc0cf4aed?w=1200', title: 'The Andes', description: 'World\'s longest mountain range' },
        { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200', title: 'Natural Wonders', description: 'Iguazu, Amazon, Patagonia' },
        { url: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=1200', title: 'Biodiversity', description: 'Most species on Earth' },
        { url: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1200', title: 'Modern Era', description: 'Present - 430 million people' }
    ];

    const timelineEvents = [
        { year: '3000 BCE', title: 'Early Peoples', description: 'Civilizations emerge.' },
        { year: '1438', title: 'Inca Empire', description: 'Largest pre-Columbian empire.' },
        { year: '1500s', title: 'Colonial Era', description: 'Spanish/Portuguese colonize.' },
        { year: '1810s', title: 'Independence', description: 'Nations gain freedom.' },
        { year: 'Present', title: 'Modern Era', description: '12 countries, 430 million.' }
    ];

    return (
        <PageContainer>
            <SEO title="South America" description="Explore South America" keywords="South America, Amazon, Andes, Brazil, Argentina" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>South America</Title>
                <Subtitle>Home to the Amazon rainforest, Andes mountains, and vibrant cultures from Rio to Patagonia.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Amazon Rainforest" year="Natural" description="World's largest rainforest." inventor="Nature" />
                <TechnologyCard title="Andes Mountains" year="Natural" description="Longest continental range." inventor="Nature" />
                <TechnologyCard title="Brazil" year="1822+" description="Largest South American nation." inventor="Independence" />
                <TechnologyCard title="Machu Picchu" year="1450" description="Inca citadel in Peru." inventor="Inca Empire" />
                <TechnologyCard title="Biodiversity" year="Natural" description="Most species on Earth." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="HdDaB68txek" title="South America" />
            <Timeline events={timelineEvents} title="South American History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="South America" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="South America" images={carouselImages} />
        </PageContainer>
    );
};

export default SouthAmerica;
