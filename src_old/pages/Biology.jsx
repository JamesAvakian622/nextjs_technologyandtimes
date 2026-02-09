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

const Biology = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Biology & Human DNA',
        description: 'Explore biology and the code of life',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Biology' }, { '@type': 'Thing', name: 'DNA' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800', title: 'DNA', description: 'Double helix' },
        { url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800', title: 'Cells', description: 'Cellular biology' },
        { url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800', title: 'Brain', description: 'Neuroscience' },
        { url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800', title: 'Genetics', description: 'Gene research' },
        { url: 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800', title: 'Virus', description: 'Microbiology' },
        { url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800', title: 'Research', description: 'Lab work' },
        { url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800', title: 'Molecule', description: 'Molecular biology' },
        { url: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=800', title: 'Microscope', description: 'Research tools' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200', title: 'Evolution Theory', description: '1859 - Darwin\'s Origin of Species' },
        { url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200', title: 'Cell Theory', description: 'All life is cells' },
        { url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1200', title: 'DNA Discovery', description: '1953 - Watson and Crick' },
        { url: 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=1200', title: 'Human Genome', description: '2003 - Sequence completed' },
        { url: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1200', title: 'CRISPR', description: 'Present - Gene editing era' }
    ];

    const timelineEvents = [
        { year: '1859', title: 'Evolution', description: 'Darwin\'s theory published.' },
        { year: '1953', title: 'DNA Structure', description: 'Double helix discovered.' },
        { year: '1996', title: 'Dolly', description: 'First cloned mammal.' },
        { year: '2003', title: 'Human Genome', description: 'Sequence completed.' },
        { year: 'Present', title: 'CRISPR', description: 'Gene editing revolution.' }
    ];

    return (
        <PageContainer>
            <SEO title="Biology & Human DNA" description="Explore biology and DNA" keywords="biology, DNA, genetics, evolution, cells" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Biology & Human DNA</Title>
                <Subtitle>From Darwin's evolution to CRISPR gene editing, biology reveals the code of life within every cell.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="DNA" year="1953" description="3 billion base pairs in human genome." inventor="Watson & Crick" />
                <TechnologyCard title="Evolution" year="1859" description="Natural selection drives change." inventor="Charles Darwin" />
                <TechnologyCard title="Cell Theory" year="1839" description="All life composed of cells." inventor="Schleiden & Schwann" />
                <TechnologyCard title="Genetics" year="1866" description="Inheritance of traits." inventor="Gregor Mendel" />
                <TechnologyCard title="CRISPR" year="2012" description="Precise gene editing." inventor="Doudna & Charpentier" />
            </Grid>
            <YouTubeEmbed videoId="fCd6P7Ya160" title="DNA Documentary" />
            <Timeline events={timelineEvents} title="Biology Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Biology" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Biology" images={carouselImages} />
        </PageContainer>
    );
};

export default Biology;
