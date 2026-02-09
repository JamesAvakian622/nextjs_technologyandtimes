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
    { year: '1863', title: 'Emancipation Proclamation', description: 'Lincoln frees enslaved people.' },
    { year: '1920', title: '19th Amendment', description: 'Women gain voting rights.' },
    { year: '1954', title: 'Brown v. Board', description: 'School segregation ends.' },
    { year: '1964', title: 'Civil Rights Act', description: 'Landmark legislation.' },
    { year: '2015', title: 'Marriage Equality', description: 'Same-sex marriage legalized.' },
];

export default function CivilRightsPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>✊ Civil Rights</Title>
                <Subtitle>The ongoing struggle for equality and justice for all people.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Abolition Movement" year="1800s" description="Fight to end slavery in America." inventor="Frederick Douglass" />
                <TechnologyCard title="Suffrage Movement" year="1848" description="Women's fight for voting rights." inventor="Susan B. Anthony" />
                <TechnologyCard title="Brown v. Board of Education" year="1954" description="Ended school segregation." inventor="Thurgood Marshall" />
                <TechnologyCard title="Montgomery Bus Boycott" year="1955" description="Sparked by Rosa Parks' arrest." inventor="Rosa Parks" />
                <TechnologyCard title="March on Washington" year="1963" description="'I Have a Dream' speech." inventor="Martin Luther King Jr." />
                <TechnologyCard title="Civil Rights Act" year="1964" description="Prohibited discrimination." inventor="Lyndon B. Johnson" />
                <TechnologyCard title="Voting Rights Act" year="1965" description="Protected minority voting." inventor="U.S. Congress" />
                <TechnologyCard title="Obergefell v. Hodges" year="2015" description="Legalized same-sex marriage." inventor="Supreme Court" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="Civil Rights History" />
            <Timeline events={timelineEvents} title="Civil Rights Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Civil Rights" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Civil Rights" images={[]} />
        </PageContainer>
    );
}
