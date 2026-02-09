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

const Fujitsu = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', title: 'Data Center', description: 'Server infrastructure' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', title: 'Computing', description: 'Enterprise systems' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Technology', description: 'Electronics' },
        { url: 'https://images.unsplash.com/photo-1640552435388-a54879e72b28?w=800', title: 'Supercomputer', description: 'Fugaku' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', title: 'Network', description: 'IT services' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', title: 'Global', description: 'Worldwide operations' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200', title: 'Founded 1935', description: 'Fuji Electric spin-off' },
        { url: 'https://images.unsplash.com/photo-1640552435388-a54879e72b28?w=1200', title: 'Fugaku', description: 'World\'s fastest supercomputer (2020)' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'IT Services', description: 'Global enterprise solutions' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200', title: 'Digital Future', description: 'AI and quantum computing' }
    ];

    const timelineEvents = [
        { year: '1935', title: 'Founded', description: 'Spin-off from Fuji Electric.' },
        { year: '1954', title: 'FACOM 100', description: 'First Japanese relay computer.' },
        { year: '1962', title: 'Mainframes', description: 'FACOM 222 transistor computer.' },
        { year: '1981', title: 'FM-8', description: 'Personal computer launch.' },
        { year: '2011', title: 'K Computer', description: 'World\'s fastest supercomputer.' },
        { year: '2020', title: 'Fugaku', description: 'Regains #1 supercomputer ranking.' },
        { year: 'Present', title: 'Digital Services', description: 'AI, cloud, and quantum computing.' }
    ];

    return (
        <PageContainer>
            <SEO title="Fujitsu" description="Fujitsu Limited - Japanese IT services and computing giant" keywords="Fujitsu, Japanese technology, supercomputer, Fugaku, IT services" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Fujitsu Limited</Title>
                <Subtitle>From Japan's first computer to the world's fastest supercomputer, Fujitsu leads in IT innovation.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="FACOM Computers" year="1954" description="Japan's first relay computer series." inventor="Fujitsu" />
                <TechnologyCard title="Fugaku Supercomputer" year="2020" description="World's #1 supercomputer." inventor="Fujitsu/RIKEN" />
                <TechnologyCard title="FM Series PC" year="1981" description="Popular Japanese personal computers." inventor="Fujitsu" />
                <TechnologyCard title="SPARC Servers" year="1990s" description="Enterprise Unix systems." inventor="Fujitsu" />
                <TechnologyCard title="Quantum Computing" year="2020s" description="Next-gen computing research." inventor="Fujitsu" />
            </Grid>
            <YouTubeEmbed videoId="3cNhH4MStZY" title="Fujitsu Corporate History" />
            <Timeline events={timelineEvents} title="Fujitsu Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Fujitsu" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Fujitsu" images={carouselImages} />
        </PageContainer>
    );
};

export default Fujitsu;
