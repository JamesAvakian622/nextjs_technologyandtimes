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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800', title: 'Floppy Disk', description: 'Vintage storage' },
    { url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800', title: 'Hard Drive', description: 'Digital storage' },
    { url: 'https://images.unsplash.com/photo-1600267204026-85c3cc8e96cd?w=800', title: 'SSD', description: 'Solid state storage' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=1200', title: 'Storage Evolution', description: 'From floppy to cloud' },
];

const timelineEvents = [
    { year: '1956', title: 'Hard Drive', description: 'IBM introduces first hard disk drive.' },
    { year: '1971', title: 'Floppy Disk', description: 'IBM creates 8-inch floppy.' },
    { year: '1982', title: 'CD-ROM', description: 'Optical disc storage debuts.' },
    { year: '1995', title: 'DVD', description: 'High-capacity optical disc.' },
    { year: '2006', title: 'Blu-ray', description: 'HD optical format launches.' },
    { year: '2010s', title: 'Cloud Storage', description: 'Data moves to the cloud.' },
];

export default function DigitalDisksPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💾 Digital Disks & Storage</Title>
                <Subtitle>From punch cards to cloud computing, data storage has evolved dramatically over decades.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Punch Cards" year="1890" description="Early data storage for census." inventor="Herman Hollerith" />
                <TechnologyCard title="Magnetic Tape" year="1951" description="First computer data storage tape." inventor="UNIVAC" />
                <TechnologyCard title="Hard Disk Drive" year="1956" description="IBM RAMAC - first commercial hard drive." inventor="IBM" />
                <TechnologyCard title="Floppy Disk" year="1971" description="8-inch flexible magnetic disk." inventor="IBM" />
                <TechnologyCard title="CD-ROM" year="1982" description="Optical disc storage for computers." inventor="Sony/Philips" />
                <TechnologyCard title="DVD" year="1995" description="Digital Versatile Disc format." inventor="Consortium" />
                <TechnologyCard title="USB Flash Drive" year="2000" description="Portable solid-state storage." inventor="Trek Technology" />
                <TechnologyCard title="Blu-ray" year="2006" description="High-definition optical disc." inventor="Blu-ray Disc Association" />
                <TechnologyCard title="Cloud Storage" year="2010s" description="Remote data storage via internet." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Digital Storage History" />
            <Timeline events={timelineEvents} title="Storage Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Digital Storage" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Digital Storage" images={carouselImages} />
        </PageContainer>
    );
}
