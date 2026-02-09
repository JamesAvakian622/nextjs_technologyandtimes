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

const Lizard = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=800', title: 'Green Iguana', description: 'Large herbivorous lizard' },
        { url: 'https://images.unsplash.com/photo-1559715541-d4fc97b8a5fa?w=800', title: 'Chameleon', description: 'Color-changing lizard' },
        { url: 'https://images.unsplash.com/photo-1548366086-7f1b76106622?w=800', title: 'Gecko', description: 'Small climbing lizard' },
        { url: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800', title: 'Bearded Dragon', description: 'Popular pet lizard' },
        { url: 'https://images.unsplash.com/photo-1585095595205-e68428a9c4f0?w=800', title: 'Monitor Lizard', description: 'Large intelligent reptile' },
        { url: 'https://images.unsplash.com/photo-1557431177-36141475c676?w=800', title: 'Blue Lizard', description: 'Colorful scaled reptile' },
        { url: 'https://images.unsplash.com/photo-1597526617535-62f9b84bdb8f?w=800', title: 'Anole', description: 'Small American lizard' },
        { url: 'https://images.unsplash.com/photo-1504450758481-7338bbe75c8e?w=800', title: 'Desert Lizard', description: 'Adapted to arid climates' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=1200', title: 'Ancient Origins', description: '300 million years ago - First reptiles appear' },
        { url: 'https://images.unsplash.com/photo-1559715541-d4fc97b8a5fa?w=1200', title: 'Lizards Diversify', description: '200 million years ago - True lizards evolve' },
        { url: 'https://images.unsplash.com/photo-1548366086-7f1b76106622?w=1200', title: 'Masters of Adaptation', description: 'Lizards colonize every continent except Antarctica' },
        { url: 'https://images.unsplash.com/photo-1585095595205-e68428a9c4f0?w=1200', title: 'Giant Lizards', description: 'Komodo dragons grow up to 10 feet long' },
        { url: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=1200', title: 'Modern Diversity', description: 'Today - Over 7,000 species worldwide' }
    ];

    const timelineEvents = [
        { year: '300 Million Years Ago', title: 'First Reptiles', description: 'Early reptile-like ancestors appear on Earth.' },
        { year: '200 Million Years Ago', title: 'Lizards Evolve', description: 'True lizards begin to diversify during the Jurassic period.' },
        { year: 'Present', title: 'Diversity', description: 'There are over 7,000 species of lizards ranging from chameleons to komodo dragons.' }
    ];

    return (
        <PageContainer>
            <SEO title="Lizards" description="Cold-blooded reptiles of the world." keywords="lizard, reptiles, chameleon, gecko, iguana" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Lizards</Title>
                <Subtitle>From tiny geckos to massive Komodo dragons, lizards are masters of adaptation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Komodo Dragon" year="Largest Lizard" description="The largest living species of lizard, growing to a maximum length of 3 meters." inventor="Nature" />
                <TechnologyCard title="Chameleons" year="Color Changers" description="Famous for their ability to change color and their specialized eyes and tongues." inventor="Nature" />
                <TechnologyCard title="Geckos" year="Wall Climbers" description="Known for their vocalizations and unique toe pads that allow them to climb smooth surfaces." inventor="Nature" />
            </Grid>

            <YouTubeEmbed videoId="VN4K5vpBgKU" title="Lizards 101 - National Geographic" />
            <Timeline events={timelineEvents} title="Reptilian History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Lizards" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Lizards" images={carouselImages} />
        </PageContainer>
    );
};

export default Lizard;
