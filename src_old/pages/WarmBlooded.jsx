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

const WarmBlooded = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800', title: 'Lion', description: 'King of the jungle - African lion' },
        { url: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800', title: 'Elephant', description: 'Largest land mammal on Earth' },
        { url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=800', title: 'Hamster', description: 'Small furry rodent pet' },
        { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=800', title: 'Wolf', description: 'Social pack hunters' },
        { url: 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=800', title: 'Polar Bear', description: 'Arctic marine mammal' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800', title: 'Eagle', description: 'Majestic bird of prey' },
        { url: 'https://images.unsplash.com/photo-1518882605630-8eb037f4d71c?w=800', title: 'Dolphin', description: 'Intelligent marine mammal' },
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=800', title: 'Gorilla', description: 'Great ape and closest relative to humans' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=1200', title: 'Mammals Evolve', description: '200 million years ago - First mammals appear' },
        { url: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200', title: 'Age of Mammals', description: '66 million years ago - Mammals diversify after dinosaurs' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200', title: 'Birds Take Flight', description: '150 million years ago - Birds evolve from dinosaurs' },
        { url: 'https://images.unsplash.com/photo-1518882605630-8eb037f4d71c?w=1200', title: 'Marine Mammals', description: '50 million years ago - Whales and dolphins evolve' },
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=1200', title: 'Primate Evolution', description: '7 million years ago - Great apes diverge' }
    ];

    const timelineEvents = [
        {
            year: '200 Million Years Ago',
            title: 'First Mammals',
            description: 'Small, nocturnal mammals evolve during the age of dinosaurs.'
        },
        {
            year: '150 Million Years Ago',
            title: 'Birds Evolve',
            description: 'Birds evolve from theropod dinosaurs, becoming warm-blooded flyers.'
        },
        {
            year: '66 Million Years Ago',
            title: 'Mammal Diversification',
            description: 'After dinosaur extinction, mammals rapidly diversify and grow larger.'
        },
        {
            year: '50 Million Years Ago',
            title: 'Whales Evolve',
            description: 'Land mammals return to the sea, evolving into whales and dolphins.'
        },
        {
            year: '7 Million Years Ago',
            title: 'Great Apes',
            description: 'Ancestors of humans, chimps, and gorillas diverge in Africa.'
        },
        {
            year: 'Present',
            title: 'Warm-Blooded Today',
            description: 'Over 5,400 mammal species and 10,000 bird species thrive worldwide.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Warm Blooded Animals"
                description="Explore warm-blooded animals including mammals and birds that regulate body temperature"
                keywords="warm blooded, mammals, birds, endothermic, animals, wildlife"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Warm Blooded Animals</Title>
                <Subtitle>
                    Mammals and birds that maintain constant body temperature regardless of environment,
                    enabling them to thrive in diverse climates around the world.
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
                    title="Mammals"
                    year="Class Mammalia"
                    description="Warm-blooded vertebrates with hair/fur, live birth (mostly), and milk production for young."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Birds"
                    year="Class Aves"
                    description="Warm-blooded, feathered animals with beaks, wings, and ability to lay eggs."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Big Cats"
                    year="Family Felidae"
                    description="Lions, tigers, leopards, and jaguars - apex predators of their ecosystems."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Marine Mammals"
                    year="Various Families"
                    description="Whales, dolphins, seals, and sea lions - mammals adapted to ocean life."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Primates"
                    year="Order Primates"
                    description="Monkeys, apes, and humans - highly intelligent social mammals."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Birds of Prey"
                    year="Order Accipitriformes"
                    description="Eagles, hawks, and owls - powerful hunters with keen eyesight."
                    inventor="Nature"
                />
            </Grid>

            <YouTubeEmbed
                videoId="sWc2_WMnGFI"
                title="Warm Blooded Animals - Nature Documentary"
            />

            <Timeline events={timelineEvents} title="Warm-Blooded Evolution" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Warm Blooded Animals"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Warm Blooded Animals"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default WarmBlooded;
