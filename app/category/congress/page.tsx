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
    { year: '1789', title: 'First Congress', description: 'Congress convenes.' },
    { year: '1913', title: '17th Amendment', description: 'Direct election of senators.' },
    { year: '1974', title: 'Budget Act', description: 'Congressional budget process.' },
    { year: '1995', title: 'Republican Revolution', description: 'Gingrich leads House.' },
    { year: '2020s', title: 'Modern Congress', description: 'Divided government continues.' },
];

export default function CongressPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚖️ Congress</Title>
                <Subtitle>The legislative branch of the United States government.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Senate" year="1789" description="100 members, 2 per state." inventor="U.S. Constitution" />
                <TechnologyCard title="House of Representatives" year="1789" description="435 members by population." inventor="U.S. Constitution" />
                <TechnologyCard title="Speaker of the House" year="1789" description="Leader of the House." inventor="Constitution" />
                <TechnologyCard title="Senate Majority Leader" year="1920s" description="Senate floor leader." inventor="Senate Rules" />
                <TechnologyCard title="Committees" year="1789" description="Where legislation is shaped." inventor="Congress" />
                <TechnologyCard title="Filibuster" year="1806" description="Senate unlimited debate." inventor="Senate" />
                <TechnologyCard title="CBO" year="1974" description="Congressional Budget Office." inventor="Budget Act" />
                <TechnologyCard title="Capitol Building" year="1800" description="Congressional home." inventor="William Thornton" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="US Congress" />
            <Timeline events={timelineEvents} title="Congress Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Congress" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Congress" images={[]} />
        </PageContainer>
    );
}
