import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`
  max-width: 1800px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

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

const Gorillas = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=800', title: 'Silverback Gorilla', description: 'Adult male with silver back' },
        { url: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=800', title: 'Gorilla Portrait', description: 'Close-up of gorilla face' },
        { url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800', title: 'Baby Gorilla', description: 'Young gorilla infant' },
        { url: 'https://images.unsplash.com/photo-1544985361-b420d7a77043?w=800', title: 'Gorilla Family', description: 'Gorilla group in forest' },
        { url: 'https://images.unsplash.com/photo-1564644783479-3893aca36d8d?w=800', title: 'Mountain Habitat', description: 'Gorilla in misty forest' },
        { url: 'https://images.unsplash.com/photo-1580501170888-80668882ca0c?w=800', title: 'Gorilla Eating', description: 'Gorilla feeding on vegetation' },
        { url: 'https://images.unsplash.com/photo-1598894000329-21a139a4c74c?w=800', title: 'Gorilla Hands', description: 'Close-up of gorilla hands' },
        { url: 'https://images.unsplash.com/photo-1551640618-8b7e1e0b7b0e?w=800', title: 'Gorilla Resting', description: 'Gorilla at rest in forest' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=1200', title: 'Evolutionary Divergence', description: '7 million years ago - Gorillas diverge from human lineage' },
        { url: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=1200', title: 'Scientific Discovery', description: '1847 - Western science describes the gorilla' },
        { url: 'https://images.unsplash.com/photo-1544985361-b420d7a77043?w=1200', title: 'Dian Fossey', description: '1967 - Karisoke Research Center established' },
        { url: 'https://images.unsplash.com/photo-1564644783479-3893aca36d8d?w=1200', title: 'Conservation Efforts', description: 'Protecting mountain gorilla populations' },
        { url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1200', title: 'Hope for the Future', description: 'Present - Population slowly recovering' }
    ];

    const timelineEvents = [
        { year: '7 Million Years Ago', title: 'Divergence', description: 'Gorillas diverge from the human-chimp evolutionary line.' },
        { year: '1847', title: 'Scientific Discovery', description: 'Western science formally describes the gorilla (Troglodytes gorilla).' },
        { year: '1967', title: 'Dian Fossey', description: 'Dian Fossey establishes the Karisoke Research Center to study mountain gorillas.' }
    ];

    return (
        <PageContainer>
            <SEO title="Gorillas" description="The gentle giants of the primate world." keywords="gorilla, primates, apes, mountain gorilla, silverback" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Gorillas</Title>
                <Subtitle>The largest living primates, known for their intelligence and gentle nature.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Mountain Gorilla" year="Subspecies" description="Inhabits the Virunga Mountains in Central Africa. Critically Endangered." inventor="Nature" />
                <TechnologyCard title="Western Lowland Gorilla" year="Subspecies" description="The most numerous subspecies, found in the rainforests of West Central Africa." inventor="Nature" />
                <TechnologyCard title="Silverback" year="Social Role" description="An adult male gorilla, typically more than 12 years old, named for the distinctive patch of silver hair on his back." inventor="Nature" />
            </Grid>

            <YouTubeEmbed videoId="xXRNE_XHlP8" title="Gorillas 101 - National Geographic" />
            <Timeline events={timelineEvents} title="Gorilla History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Gorillas" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Gorillas" images={carouselImages} />
        </PageContainer>
    );
};

export default Gorillas;
