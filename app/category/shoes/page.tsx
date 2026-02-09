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
    { year: '1892', title: 'Vogue Magazine', description: 'Fashion journalism begins.' },
    { year: '1917', title: 'Converse', description: 'Basketball shoes become cultural icons.' },
    { year: '1964', title: 'Nike Founded', description: 'Athletic footwear revolution.' },
    { year: '1985', title: 'Air Jordan', description: 'Sneaker culture explodes.' },
    { year: '2010s', title: 'Sneaker Resale', description: 'Shoes as investment assets.' },
];

export default function ShoesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>👟 Shoes & Footwear</Title>
                <Subtitle>From ancient sandals to modern sneakers, footwear has combined function with fashion.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Converse All Stars" year="1917" description="Iconic basketball shoe." inventor="Converse" />
                <TechnologyCard title="Adidas" year="1949" description="German sportswear giant with three stripes." inventor="Adolf Dassler" />
                <TechnologyCard title="Puma" year="1948" description="Founded by Rudolf Dassler after Adidas split." inventor="Rudolf Dassler" />
                <TechnologyCard title="Nike Waffle Trainer" year="1974" description="Revolutionary running shoe sole." inventor="Bill Bowerman" />
                <TechnologyCard title="Air Jordan 1" year="1985" description="Launched sneaker culture and hype." inventor="Nike/Michael Jordan" />
                <TechnologyCard title="Doc Martens" year="1947" description="British boot icon." inventor="Klaus Märtens" />
                <TechnologyCard title="Yeezy" year="2015" description="Kanye West's influential sneaker line." inventor="Kanye West/Adidas" />
                <TechnologyCard title="Crocs" year="2002" description="Controversial but wildly successful foam clogs." inventor="Crocs Inc" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Footwear History" />
            <Timeline events={timelineEvents} title="Footwear Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Shoes" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Shoes" images={[]} />
        </PageContainer>
    );
}
