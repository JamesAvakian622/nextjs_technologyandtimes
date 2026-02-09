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
    { year: '1961', title: 'First Robot', description: 'Unimate on GM assembly line.' },
    { year: '1970s', title: 'Industrial Robots', description: 'Manufacturing automation.' },
    { year: '1999', title: 'AIBO', description: 'Sony robot pet.' },
    { year: '2000', title: 'ASIMO', description: 'Honda humanoid robot.' },
    { year: '2020s', title: 'Service Robots', description: 'Robots enter daily life.' },
];

export default function RoboticsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦾 Robotics</Title>
                <Subtitle>Machines designed to perform tasks, from industrial arms to humanoids.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Unimate" year="1961" description="First industrial robot." inventor="George Devol" />
                <TechnologyCard title="Industrial Arms" year="1970s" description="Factory automation." inventor="Various" />
                <TechnologyCard title="Mars Rovers" year="1997" description="Robotic space exploration." inventor="NASA" />
                <TechnologyCard title="ASIMO" year="2000" description="Humanoid walking robot." inventor="Honda" />
                <TechnologyCard title="Roomba" year="2002" description="Autonomous vacuum." inventor="iRobot" />
                <TechnologyCard title="Da Vinci" year="2000" description="Surgical robotics." inventor="Intuitive Surgical" />
                <TechnologyCard title="Boston Dynamics" year="2020s" description="Advanced locomotion robots." inventor="Boston Dynamics" />
                <TechnologyCard title="Tesla Bot" year="2022" description="Humanoid assistant robot." inventor="Tesla" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Robotics" />
            <Timeline events={timelineEvents} title="Robotics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Robotics" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Robotics" images={[]} />
        </PageContainer>
    );
}
