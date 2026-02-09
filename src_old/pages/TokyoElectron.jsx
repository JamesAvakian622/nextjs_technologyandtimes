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

const TokyoElectron = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Semiconductor', description: 'Chip fabrication' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Cleanroom', description: 'Manufacturing facility' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800', title: 'Wafer', description: 'Silicon processing' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', title: 'Equipment', description: 'Fab machinery' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', title: 'Technology', description: 'Advanced systems' },
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', title: 'Innovation', description: 'R&D facilities' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Founded 1963', description: 'Semiconductor equipment pioneer' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200', title: 'Wafer Coating', description: 'Photoresist and coating systems' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Etch Systems', description: 'Plasma etching technology' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200', title: 'Global Leader', description: 'Top semiconductor equipment maker' }
    ];

    const timelineEvents = [
        { year: '1963', title: 'Founded', description: 'Tokyo Electron Laboratories established.' },
        { year: '1978', title: 'Semiconductor Equipment', description: 'Enters chip manufacturing equipment.' },
        { year: '1980s', title: 'Global Expansion', description: 'US and European operations.' },
        { year: '1990s', title: 'Etch Systems', description: 'Plasma etch technology leader.' },
        { year: '2000s', title: 'Coater/Developer', description: 'Photoresist processing dominance.' },
        { year: 'Present', title: 'Top 5 SEMaker', description: 'Global semiconductor equipment leader.' }
    ];

    return (
        <PageContainer>
            <SEO title="Tokyo Electron" description="Tokyo Electron - Leading semiconductor production equipment manufacturer" keywords="Tokyo Electron, TEL, semiconductor equipment, wafer processing" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Tokyo Electron (TEL)</Title>
                <Subtitle>One of the world's largest semiconductor production equipment manufacturers, essential to chip fabrication.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Coater/Developer" year="1980s" description="Photoresist coating and developing systems." inventor="TEL" />
                <TechnologyCard title="Plasma Etch" year="1990s" description="Dry etch systems for chip manufacturing." inventor="TEL" />
                <TechnologyCard title="CVD Systems" year="1990s" description="Chemical vapor deposition equipment." inventor="TEL" />
                <TechnologyCard title="Surface Prep" year="2000s" description="Wafer cleaning and preparation." inventor="TEL" />
                <TechnologyCard title="EUV Support" year="2020s" description="Next-gen lithography equipment support." inventor="TEL" />
            </Grid>
            <YouTubeEmbed videoId="juXBDn1Fj5g" title="Tokyo Electron Semiconductor Manufacturing" />
            <Timeline events={timelineEvents} title="Tokyo Electron Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Tokyo Electron" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Tokyo Electron" images={carouselImages} />
        </PageContainer>
    );
};

export default TokyoElectron;
