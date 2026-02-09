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

const Executives = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Business Executives & Leaders',
        description: 'Explore the most influential business leaders and CEOs in history',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Person', name: 'Steve Jobs' },
            { '@type': 'Person', name: 'Bill Gates' },
            { '@type': 'Person', name: 'Elon Musk' },
            { '@type': 'Person', name: 'Jeff Bezos' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800', title: 'Executive', description: 'Business leader portrait' },
        { url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800', title: 'CEO', description: 'Corporate leadership' },
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Businessman', description: 'Professional executive' },
        { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800', title: 'Business Leader', description: 'Female executive' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800', title: 'Board Meeting', description: 'Corporate leadership' },
        { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800', title: 'Conference', description: 'Business presentation' },
        { url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800', title: 'Office', description: 'Corporate headquarters' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', title: 'Skyscraper', description: 'Corporate building' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200', title: 'Industrial Era', description: '1901 - Carnegie sells steel empire for $480M' },
        { url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=1200', title: 'Tech Revolution', description: '1975 - Gates and Jobs launch personal computing' },
        { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200', title: 'Internet Age', description: '1994-1998 - Bezos, Page, Brin build internet giants' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200', title: 'Social Media', description: '2004 - Zuckerberg creates Facebook' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', title: 'AI Era', description: 'Present - Huang, Nadella lead AI revolution' }
    ];

    const timelineEvents = [
        { year: '1901', title: 'Carnegie', description: 'Sells steel empire for $480M.' },
        { year: '1913', title: 'Ford', description: 'Assembly line revolutionizes manufacturing.' },
        { year: '1975', title: 'Gates', description: 'Co-founds Microsoft at 19.' },
        { year: '1976', title: 'Jobs', description: 'Co-founds Apple in garage.' },
        { year: '1994', title: 'Bezos', description: 'Starts Amazon online bookstore.' },
        { year: '2015', title: 'Musk', description: 'Tesla becomes most valuable carmaker.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Business Executives & Leaders"
                description="Explore the most influential business leaders and CEOs in history"
                keywords="executives, CEOs, business leaders, Steve Jobs, Bill Gates, Elon Musk"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Business Executives & Leaders</Title>
                <Subtitle>Visionary leaders who built trillion-dollar companies and transformed industries from steel to technology.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Steve Jobs" year="Apple Co-Founder" description="iPhone, iPad, Mac revolutionized tech. Apple $3T+." inventor="Apple, Pixar" />
                <TechnologyCard title="Bill Gates" year="Microsoft Co-Founder" description="Windows on 1B+ PCs. $50B+ donated to charity." inventor="Microsoft" />
                <TechnologyCard title="Elon Musk" year="Tesla, SpaceX CEO" description="Electric vehicles, space exploration. Richest person." inventor="Tesla, SpaceX" />
                <TechnologyCard title="Jeff Bezos" year="Amazon Founder" description="Built Amazon to $1.5T. AWS cloud computing." inventor="Amazon" />
                <TechnologyCard title="Mark Zuckerberg" year="Meta CEO" description="3+ billion users. Instagram, WhatsApp." inventor="Meta" />
                <TechnologyCard title="Warren Buffett" year="Berkshire CEO" description="Oracle of Omaha. Value investing legend." inventor="Berkshire Hathaway" />
                <TechnologyCard title="Jensen Huang" year="NVIDIA CEO" description="Built $2T+ AI chip leader." inventor="NVIDIA" />
                <TechnologyCard title="Satya Nadella" year="Microsoft CEO" description="Transformed Microsoft with Azure and AI." inventor="Microsoft" />
            </Grid>

            <YouTubeEmbed videoId="Tuw8hxrFBH8" title="The Mindset of Billionaire CEOs" />
            <Timeline events={timelineEvents} title="Business Leaders Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Business Executives" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Business Executives" images={carouselImages} />
        </PageContainer>
    );
};

export default Executives;
