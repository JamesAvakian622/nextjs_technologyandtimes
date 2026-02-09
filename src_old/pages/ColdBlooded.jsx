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

const ColdBlooded = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800', title: 'Sea Turtle', description: 'Ancient marine reptile' },
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=800', title: 'Iguana', description: 'Large herbivorous lizard' },
        { url: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=800', title: 'Snake', description: 'Legless reptile predator' },
        { url: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800', title: 'Frog', description: 'Amphibian with jumping ability' },
        { url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800', title: 'Crocodile', description: 'Ancient apex predator' },
        { url: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800', title: 'Tropical Fish', description: 'Colorful reef fish' },
        { url: 'https://images.unsplash.com/photo-1559715541-d4fc97b8a5fa?w=800', title: 'Chameleon', description: 'Color-changing lizard' },
        { url: 'https://images.unsplash.com/photo-1562569633-622303bafef5?w=800', title: 'Shark', description: 'Ocean apex predator' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=1200', title: 'First Vertebrates', description: '500 million years ago - Fish evolve in ancient oceans' },
        { url: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=1200', title: 'Land Invasion', description: '375 million years ago - Amphibians emerge from water' },
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=1200', title: 'Reptile Age', description: '320 million years ago - Reptiles conquer dry land' },
        { url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=1200', title: 'Age of Dinosaurs', description: '230 million years ago - Reptiles dominate Earth' },
        { url: 'https://images.unsplash.com/photo-1562569633-622303bafef5?w=1200', title: 'Modern Survivors', description: 'Today - Cold-blooded animals thrive worldwide' }
    ];

    const timelineEvents = [
        {
            year: '500 Million Years Ago',
            title: 'First Fish',
            description: 'Jawless fish evolve as the first vertebrates in Earth\'s oceans.'
        },
        {
            year: '375 Million Years Ago',
            title: 'Amphibians Emerge',
            description: 'Fish-like creatures develop legs and lungs to explore land.'
        },
        {
            year: '320 Million Years Ago',
            title: 'Reptiles Evolve',
            description: 'First true reptiles with waterproof eggs conquer dry environments.'
        },
        {
            year: '230 Million Years Ago',
            title: 'Dinosaur Era',
            description: 'Reptiles dominate Earth for over 150 million years.'
        },
        {
            year: '250 Million Years Ago',
            title: 'Crocodilians',
            description: 'Ancestors of modern crocodiles and alligators appear.'
        },
        {
            year: 'Present',
            title: 'Cold-Blooded Today',
            description: 'Over 30,000 fish, 10,000 reptile, and 8,000 amphibian species exist.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Cold Blooded Animals"
                description="Explore cold-blooded animals including reptiles, amphibians, and fish that regulate temperature through environment"
                keywords="cold blooded, reptiles, amphibians, fish, ectothermic, animals"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Cold Blooded Animals</Title>
                <Subtitle>
                    Reptiles, amphibians, and fish that rely on their environment to regulate body temperature,
                    including some of the most ancient and successful species on Earth.
                </Subtitle>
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
                    title="Reptiles"
                    year="Class Reptilia"
                    description="Scaly, cold-blooded vertebrates including snakes, lizards, turtles, and crocodilians."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Amphibians"
                    year="Class Amphibia"
                    description="Frogs, toads, salamanders that live both in water and on land."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Fish"
                    year="Various Classes"
                    description="Aquatic vertebrates with gills, fins, and scales - most diverse vertebrate group."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Snakes"
                    year="Suborder Serpentes"
                    description="Legless reptiles found on every continent except Antarctica."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Crocodilians"
                    year="Order Crocodilia"
                    description="Ancient apex predators - crocodiles, alligators, and gharials."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Sea Turtles"
                    year="Family Cheloniidae"
                    description="Marine reptiles that have existed for over 100 million years."
                    inventor="Nature"
                />
            </Grid>

            <YouTubeEmbed
                videoId="h-J_EuUvPgg"
                title="Warm Blooded vs Cold Blooded Animals"
            />

            <Timeline events={timelineEvents} title="Cold-Blooded Evolution" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Cold Blooded Animals"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Cold Blooded Animals"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default ColdBlooded;
