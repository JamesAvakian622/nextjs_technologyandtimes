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

const Lions = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800', title: 'Male Lion', description: 'Majestic male lion with full mane' },
    { url: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=800', title: 'Lioness', description: 'Female lion hunter' },
    { url: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800', title: 'Lion Cubs', description: 'Young lions playing' },
    { url: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=800', title: 'Lion Pride', description: 'Social group of lions' },
    { url: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=800', title: 'Roaring Lion', description: 'Lion displaying dominance' },
    { url: 'https://images.unsplash.com/photo-1552410260-0fd9e8a68d0a?w=800', title: 'Lion at Rest', description: 'Lion relaxing in savanna' },
    { url: 'https://images.unsplash.com/photo-1577971132996-d0c4b6c4b7f0?w=800', title: 'Lion Hunting', description: 'Lion stalking prey' },
    { url: 'https://images.unsplash.com/photo-1556123995-e7a3f7d3a1e8?w=800', title: 'African Safari', description: 'Lions in natural habitat' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1200', title: 'Evolution', description: '124,000 BC - Modern lions evolve in Africa' },
    { url: 'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=1200', title: 'Ancient Symbol', description: 'Lions revered as symbols of royalty and power' },
    { url: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=1200', title: 'Pride Social Structure', description: 'Unique among cats, lions live in social groups' },
    { url: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=1200', title: 'Apex Predators', description: 'Lions as top of the food chain in Africa' },
    { url: 'https://images.unsplash.com/photo-1552410260-0fd9e8a68d0a?w=1200', title: 'Conservation Today', description: 'Present - Protecting endangered lion populations' }
  ];

  const timelineEvents = [
    { year: '124,000 BC', title: 'Evolution', description: 'Modern lions evolve in Africa.' },
    { year: 'Antiquity', title: 'Symbol of Power', description: 'Lions serve as symbols of royalty and strength in ancient Egypt, Greece, and Rome.' },
    { year: 'Present', title: 'Conservation Status', description: 'Lion populations have declined, leading to their classification as Vulnerable.' }
  ];

  return (
    <PageContainer>
      <SEO title="Lions" description="The King of Beasts." keywords="lions, big cats, africa, safari, predators" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Lions</Title>
        <Subtitle>Majestic and powerful, lions are large cats that traditionally symbolize courage and royalty.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="African Lion" year="Species" description="The most common subspecies, found in sub-Saharan Africa." inventor="Nature" />
        <TechnologyCard title="Asiatic Lion" year="Species" description="A subspecies that now survives only in India's Gir National Park." inventor="Nature" />
        <TechnologyCard title="Social Structure" year="Behavior" description="Unique among cats, lions live in social groups called prides." inventor="Nature" />
      </Grid>

      <YouTubeEmbed videoId="ePNSeaO8n1E" title="Lions - Kings of the African Savanna" />
      <Timeline events={timelineEvents} title="Lion History" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Lions" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Lions" images={carouselImages} />
    </PageContainer>
  );
};

export default Lions;
