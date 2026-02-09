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

const NEC = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800', title: 'Telecom', description: 'Network equipment' },
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', title: 'Data Center', description: 'Enterprise IT' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', title: 'Global', description: 'Worldwide operations' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Technology', description: 'Electronics' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', title: 'Network', description: 'Infrastructure' },
        { url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800', title: 'AI', description: 'Facial recognition' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200', title: 'Founded 1899', description: 'Nippon Electric Company' },
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200', title: 'Supercomputers', description: 'Earth Simulator (2002)' },
        { url: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1200', title: 'NeoFace', description: 'World-leading facial recognition' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200', title: '5G Networks', description: 'Telecom infrastructure' }
    ];

    const timelineEvents = [
        { year: '1899', title: 'Founded', description: 'Nippon Electric Company established.' },
        { year: '1954', title: 'Transistors', description: 'First Japanese transistor production.' },
        { year: '1979', title: 'PC-8001', description: 'Pioneering personal computer.' },
        { year: '1982', title: 'C&C Vision', description: 'Computers & Communications strategy.' },
        { year: '2002', title: 'Earth Simulator', description: 'World\'s fastest supercomputer.' },
        { year: 'Present', title: 'Digital Solutions', description: '5G, AI, biometrics leader.' }
    ];

    return (
        <PageContainer>
            <SEO title="NEC Corporation" description="NEC - Japanese telecom and IT solutions giant" keywords="NEC, Japanese technology, telecom, facial recognition, supercomputer" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>NEC Corporation</Title>
                <Subtitle>Japan's oldest technology company, pioneering computers, telecom, and AI since 1899.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="PC-8001" year="1979" description="Pioneering Japanese personal computer." inventor="NEC" />
                <TechnologyCard title="Earth Simulator" year="2002" description="World's fastest supercomputer." inventor="NEC/JAMSTEC" />
                <TechnologyCard title="NeoFace" year="2010s" description="World's #1 facial recognition technology." inventor="NEC" />
                <TechnologyCard title="5G Networks" year="2020s" description="Telecom infrastructure solutions." inventor="NEC" />
                <TechnologyCard title="SX-Aurora" year="2018" description="Vector supercomputer architecture." inventor="NEC" />
            </Grid>
            <YouTubeEmbed videoId="mJGyt-I4i7A" title="NEC Corporate History" />
            <Timeline events={timelineEvents} title="NEC Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="NEC" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="NEC" images={carouselImages} />
        </PageContainer>
    );
};

export default NEC;
