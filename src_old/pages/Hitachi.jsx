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

const Hitachi = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Industrial', description: 'Hitachi machinery' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Train', description: 'High-speed rail' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Technology', description: 'Electronics' },
        { url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800', title: 'Construction', description: 'Heavy equipment' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800', title: 'Energy', description: 'Power systems' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', title: 'Data Center', description: 'IT infrastructure' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Founded 1910', description: 'Hitachi begins as electrical repair shop' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Rail Systems', description: 'World-class train manufacturing' },
        { url: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200', title: 'Energy Solutions', description: 'Nuclear and renewable power' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'IT & Digital', description: 'Enterprise solutions today' }
    ];

    const timelineEvents = [
        { year: '1910', title: 'Founded', description: 'Namihei Odaira founds Hitachi in Ibaraki.' },
        { year: '1924', title: 'Electric Locomotives', description: 'First Japanese electric locomotives.' },
        { year: '1956', title: 'Computers', description: 'Enters computer business.' },
        { year: '1969', title: 'HVAC Systems', description: 'Major air conditioning manufacturer.' },
        { year: '1999', title: 'Hard Drives', description: 'Forms Hitachi GST (sold to WD 2012).' },
        { year: 'Present', title: 'Social Innovation', description: 'IT, rail, energy, healthcare solutions.' }
    ];

    return (
        <PageContainer>
            <SEO title="Hitachi" description="Hitachi Ltd - Japanese industrial and technology conglomerate" keywords="Hitachi, Japanese electronics, industrial, rail, energy" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Hitachi, Ltd.</Title>
                <Subtitle>From a small electrical repair shop in 1910 to a global leader in social infrastructure, Hitachi powers modern society.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Rail Systems" year="1924" description="High-speed trains and rail infrastructure worldwide." inventor="Hitachi Rail" />
                <TechnologyCard title="Power Systems" year="1910s" description="Nuclear, thermal, and renewable energy solutions." inventor="Hitachi Energy" />
                <TechnologyCard title="IT Services" year="1956" description="Enterprise computing and data solutions." inventor="Hitachi Vantara" />
                <TechnologyCard title="Construction Equipment" year="1949" description="Excavators and heavy machinery." inventor="Hitachi Construction" />
                <TechnologyCard title="Medical Systems" year="1970s" description="MRI, CT scanners, healthcare IT." inventor="Hitachi Healthcare" />
            </Grid>
            <YouTubeEmbed videoId="Zp8_FzJO458" title="Hitachi Corporate History" />
            <Timeline events={timelineEvents} title="Hitachi Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Hitachi" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Hitachi" images={carouselImages} />
        </PageContainer>
    );
};

export default Hitachi;
