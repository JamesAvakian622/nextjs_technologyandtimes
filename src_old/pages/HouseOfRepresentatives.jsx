import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const HouseOfRepresentatives = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'House of Representatives',
        description: 'Explore the lower chamber of Congress',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'GovernmentOrganization', name: 'U.S. House of Representatives' },
            { '@type': 'Thing', name: 'Speaker of the House' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Capitol', description: 'House chamber location' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Flag', description: 'American democracy' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800', title: 'Congress', description: 'Legislative branch' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800', title: 'Washington', description: 'D.C. monument' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=800', title: 'Lincoln', description: 'Memorial' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=800', title: 'White House', description: 'Coordinates with Congress' },
        { url: 'https://images.unsplash.com/photo-1604138726463-c5c1c9393b1e?w=800', title: 'Jefferson', description: 'Founder' },
        { url: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800', title: 'Presidents', description: 'Mount Rushmore' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'First House', description: '1789 - 65 representatives begin work' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=1200', title: 'Growth', description: '1800s - House grows with nation' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Fixed at 435', description: '1929 - Permanent Apportionment Act' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=1200', title: 'Modern Era', description: '1960s+ - Civil rights era changes' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=1200', title: 'Today', description: 'Present - "People\'s House"' }
    ];

    const timelineEvents = [
        { year: '1789', title: 'First House', description: '65 representatives serve.' },
        { year: '1800', title: 'Capitol Move', description: 'House moves to D.C.' },
        { year: '1913', title: 'Direct Election', description: '17th Amendment changes Senate.' },
        { year: '1929', title: '435 Fixed', description: 'Permanent size established.' },
        { year: '2007', title: 'First Woman Speaker', description: 'Nancy Pelosi leads House.' },
        { year: 'Present', title: 'Today', description: '435 members, 2-year terms.' }
    ];

    return (
        <PageContainer>
            <SEO title="House of Representatives" description="Explore the lower chamber of Congress" keywords="House of Representatives, Congress, Speaker, legislation" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>House of Representatives</Title>
                <Subtitle>The "People's House" with 435 members elected every two years based on state population.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="435 Members" year="1929+" description="Fixed number based on population." inventor="Apportionment Act" />
                <TechnologyCard title="Speaker of House" year="1789+" description="Third in presidential succession." inventor="Constitution" />
                <TechnologyCard title="Revenue Bills" year="1789+" description="All tax bills must originate here." inventor="Article I" />
                <TechnologyCard title="Impeachment" year="1789+" description="House brings impeachment charges." inventor="Constitution" />
                <TechnologyCard title="2-Year Terms" year="1789+" description="Elections every 2 years." inventor="Article I" />
                <TechnologyCard title="Committees" year="1789+" description="Specialized legislative work." inventor="House Rules" />
            </Grid>
            <YouTubeEmbed videoId="xmM3xYEZ-lQ" title="House of Representatives" />
            <Timeline events={timelineEvents} title="House Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="House of Representatives" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="House of Representatives" images={carouselImages} />
        </PageContainer>
    );
};

export default HouseOfRepresentatives;
