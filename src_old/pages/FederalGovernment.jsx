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

const FederalGovernment = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Federal Government',
        description: 'Explore the three branches of the U.S. federal government',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'GovernmentOrganization', name: 'Executive Branch' },
            { '@type': 'GovernmentOrganization', name: 'Legislative Branch' },
            { '@type': 'GovernmentOrganization', name: 'Judicial Branch' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Capitol', description: 'U.S. Capitol Building' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=800', title: 'White House', description: 'Executive Branch' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=800', title: 'Supreme Court', description: 'Judicial Branch' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800', title: 'Washington Monument', description: 'National landmark' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=800', title: 'Lincoln Memorial', description: 'D.C. monument' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'American Flag', description: 'National symbol' },
        { url: 'https://images.unsplash.com/photo-1604138726463-c5c1c9393b1e?w=800', title: 'Jefferson', description: 'Jefferson Memorial' },
        { url: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800', title: 'Mount Rushmore', description: 'Presidents monument' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'Constitution', description: '1787 - "We the People" establishes government' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=1200', title: 'Executive', description: 'President leads executive branch' },
        { url: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=1200', title: 'Judicial', description: 'Supreme Court interprets laws' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=1200', title: 'Legislative', description: 'Congress makes the laws' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Modern Era', description: 'Federal government in the 21st century' }
    ];

    const timelineEvents = [
        { year: '1787', title: 'Constitution', description: 'Establishes federal government. Article I, Section 8 grants Congress power to protect inventors.' },
        { year: '1790', title: 'First Patent Act', description: 'U.S. Patent system established. First patent issued to Samuel Hopkins for potash process.' },
        { year: '1790', title: 'First Copyright Act', description: 'First U.S. copyright law protects maps, charts, and books for 14 years.' },
        { year: '1791', title: 'Bill of Rights', description: 'First 10 amendments ratified.' },
        { year: '1802', title: 'Patent Office Created', description: 'Separate Patent Office established under State Department.' },
        { year: '1803', title: 'Judicial Review', description: 'Marbury v. Madison establishes power.' },
        { year: '1836', title: 'Patent Act Reform', description: 'Modern patent examination system begins. Patent numbering starts at 1.' },
        { year: '1865', title: '13th Amendment', description: 'Abolishes slavery.' },
        { year: '1870', title: 'Trademark Registration', description: 'Federal trademark registration begins under Patent Office.' },
        { year: '1897', title: 'Copyright Office', description: 'U.S. Copyright Office established in Library of Congress.' },
        { year: '1913', title: 'Federal Reserve', description: 'Central banking established.' },
        { year: '1946', title: 'Lanham Act', description: 'Modern trademark law codified. Creates trademark registration system.' },
        { year: '1974', title: 'Watergate', description: 'Nixon resigns, checks & balances work.' },
        { year: '1975', title: 'USPTO Independent', description: 'Patent and Trademark Office becomes part of Commerce Department.' },
        { year: '1998', title: 'DMCA', description: 'Digital Millennium Copyright Act modernizes copyright for digital age.' }
    ];

    return (
        <PageContainer>
            <SEO title="Federal Government" description="Explore the three branches of U.S. government" keywords="federal government, Constitution, executive, legislative, judicial" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Federal Government</Title>
                <Subtitle>Three branches - Executive, Legislative, and Judicial - form the foundation of American democracy.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Executive Branch" year="1789+" description="President, VP, Cabinet, federal agencies." inventor="Article II" />
                <TechnologyCard title="Legislative Branch" year="1789+" description="Senate and House of Representatives." inventor="Article I" />
                <TechnologyCard title="Judicial Branch" year="1789+" description="Supreme Court and federal courts." inventor="Article III" />
                <TechnologyCard title="Constitution" year="1787" description="Supreme law of the land. Article I, Section 8 grants IP protection power." inventor="Founding Fathers" />
                <TechnologyCard title="Bill of Rights" year="1791" description="First 10 amendments protect rights." inventor="James Madison" />
                <TechnologyCard title="Checks & Balances" year="1787+" description="Each branch limits the others." inventor="Framers" />
                <TechnologyCard title="U.S. Patent Office" year="1802" description="Protects inventions for 20 years. First patent 1790 to Samuel Hopkins. Now USPTO under Commerce Dept." inventor="U.S. Congress" />
                <TechnologyCard title="U.S. Trademark Office" year="1870" description="Registers trademarks protecting brands. Part of USPTO. Lanham Act (1946) is key law." inventor="USPTO" />
                <TechnologyCard title="U.S. Copyright Office" year="1897" description="Protects creative works. Part of Library of Congress. DMCA (1998) modernized digital rights." inventor="Library of Congress" />
            </Grid>
            <YouTubeEmbed videoId="Nz1cStYSoGs" title="Federal Government" />
            <Timeline events={timelineEvents} title="Federal Government Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Federal Government" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Federal Government" images={carouselImages} />
        </PageContainer>
    );
};

export default FederalGovernment;
