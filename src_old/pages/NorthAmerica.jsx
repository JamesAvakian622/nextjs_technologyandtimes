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

const NorthAmerica = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'North America',
        description: 'Explore North America - diverse landscapes and cultures',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'North America' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800', title: 'New York', description: 'NYC skyline' },
        { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800', title: 'Grand Canyon', description: 'Natural wonder' },
        { url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800', title: 'Canada', description: 'Rocky Mountains' },
        { url: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=800', title: 'Mexico', description: 'Mayan pyramid' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Yellowstone', description: 'National park' },
        { url: 'https://images.unsplash.com/photo-1422464804701-7d8356b3a42f?w=800', title: 'Las Vegas', description: 'Nevada desert' },
        { url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800', title: 'San Francisco', description: 'Golden Gate' },
        { url: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800', title: 'Hawaii', description: 'Tropical islands' },
        { url: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800', title: 'Niagara Falls', description: 'Waterfall border' },
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800', title: 'Alaska', description: 'Northern wilderness' },
        { url: 'https://images.unsplash.com/photo-1474540412665-1cdae210ae6b?w=800', title: 'Chicago', description: 'Illinois skyline' },
        { url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?w=800', title: 'Monument Valley', description: 'Desert landscape' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=1200', title: 'Ancient Peoples', description: '15,000 BCE - First humans arrive' },
        { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200', title: 'Native Civilizations', description: 'Maya, Aztec, Inca flourish' },
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200', title: 'Colonial Era', description: '1492+ - European exploration' },
        { url: 'https://images.unsplash.com/photo-1474540412665-1cdae210ae6b?w=1200', title: 'Independence', description: '1776 - USA declares independence' },
        { url: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200', title: 'Westward Expansion', description: '1800s - Manifest Destiny' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', title: 'National Parks', description: 'Conservation begins' },
        { url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200', title: 'Modern Cities', description: 'Economic powerhouses grow' },
        { url: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=1200', title: 'Present Day', description: '580 million people today' }
    ];

    const timelineEvents = [
        { year: '15,000 BCE', title: 'First Peoples', description: 'Humans cross from Asia.' },
        { year: '300 CE', title: 'Maya', description: 'Great civilization rises.' },
        { year: '1492', title: 'Columbus', description: 'European contact begins.' },
        { year: '1776', title: 'USA Founded', description: 'Declaration of Independence.' },
        { year: 'Present', title: 'Modern Era', description: 'USA, Canada, Mexico thrive.' }
    ];

    return (
        <PageContainer>
            <SEO title="North America" description="Explore North America" keywords="North America, USA, Canada, Mexico" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>North America</Title>
                <Subtitle>From the frozen Arctic to tropical Caribbean, North America spans diverse climates, cultures, and landscapes.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="United States" year="1776+" description="World's largest economy." inventor="Founding Fathers" />
                <TechnologyCard title="Canada" year="1867+" description="Second largest country." inventor="British/French" />
                <TechnologyCard title="Mexico" year="1821+" description="Rich Maya/Aztec heritage." inventor="Independence" />
                <TechnologyCard title="Grand Canyon" year="Natural" description="1.8 billion years old." inventor="Nature" />
                <TechnologyCard title="Great Lakes" year="Natural" description="21% of world's fresh water." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="4E9OcgW-z2o" title="North America" />
            <Timeline events={timelineEvents} title="North American History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="North America" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="North America" images={carouselImages} />
        </PageContainer>
    );
};

export default NorthAmerica;
