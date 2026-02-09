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

const EvergreenTrees = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800', title: 'Pine Forest', description: 'Majestic pine trees in mountain forest' },
        { url: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800', title: 'Snowy Evergreens', description: 'Evergreen trees covered in winter snow' },
        { url: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=800', title: 'Misty Forest', description: 'Fog rolling through evergreen forest' },
        { url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800', title: 'Tall Conifers', description: 'Looking up at towering conifer trees' },
        { url: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?w=800', title: 'Forest Path', description: 'Trail winding through evergreen woods' },
        { url: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800', title: 'Mountain Pines', description: 'Pine trees on mountain slopes' },
        { url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800', title: 'Dense Forest', description: 'Thick evergreen forest canopy' },
        { url: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800', title: 'Sunlit Trees', description: 'Sunlight streaming through forest' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1200', title: 'Ancient Origins', description: '300 million years ago - Conifers first appear on Earth' },
        { url: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=1200', title: 'Symbols of Eternity', description: 'Evergreens became symbols of eternal life in antiquity' },
        { url: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=1200', title: 'Christmas Tradition', description: '16th century - Christmas tree tradition begins in Germany' },
        { url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200', title: 'Timber Industry', description: 'Conifers become vital for lumber and construction' },
        { url: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1200', title: 'Conservation Era', description: 'Today - Protecting ancient forests and ecosystems' }
    ];

    const timelineEvents = [
        {
            year: '300 Million Years Ago',
            title: 'Conifers Evolve',
            description: 'Conifers, the most common type of evergreen, appear in the fossil record.'
        },
        {
            year: 'Classic Antiquity',
            title: 'Symbolism',
            description: 'Evergreens become symbols of eternal life.'
        },
        {
            year: '16th Century',
            title: 'Christmas Trees',
            description: 'The tradition of decorating evergreen trees for Christmas begins in Germany.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Evergreen Trees"
                description="Trees that keep their leaves year-round."
                keywords="evergreen, trees, conifers, pine, spruce, fir"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Evergreen Trees</Title>
                <Subtitle>
                    Symbols of longevity and resilience, these trees retain their foliage throughout the year.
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
                    title="Pine Trees"
                    year="Genus Pinus"
                    description="Common conifers with needle-like leaves and strong timber."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Spruce"
                    year="Genus Picea"
                    description="Coniferous trees found in northern temperate and boreal regions."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Redwoods"
                    year="Sequoioideae"
                    description="The tallest and most massive trees on Earth."
                    inventor="Nature"
                />
            </Grid>

            <YouTubeEmbed
                videoId="hyze3ZjklX8"
                title="Plants & Trees"
            />

            <Timeline events={timelineEvents} title="Evergreen History" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Evergreen Trees"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Evergreen Trees"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default EvergreenTrees;
