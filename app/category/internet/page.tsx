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
    { year: '1969', title: 'ARPANET', description: 'Internet predecessor.' },
    { year: '1991', title: 'World Wide Web', description: 'Tim Berners-Lee launches web.' },
    { year: '1995', title: 'Commercialization', description: 'Internet goes mainstream.' },
    { year: '2004', title: 'Web 2.0', description: 'Social web emerges.' },
    { year: '2020s', title: 'Web3', description: 'Decentralized internet?' },
];

export default function InternetPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌐 Internet</Title>
                <Subtitle>The global network that connects billions of people and devices worldwide.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="ARPANET" year="1969" description="First computer network." inventor="DARPA" />
                <TechnologyCard title="TCP/IP" year="1983" description="Internet protocol standard." inventor="Vint Cerf, Bob Kahn" />
                <TechnologyCard title="World Wide Web" year="1991" description="Hypertext system." inventor="Tim Berners-Lee" />
                <TechnologyCard title="Google" year="1998" description="Search engine dominance." inventor="Larry Page, Sergey Brin" />
                <TechnologyCard title="Broadband" year="2000s" description="High-speed internet." inventor="Various ISPs" />
                <TechnologyCard title="WiFi" year="1999" description="Wireless networking." inventor="IEEE 802.11" />
                <TechnologyCard title="Cloud Computing" year="2006" description="Internet-based services." inventor="Amazon AWS" />
                <TechnologyCard title="5G" year="2019" description="Mobile internet evolution." inventor="Various Carriers" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Internet History" />
            <Timeline events={timelineEvents} title="Internet Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Internet" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Internet" images={[]} />
        </PageContainer>
    );
}
