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

const BeginningOfTime = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800', title: 'Nebula', description: 'Cosmic gas clouds where stars are born' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Earth from Space', description: 'Our pale blue dot in the cosmos' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=800', title: 'Dinosaur Fossil', description: 'Ancient creatures preserved in stone' },
        { url: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800', title: 'Galaxy', description: 'Billions of stars in spiral formation' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800', title: 'Milky Way', description: 'Our home galaxy' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', title: 'Planet Earth', description: 'The only known planet with life' },
        { url: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=800', title: 'Stars', description: 'Infinite points of light in space' },
        { url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800', title: 'Universe', description: 'The vast cosmic landscape' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200', title: 'Big Bang', description: '13.8 billion years ago - The universe begins' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200', title: 'Earth Forms', description: '4.5 billion years ago - Our planet takes shape' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'First Life', description: '3.5 billion years ago - Microbial life emerges' },
        { url: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=1200', title: 'Dinosaur Age', description: '230 million years ago - Reptiles dominate Earth' },
        { url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200', title: 'Human Era', description: '300,000 years ago - Homo sapiens emerge' }
    ];

    const timelineEvents = [
        { year: '13.8 Billion Years Ago', title: 'Big Bang', description: 'The universe begins with a massive expansion from an infinitely dense point.' },
        { year: '4.5 Billion Years Ago', title: 'Earth Forms', description: 'Our planet forms from cosmic dust and gas in the solar system.' },
        { year: '3.5 Billion Years Ago', title: 'First Life', description: 'Microbial life emerges in the primordial oceans.' },
        { year: '540 Million Years Ago', title: 'Cambrian Explosion', description: 'Rapid diversification of life forms.' },
        { year: '230 Million Years Ago', title: 'Age of Dinosaurs', description: 'Dinosaurs dominate the Earth.' },
        { year: '65 Million Years Ago', title: 'Mass Extinction', description: 'Asteroid impact leads to the extinction of non-avian dinosaurs.' }
    ];

    return (
        <PageContainer>
            <SEO title="From the Beginning of Time" description="The history of life on Earth." keywords="evolution, history of life, dinosaurs, prehistoric, origins" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>From the Beginning of Time</Title>
                <Subtitle>Tracing the origins and evolution of life on our planet, from single cells to complex ecosystems.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Abiogenesis" year="Theory" description="The natural process by which life has arisen from non-living matter, such as simple organic compounds." inventor="Nature" />
                <TechnologyCard title="Evolution" year="Process" description="Change in the heritable characteristics of biological populations over successive generations." inventor="Nature" />
                <TechnologyCard title="Fossils" year="Evidence" description="The preserved remains or traces of animals, plants, and other organisms from the remote past." inventor="Nature" />
            </Grid>

            <YouTubeEmbed videoId="S7TUe5w6RHo" title="The History of the World in 2 Hours" />
            <Timeline events={timelineEvents} title="Evolutionary Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="From the Beginning of Time" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="From the Beginning of Time" images={carouselImages} />
        </PageContainer>
    );
};

export default BeginningOfTime;
