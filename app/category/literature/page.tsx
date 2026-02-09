'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TechnologyCard from '@/components/TechnologyCard';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Timeline from '@/components/Timeline';
import PhotoAlbum from '@/components/PhotoAlbum';
import ImageCarousel from '@/components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const timelineEvents = [
    { year: '3000 BCE', title: 'Written Word', description: 'Cuneiform writing in Mesopotamia.' },
    { year: '800s', title: 'Arabian Nights', description: 'Oral storytelling tradition.' },
    { year: '1600s', title: 'Shakespeare', description: 'English literature flourishes.' },
    { year: '1800s', title: 'Novel Golden Age', description: 'Dickens, Twain, Dostoevsky.' },
    { year: '2007', title: 'Kindle', description: 'E-books go mainstream.' },
];

export default function LiteraturePage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📚 Literature & Writers</Title>
                <Subtitle>From ancient epics to modern bestsellers, literature shapes our understanding of humanity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Epic of Gilgamesh" year="2100 BCE" description="One of the earliest known literary works." inventor="Mesopotamia" />
                <TechnologyCard title="Shakespeare" year="1590s" description="The Bard defined English literature." inventor="William Shakespeare" />
                <TechnologyCard title="Don Quixote" year="1605" description="First modern novel." inventor="Miguel de Cervantes" />
                <TechnologyCard title="Dickens Novels" year="1830s" description="Serialized fiction popularizes reading." inventor="Charles Dickens" />
                <TechnologyCard title="Mark Twain" year="1880s" description="American literary giant." inventor="Samuel Clemens" />
                <TechnologyCard title="Hemingway" year="1920s" description="Modernist prose style master." inventor="Ernest Hemingway" />
                <TechnologyCard title="Harry Potter" year="1997" description="Global phenomenon in children's literature." inventor="J.K. Rowling" />
                <TechnologyCard title="E-Books" year="2007" description="Amazon Kindle digitizes reading." inventor="Amazon" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Literature History" />
            <Timeline events={timelineEvents} title="Literature Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Literature" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Literature" images={[]} />
        </PageContainer>
    );
}
