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

const Laws = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'U.S. Laws & Legislation',
        description: 'Explore landmark laws that shaped America',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Legislation', name: 'Constitution' },
            { '@type': 'Legislation', name: 'Bill of Rights' },
            { '@type': 'Legislation', name: 'Civil Rights Act' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800', title: 'Law Books', description: 'Legal reference materials' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800', title: 'Court', description: 'Supreme Court' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Capitol', description: 'Where laws are made' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Flag', description: 'Under law' },
        { url: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=800', title: 'Scales', description: 'Justice' },
        { url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800', title: 'Gavel', description: 'Court proceedings' },
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Documents', description: 'Legal papers' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=800', title: 'Lincoln', description: 'Emancipation' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200', title: 'Constitution', description: '1787 - Supreme law established' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=1200', title: 'Bill of Rights', description: '1791 - First 10 amendments' },
        { url: 'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=1200', title: 'Amendments', description: '1865 - 13th Amendment ends slavery' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'Civil Rights', description: '1964 - Civil Rights Act passed' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Modern Era', description: 'Present - Laws continue evolving' }
    ];

    const timelineEvents = [
        { year: '1787', title: 'Constitution', description: 'Supreme law of the land.' },
        { year: '1791', title: 'Bill of Rights', description: 'First 10 amendments ratified.' },
        { year: '1865', title: '13th Amendment', description: 'Slavery abolished.' },
        { year: '1920', title: '19th Amendment', description: 'Women\'s suffrage.' },
        { year: '1964', title: 'Civil Rights Act', description: 'Ends segregation.' },
        { year: '2010', title: 'ACA', description: 'Affordable Care Act.' }
    ];

    return (
        <PageContainer>
            <SEO title="U.S. Laws & Legislation" description="Explore landmark laws that shaped America" keywords="laws, Constitution, Bill of Rights, amendments, legislation" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>U.S. Laws & Legislation</Title>
                <Subtitle>From the Constitution to modern legislation, laws define rights and responsibilities of every American.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Constitution" year="1787" description="Supreme law of the land." inventor="Founding Fathers" />
                <TechnologyCard title="Bill of Rights" year="1791" description="First 10 amendments protect rights." inventor="James Madison" />
                <TechnologyCard title="Civil Rights Act" year="1964" description="Ends discrimination, segregation." inventor="LBJ, Congress" />
                <TechnologyCard title="Voting Rights Act" year="1965" description="Protects minority voting rights." inventor="LBJ, Congress" />
                <TechnologyCard title="Social Security" year="1935" description="Retirement and disability benefits." inventor="FDR" />
                <TechnologyCard title="Medicare/Medicaid" year="1965" description="Healthcare for elderly and poor." inventor="LBJ" />
            </Grid>
            <YouTubeEmbed videoId="-VnssEXV8FI" title="Laws" />
            <Timeline events={timelineEvents} title="Laws Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="U.S. Laws" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="U.S. Laws" images={carouselImages} />
        </PageContainer>
    );
};

export default Laws;
