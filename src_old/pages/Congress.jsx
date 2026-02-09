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

const Congress = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'U.S. Congress',
        description: 'Explore the legislative branch - Senate and House of Representatives',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'GovernmentOrganization', name: 'U.S. Senate' },
            { '@type': 'GovernmentOrganization', name: 'U.S. House of Representatives' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Capitol', description: 'Capitol Building' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800', title: 'Senate', description: 'Senate chamber' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Flag', description: 'National symbol' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800', title: 'Washington', description: 'D.C. monument' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=800', title: 'Lincoln', description: 'Memorial' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=800', title: 'White House', description: 'Executive Branch' },
        { url: 'https://images.unsplash.com/photo-1604138726463-c5c1c9393b1e?w=800', title: 'Jefferson', description: 'Memorial' },
        { url: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800', title: 'Rushmore', description: 'Presidents' },
        { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800', title: 'Mall', description: 'National Mall' },
        { url: 'https://images.unsplash.com/photo-1582210449638-91b2e7824e07?w=800', title: 'Constitution', description: 'Founding document' },
        { url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800', title: 'Library', description: 'Library of Congress' },
        { url: 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=800', title: 'Supreme Court', description: 'Judicial branch' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'First Congress', description: '1789 - Congress meets in New York' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=1200', title: 'Capitol Built', description: '1800 - Congress moves to D.C.' },
        { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200', title: 'Civil War Era', description: '1860s - Reconstruction amendments' },
        { url: 'https://images.unsplash.com/photo-1582210449638-91b2e7824e07?w=1200', title: 'Suffrage', description: '1920 - 19th Amendment passes' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'New Deal', description: '1930s - Major legislation passes' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=1200', title: 'Civil Rights', description: '1960s - Historic legislation' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=1200', title: 'Modern Era', description: '2000s - Partisan divisions grow' },
        { url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200', title: 'Today', description: 'Present - 535 members serve' }
    ];

    const timelineEvents = [
        { year: '1789', title: 'First Congress', description: 'Meets in New York City.' },
        { year: '1800', title: 'D.C. Move', description: 'Congress moves to Capitol.' },
        { year: '1865', title: '13th Amendment', description: 'Abolishes slavery.' },
        { year: '1920', title: '19th Amendment', description: 'Women\'s suffrage passes.' },
        { year: '1964', title: 'Civil Rights Act', description: 'Historic legislation passes.' },
        { year: 'Present', title: '118th Congress', description: '100 senators, 435 representatives.' }
    ];

    return (
        <PageContainer>
            <SEO title="U.S. Congress" description="Explore the legislative branch" keywords="Congress, Senate, House, legislation, Capitol" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>U.S. Congress</Title>
                <Subtitle>The legislative branch consists of the Senate (100 members) and House of Representatives (435 members).</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="U.S. Senate" year="1789+" description="100 senators, 2 per state, 6-year terms." inventor="Article I" />
                <TechnologyCard title="House of Representatives" year="1789+" description="435 members, proportional, 2-year terms." inventor="Article I" />
                <TechnologyCard title="Lawmaking" year="1789+" description="Bills must pass both chambers." inventor="Constitution" />
                <TechnologyCard title="Committees" year="1789+" description="Specialized groups draft legislation." inventor="Various" />
                <TechnologyCard title="Impeachment" year="1789+" description="House impeaches, Senate tries." inventor="Constitution" />
                <TechnologyCard title="Override Veto" year="1789+" description="2/3 vote in both chambers." inventor="Constitution" />
            </Grid>
            <YouTubeEmbed videoId="n9defOwVWS8" title="Congress" />
            <Timeline events={timelineEvents} title="Congress Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="U.S. Congress" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="U.S. Congress" images={carouselImages} />
        </PageContainer>
    );
};

export default Congress;
