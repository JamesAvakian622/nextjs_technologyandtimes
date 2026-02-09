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

const Trademark = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?w=800', title: 'TM Symbol', description: 'Used for unregistered trademarks' },
        { url: 'https://images.unsplash.com/photo-1559136555-9303dff5a98b?w=800', title: 'Registered Symbol', description: 'The ® symbol indicates federal registration' },
        { url: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800', title: 'Branding', description: 'Logos and commercial identity' },
        { url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800', title: 'Brand Protection', description: 'Legal defense of brand assets' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'USPTO Office', description: 'United States Patent and Trademark Office' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Legal Documents', description: 'Trademark application forms' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?w=1200', title: 'Brand Identity', description: 'Trademarks protect the consumer by ensuring the source of goods' },
        { url: 'https://images.unsplash.com/photo-1559136555-9303dff5a98b?w=1200', title: 'Federal Registration', description: 'Provides nationwide rights and public notice' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200', title: 'Commerce', description: 'Trademarks must be used in commerce to maintain rights' },
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200', title: 'Enforcement', description: 'Trademark owners are responsible for policing their own marks' },
        { url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200', title: 'Global Brands', description: 'Trademarks are territorial and must be protected in each country' }
    ];

    const timelineEvents = [
        { year: 'Ancient Times', title: 'Early Marks', description: 'Blacksmiths and potters used symbols to identify the maker of goods.' },
        { year: '1266', title: 'Bakers Marking Law', description: 'English law requiring bakers to mark bread loaves.' },
        { year: '1870', title: 'First US Trademark Act', description: 'Passed by Congress but later struck down as unconstitutional.' },
        { year: '1881', title: 'Trademark Act of 1881', description: 'New law focused on marks used in interstate commerce.' },
        { year: '1905', title: 'Trademark Act of 1905', description: 'Expanded protections for US trademark owners.' },
        { year: '1946', title: 'The Lanham Act', description: 'The primary federal trademark statute in law today, signed by Truman.' },
        { year: '1988', title: 'TLRA', description: 'Trademark Law Revision Act allowed for "intent-to-use" applications.' },
        { year: 'Present', title: 'Digital Era', description: 'Online filing via TEAS and global protection via Madrid Protocol.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="History of Trademarks & Filing"
                description="Learn about the history of trademarks in America, what they protect, and how to file with the USPTO."
                keywords="trademark history, trademark filing, Lanham Act, USPTO, brand protection"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>History of Trademarks & Commercial Identity</Title>
                <Subtitle>Protecting the symbols of trade: From ancient potter's marks to the modern Lanham Act.</Subtitle>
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
                    title="What is a Trademark?"
                    year="Definition"
                    description="A word, phrase, symbol, or design that identifies and distinguishes the source of goods of one party from those of others."
                    inventor="USPTO"
                />
                <TechnologyCard
                    title="The Lanham Act"
                    year="1946"
                    description="The foundational federal statute that governs trademark law in the United States."
                    inventor="US Congress"
                />
                <TechnologyCard
                    title="Filing Process"
                    year="USPTO"
                    description="Search for similar marks, file application via TEAS, examination by attorney, publication for opposition, and registration."
                    inventor="TEAS System"
                />
                <TechnologyCard
                    title="Intent-To-Use"
                    year="Filing Basis"
                    description="Allows you to file an application before you have used the mark in commerce, reserving your rights."
                    inventor="TLRA 1988"
                />
                <TechnologyCard
                    title="Symbols"
                    year="Usage"
                    description="™ for unregistered trademarks, ℠ for service marks, and ® for federally registered trademarks."
                    inventor="Common Law"
                />
            </Grid>

            <YouTubeEmbed
                videoId="qZaQxNmcm8E"
                title="A History of Trademarks"
            />

            <Timeline events={timelineEvents} title="Trademark History" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Trademark Symbols"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Brand Protection"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Trademark;
