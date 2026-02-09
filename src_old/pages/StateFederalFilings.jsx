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

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const StateFederalFilings = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800', title: 'Startups', description: 'Filing for new business entities' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Contracts', description: 'Legal agreements and intellectual property' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Business Filing', description: 'Submitting documents to government agencies' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Strategy', description: 'Planning for compliance and growth' },
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800', title: 'USPTO', description: 'United States Patent and Trademark Office' },
        { url: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800', title: 'Financial Records', description: 'Maintaining books for tax filings' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200', title: 'Business Structure', description: 'LLC, Corporation, or Sole Proprietorship' },
        { url: 'https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=1200', title: 'Intellectual Property', description: 'Protecting your ideas with patents and trademarks' },
        { url: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=1200', title: 'Tax Compliance', description: 'Meeting federal and state tax obligations' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'Corporate Governance', description: 'Managing company rules and regulations' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200', title: 'Financial Reporting', description: 'Transparency for investors and regulators' }
    ];

    const timelineEvents = [
        { year: '1790', title: 'First US Patent', description: 'Issued to Samuel Hopkins for a process of making potash.' },
        { year: '1790', title: 'First Copyright Law', description: 'Copyright Act of 1790 enacted to protect books, maps, and charts.' },
        { year: '1946', title: 'Lanham Act', description: 'Main federal trademark statute enacted in the United States.' },
        { year: '1953', title: 'Uniform Commercial Code', description: 'Standardized business laws across all 50 states.' },
        { year: '1976', title: 'Copyright Act of 1976', description: 'Major revision to US copyright law, establishing current framework.' },
        { year: '1990s', title: 'LLC Popularity', description: 'Limited Liability Companies became a widely used business structure.' },
        { year: 'Present', title: 'Digital Filings', description: 'Most state and federal filings are now done online.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="State & Federal Filings"
                description="Guide to business filings, intellectual property, and financial compliance."
                keywords="business filing, LLC, corporation, trademark, patent, copyright, tax"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>State & Federal Filings</Title>
                <Subtitle>Navigating the legal landscape of business formation, intellectual property, and financial compliance.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>
                    📸 View Photo Album
                </ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>
                    🎬 View Image Carousel
                </ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard
                    title="Business Formation"
                    year="State Filing"
                    description="Registering LLCs, Corporations, and Partnerships with the Secretary of State."
                    inventor="State Govt"
                />
                <TechnologyCard
                    title="Trademarks"
                    year="USPTO"
                    description="Federal protection for brand names, logos, and slogans."
                    inventor="Federal Govt"
                />
                <TechnologyCard
                    title="Patents"
                    year="USPTO"
                    description="Exclusive rights granted for an invention or process."
                    inventor="Federal Govt"
                />
                <TechnologyCard
                    title="Copyrights"
                    year="Library of Congress"
                    description="Protection for original works of authorship (books, music, software)."
                    inventor="Federal Govt"
                />
                <TechnologyCard
                    title="EIN"
                    year="IRS"
                    description="Employer Identification Number for tax administration."
                    inventor="Federal Govt"
                />
            </Grid>

            <YouTubeEmbed
                videoId="AMXGBH7hoJY"
                title="Intellectual Property 101 for Startup Businesses"
            />

            <Timeline events={timelineEvents} title="Regulatory History" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Business & IP"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Business & IP"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default StateFederalFilings;
