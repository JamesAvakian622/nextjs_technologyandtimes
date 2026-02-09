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

const Patent = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Invention', description: 'Technological prototyping' },
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800', title: 'Research', description: 'Laboratory work and discovery' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Legal Protection', description: 'Intellectual property documents' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Patent Filing', description: 'USPTO documentation' },
        { url: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=800', title: 'Idea', description: 'Conceptualization and design' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', title: 'Global IP', description: 'International patent treaties' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b7?w=1200', title: 'Innovation', description: 'Turning ideas into reality' },
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200', title: 'Patent Law', description: 'Protecting inventor rights' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200', title: 'Commercialization', description: 'Bringing inventions to market' },
        { url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200', title: 'Blueprints', description: 'Technical drawings and diagrams' },
        { url: 'https://images.unsplash.com/photo-1517430816045-df4b7de8db2b?w=1200', title: 'Future Tech', description: 'Patenting essential future technologies' }
    ];

    const timelineEvents = [
        { year: '1421', title: 'First Patent', description: 'Awarded to Filippo Brunelleschi in Florence for a marble transport barge.' },
        { year: '1474', title: 'Venetian Patent Statute', description: 'First statutory patent system established in Venice.' },
        { year: '1624', title: 'Statute of Monopolies', description: 'English law limiting royal monopolies and defining patent terms.' },
        { year: '1790', title: 'US Patent Act', description: 'First US patent law signed by George Washington.' },
        { year: '1883', title: 'Paris Convention', description: 'International agreement protecting industrial property rights.' },
        { year: '1970', title: 'PCT', description: 'Patent Cooperation Treaty simplifies international patent filing.' },
        { year: '1980', title: 'Bayh-Dole Act', description: 'Allowed US universities to patent inventions from federally funded research.' },
        { year: 'Present', title: 'Global System', description: 'Harmonized international patent laws and digital filing.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="History of Patents"
                description="Explore the origins and evolution of patents, from the Italian Renaissance to modern intellectual property rights."
                keywords="patent history, invention, intellectual property, USPTO, patent law"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>History of Patents</Title>
                <Subtitle>Protecting Innovation: From Venetian Statutes to Global Intellectual Property Rights.</Subtitle>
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
                    title="Venetian Statute"
                    year="1474"
                    description="The world's first true patent system, offering 10 years of protection to inventors of new arts and machines."
                    inventor="Republic of Venice"
                />
                <TechnologyCard
                    title="US Patent No. 1"
                    year="1790"
                    description="Issued to Samuel Hopkins for a process of making potash, signed by George Washington."
                    inventor="Samuel Hopkins"
                />
                <TechnologyCard
                    title="Utility Patent"
                    year="Type"
                    description="Protects the functional aspects of an invention. The most common type of patent."
                    inventor="USPTO"
                />
                <TechnologyCard
                    title="Design Patent"
                    year="Type"
                    description="Protects the unique visual ornamental characteristics of a manufactured object."
                    inventor="USPTO"
                />
                <TechnologyCard
                    title="Plant Patent"
                    year="Type"
                    description="Protects distinct and new varieties of plants that have been asexually reproduced."
                    inventor="USPTO"
                />
            </Grid>

            <YouTubeEmbed
                videoId="DjiFWY6wB-8"
                title="What is a Patent?"
            />

            <Timeline events={timelineEvents} title="Evolution of Patent Law" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Patent History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Patent History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Patent;
