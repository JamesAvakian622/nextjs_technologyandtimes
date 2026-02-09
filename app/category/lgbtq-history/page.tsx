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
    { year: '1969', title: 'Stonewall Riots', description: 'LGBTQ+ rights movement begins.' },
    { year: '1973', title: 'APA Change', description: 'Homosexuality not a disorder.' },
    { year: '1996', title: 'DOMA', description: 'Defense of Marriage Act.' },
    { year: '2015', title: 'Marriage Equality', description: 'Same-sex marriage legal.' },
    { year: '2020s', title: 'Rights Debates', description: 'Ongoing policy discussions.' },
];

export default function LGBTQHistoryPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🏳️‍🌈 LGBTQ+ History</Title>
                <Subtitle>The history of LGBTQ+ rights and the fight for equality.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Stonewall Riots" year="1969" description="Beginning of modern LGBTQ+ movement." inventor="NYC" />
                <TechnologyCard title="First Pride March" year="1970" description="Anniversary of Stonewall." inventor="NYC" />
                <TechnologyCard title="Harvey Milk" year="1977" description="First openly gay elected official." inventor="San Francisco" />
                <TechnologyCard title="AIDS Crisis" year="1981" description="Community devastated, activism rises." inventor="Various" />
                <TechnologyCard title="Don't Ask Don't Tell End" year="2011" description="Open service in military." inventor="U.S. Government" />
                <TechnologyCard title="Marriage Equality" year="2015" description="Supreme Court legalizes same-sex marriage." inventor="Obergefell v. Hodges" />
                <TechnologyCard title="Pride Month" year="June" description="Annual celebration and remembrance." inventor="LGBTQ+ Community" />
                <TechnologyCard title="Transgender Rights" year="Present" description="Ongoing civil rights expansion." inventor="Various" />
            </Grid>
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="LGBTQ+ History" />
            <Timeline events={timelineEvents} title="LGBTQ+ Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="LGBTQ History" photos={[]} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="LGBTQ History" images={[]} />
        </PageContainer>
    );
}
