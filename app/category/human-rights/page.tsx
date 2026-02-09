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
    { year: '1791', title: 'Bill of Rights', description: 'First 10 amendments ratified.' },
    { year: '1920', title: '19th Amendment', description: 'Women voting rights.' },
    { year: '1964', title: 'Civil Rights Act', description: 'Anti-discrimination law.' },
    { year: '1965', title: 'Voting Rights Act', description: 'Protect minority voting.' },
    { year: '1990', title: 'ADA', description: 'Disability rights protected.' },
];

export default function HumanRightsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🕊️ Human Rights</Title>
                <Subtitle>The fundamental rights and freedoms that belong to all people.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Magna Carta" year="1215" description="Foundation of rights and liberties." inventor="English Barons" />
                <TechnologyCard title="Declaration of Rights of Man" year="1789" description="French Revolution human rights document." inventor="National Assembly" />
                <TechnologyCard title="Universal Declaration" year="1948" description="UN human rights declaration." inventor="Eleanor Roosevelt" />
                <TechnologyCard title="Geneva Conventions" year="1949" description="Treatment of war prisoners." inventor="ICRC" />
                <TechnologyCard title="ADA" year="1990" description="Americans with Disabilities Act." inventor="U.S. Congress" />
                <TechnologyCard title="UN Convention on Rights of Child" year="1989" description="Children's rights protected." inventor="United Nations" />
                <TechnologyCard title="ICC" year="2002" description="International Criminal Court established." inventor="Rome Statute" />
                <TechnologyCard title="GDPR" year="2018" description="Data privacy rights in EU." inventor="European Union" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Human Rights History" />
            <Timeline events={timelineEvents} title="Human Rights Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Human Rights" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Human Rights" images={[]} />
        </PageContainer>
    );
}
