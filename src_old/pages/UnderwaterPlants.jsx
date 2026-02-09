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

const UnderwaterPlants = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', title: 'Kelp Forest', description: 'Giant kelp underwater forest' },
    { url: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800', title: 'Coral Reef', description: 'Colorful coral ecosystem' },
    { url: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800', title: 'Seagrass Meadow', description: 'Underwater seagrass bed' },
    { url: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800', title: 'Tropical Fish', description: 'Fish among underwater plants' },
    { url: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800', title: 'Sea Anemone', description: 'Marine invertebrate and clownfish' },
    { url: 'https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?w=800', title: 'Ocean Floor', description: 'Underwater marine landscape' },
    { url: 'https://media.istockphoto.com/id/539675480/photo/tropical-fish-and-turtle.jpg?b=1&s=612x612&w=0&k=20&c=3W1xjv_akNy5wHtENII2rqHQry_8Epeiqh79sasm7fg=', title: 'Aquatic Life', description: 'Diverse marine ecosystem' },
    { url: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=800', title: 'Blue Ocean', description: 'Deep ocean environment' }
  ];

  const carouselImages = [
    { url: 'https://images.pexels.com/photos/5618812/pexels-photo-5618812.jpeg', title: 'Ancient Algae', description: '1 billion years ago - Simple aquatic life begins' },
    { url: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=1200', title: 'First Plants', description: '450 million years ago - Aquatic plants adapt to land' },
    { url: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1200', title: 'Coral Ecosystems', description: 'Coral reefs support 25% of marine life' },
    { url: 'https://media.istockphoto.com/id/517423119/photo/monterey-ca-monterey-bay.jpg?b=1&s=612x612&w=0&k=20&c=_RIgbxypUf-9kudGW0egVcs-ZAmSp8ZIWPk7pbgKg98=', title: 'Kelp Forests', description: 'Giant kelp grows up to 2 feet per day' },
    { url: 'https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?w=1200', title: 'Conservation Today', description: 'Present - Protecting vital marine ecosystems' }
  ];

  const timelineEvents = [
    { year: '1 Billion Years Ago', title: 'Algae', description: 'Simple aquatic ancestors of land plants begin to thrive.' },
    { year: '450 Million Years Ago', title: 'Land Plants Evolve', description: 'Some aquatic plants adapt to life on land, eventually leading to all terrestrial vegetation.' },
    { year: 'Present', title: 'Ecosystem Importance', description: 'Underwater forests (kelp) and meadows (seagrass) provide critical habitats.' }
  ];

  return (
    <PageContainer>
      <SEO title="Underwater Plants" description="Life beneath the waves." keywords="aquatic plants, algae, seaweed, coral, kelp" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Underwater Plants</Title>
        <Subtitle>From microscopic algae to giant kelp forests, aquatic flora is the foundation of marine life.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="Kelp Forests" year="Ecosystem" description="Underwater areas with a high density of kelp, supporting diverse marine communities." inventor="Nature" />
        <TechnologyCard title="Seagrass" year="Angiosperms" description="One of the most important underwater plants in oceans. Provides habitat and food for marine life." inventor="Nature" />
        <TechnologyCard title="Coral Reefs" year="Symbiosis" description="While coral are animals, they rely on symbiotic algae (zooxanthellae) for varied colors and energy." inventor="Nature" />
        <TechnologyCard title="Water Hyacinth" year="Pontederia crassipes" description="A floating aquatic plant with lavender-blue flowers and glossy leaves. Known for spreading quickly on freshwater surfaces." inventor="South America" />
        <TechnologyCard title="Cabomba" year="Cabombaceae" description="A popular aquarium plant with feathery leaves that create beautiful underwater displays." inventor="Americas" />
        <TechnologyCard title="Anubias" year="Araceae" description="Hardy, slow-growing plant often used in aquariums. Thrives in low light conditions." inventor="Africa" />
        <TechnologyCard title="Hornwort" year="Ceratophyllum" description="A submerged plant that helps oxygenate water. Popular in freshwater aquariums." inventor="Worldwide" />
        <TechnologyCard title="Amazon Sword" year="Echinodorus" description="Large, leafy plant common in freshwater tanks. Named for its sword-shaped leaves." inventor="Amazon Basin" />
        <TechnologyCard title="Tape Grass (Vallisneria)" year="Hydrocharitaceae" description="Long ribbon-like leaves that grow fully underwater. Creates flowing underwater meadows." inventor="Worldwide" />
        <TechnologyCard title="Duckweed" year="Lemnoideae" description="Tiny floating plant that forms green mats on water surfaces. One of smallest flowering plants." inventor="Worldwide" />
        <TechnologyCard title="Water Lily" year="Nymphaeaceae" description="Rooted in mud with leaves and flowers that float on the surface. Symbol of beauty and tranquility." inventor="Worldwide" />
        <TechnologyCard title="Lotus" year="Nelumbo" description="Sacred aquatic plant with iconic flowers that rise above the water. Symbol of purity in many cultures." inventor="Asia & Australia" />
        <TechnologyCard title="Algae" year="Diverse Group" description="Includes seaweed, kelp, and microscopic phytoplankton. Produces 50% of Earth's oxygen." inventor="Oceans & Freshwater" />
      </Grid>

      <YouTubeEmbed videoId="G7LPE2PC6Y0" title="Underwater Plants" />
      <Timeline events={timelineEvents} title="Aquatic Plant History" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Underwater Plants" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Underwater Plants" images={carouselImages} />
    </PageContainer>
  );
};

export default UnderwaterPlants;
