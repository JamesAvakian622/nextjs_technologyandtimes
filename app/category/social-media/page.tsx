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
    { year: '1837', title: 'Telegraph', description: 'Morse code communication.' },
    { year: '1876', title: 'Telephone', description: 'Voice communication.' },
    { year: '1920', title: 'Radio', description: 'Broadcast era begins.' },
    { year: '1990', title: 'Internet', description: 'World Wide Web launches.' },
    { year: '2004', title: 'Social Media', description: 'Facebook changes communication.' },
];

export default function SocialMediaPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>📱 Social Media</Title>
                <Subtitle>Platforms that have transformed how humanity connects and shares.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Facebook" year="2004" description="World's largest social network." inventor="Mark Zuckerberg" />
                <TechnologyCard title="YouTube" year="2005" description="Video sharing platform." inventor="Chad Hurley, Steve Chen" />
                <TechnologyCard title="Twitter/X" year="2006" description="Microblogging platform." inventor="Jack Dorsey" />
                <TechnologyCard title="Instagram" year="2010" description="Photo sharing network." inventor="Kevin Systrom" />
                <TechnologyCard title="Snapchat" year="2011" description="Disappearing messages." inventor="Evan Spiegel" />
                <TechnologyCard title="TikTok" year="2016" description="Short-form video platform." inventor="ByteDance" />
                <TechnologyCard title="LinkedIn" year="2003" description="Professional network." inventor="Reid Hoffman" />
                <TechnologyCard title="WhatsApp" year="2009" description="Messaging app." inventor="Jan Koum, Brian Acton" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Social Media" />
            <Timeline events={timelineEvents} title="Social Media Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Social Media" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Social Media" images={[]} />
        </PageContainer>
    );
}
