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

const RosesAndFlowers = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=800', title: 'Red Roses', description: 'Classic red roses in bloom' },
    { url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800', title: 'Sunflowers', description: 'Bright yellow sunflowers' },
    { url: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800', title: 'Tulips', description: 'Colorful tulip garden' },
    { url: 'https://images.pexels.com/photos/992734/pexels-photo-992734.jpeg', title: 'Cherry Blossoms', description: 'Delicate pink cherry blossoms' },
    { url: 'https://images.pexels.com/photos/207518/pexels-photo-207518.jpeg', title: 'Lavender Field', description: 'Purple lavender in bloom' },
    { url: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800', title: 'Orchids', description: 'Exotic orchid flowers' },
    { url: 'https://images.unsplash.com/photo-1444021465936-c6ca81d39b84?w=800', title: 'Daisies', description: 'Simple white daisies' },
    { url: 'https://images.unsplash.com/photo-1469259943454-aa100abba749?w=800', title: 'Flower Garden', description: 'Mixed flower garden' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=1200', title: 'First Flowers', description: '130 million years ago - Flowering plants appear' },
    { url: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1200', title: 'Rose Cultivation', description: '500 BC - Roses cultivated in China and Mediterranean' },
    { url: 'https://images.pexels.com/photos/35260275/pexels-photo-35260275.jpeg', title: 'Tulip Mania', description: '17th century - Tulip craze sweeps Netherlands' },
    { url: 'https://media.istockphoto.com/id/157481806/photo/garden-flowers-xxxl.jpg?b=1&s=612x612&w=0&k=20&c=959gn1zJAdp_pjFM0-g3AswQhGK8-t45nvZypP_4HDM=', title: 'Modern Gardens', description: '19th century - Public botanical gardens flourish' },
    { url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200', title: 'Floriculture Today', description: 'Present - $55 billion global flower industry' }
  ];

  const timelineEvents = [
    { year: '130 Million Years Ago', title: 'First Flowers', description: 'Angiosperms (flowering plants) appear and begin to diversify rapidly.' },
    { year: '500 BC', title: 'Cultivation', description: 'Roses are cultivated in China and the Mediterranean.' },
    { year: '17th Century', title: 'Tulip Mania', description: 'Demand for tulip bulbs reaches a frenzy in the Netherlands.' }
  ];

  return (
    <PageContainer>
      <SEO title="Roses & Flowers" description="The beauty of the botanical world." keywords="roses, flowers, botany, gardening, pollination" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Roses n Flowers</Title>
        <Subtitle>From delicate blooms to complex ecosystems, flowers add color and life to our world.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="Roses" year="Genus Rosa" description="A woody perennial flowering plant known for its beauty and fragrance." inventor="Nature" />
        <TechnologyCard title="Pollination" year="Process" description="The transfer of pollen to a stigma, ovule, flower, or plant to allow fertilization." inventor="Nature" />
        <TechnologyCard title="Floriculture" year="Industry" description="The cultivation of flowering and ornamental plants for gardens and for floristry." inventor="Humans" />
      </Grid>

      <YouTubeEmbed videoId="9DDeSUxcTIY" title="Flowers" />
      <Timeline events={timelineEvents} title="Floral History" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Roses & Flowers" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Roses & Flowers" images={carouselImages} />
    </PageContainer>
  );
};

export default RosesAndFlowers;
