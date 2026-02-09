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

const Motorcycles = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800', title: 'Harley-Davidson', description: 'American EV cruiser' },
        { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800', title: 'Ducati Sport Bike', description: 'Classic Italian superbike' },
        { url: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800', title: 'Japanese Bike', description: 'Classic motorcycle' },
        { url: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800', title: 'Cafe Racer', description: 'Custom style' },
        { url: 'https://media.istockphoto.com/id/1690873315/photo/motorcyclist-parks-on-cobblestone-road.jpg?b=1&s=612x612&w=0&k=20&c=NAGuYJBhLoiOUfd9iPyYXj71dhOWm2AmZW5YSNxEkD8=', title: 'Triumph Bike', description: 'Dual-sport touring' },
        { url: 'https://images.pexels.com/photos/28212882/pexels-photo-28212882.jpeg', title: 'Chopper', description: 'Custom extended forks' },

        { url: 'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=800', title: 'Touring', description: 'MotoGP-style machine' },
        { url: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800', title: 'Crusing Bike', description: 'Touring bike' },
        { url: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=800', title: 'Ducati', description: 'Italian performance' },
        { url: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800', title: 'BMW', description: 'German engineering' },
        { url: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800', title: 'TT Racer ', description: 'Track racer' },

        { url: 'https://media.istockphoto.com/id/525738968/photo/dirt-bike-on-track.jpg?b=1&s=612x612&w=0&k=20&c=lnUCt_P2z3isagN7cJuelEUDzQMA2MPWcGqSanx1XK0=', title: 'Motorcross Bike', description: 'Dirt Racer' },
        { url: 'https://images.pexels.com/photos/160874/pexels-photo-160874.jpeg', title: 'Motorcross Bike', description: 'Dirt Racer' },

    ];

    const carouselImages = [
        { url: 'https://media.istockphoto.com/id/808897250/photo/vintage-motorcycle.jpg?b=1&s=612x612&w=0&k=20&c=wGSKkK9xYrR8xB1kibhRvNTrFS-hlPEpZompnMY07u8=', title: 'Birth of Motorcycling', description: '1885 - First gasoline-powered motorcycle' },
        { url: 'https://media.istockphoto.com/id/494961351/photo/color-black-motorcycle.jpg?b=1&s=612x612&w=0&k=20&c=UiAS0Xd-W_Q8bKm7cuxvDwF5qIBl0iZyPDzfXB7n7mg=', title: 'American Icons', description: '1903 - Harley-Davidson founded' },
        { url: 'https://media.istockphoto.com/id/1411577066/photo/3d-rendered-image-of-a-vintage-metallic-black-custom-motorcycle-on-white-background.jpg?b=1&s=612x612&w=0&k=20&c=I5TG_uMPckebw-FRKQ_66UPDbXaHe8vfZcqHLcqSFUI=', title: 'Chopper Culture', description: '1960s - Custom bikes become art' },
        { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200', title: 'Japanese Revolution', description: '1960s - Honda transforms industry' },
        { url: 'https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=1200', title: 'Superbike Era', description: '1970s-80s - Performance push' },
        { url: 'https://images.pexels.com/photos/27453032/pexels-photo-27453032.jpeg', title: 'Adventure Touring', description: '1990s - Global exploration bikes' },
        { url: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1200', title: 'Cafe Racer Revival', description: '2000s - Retro styles return' },
        { url: 'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=1200', title: 'Toruing Bike', description: 'Road bike' }
    ];

    const timelineEvents = [
        {
            year: '1885',
            title: 'First Motorcycle',
            description: 'Gottlieb Daimler created the first gasoline-powered motorcycle.'
        },
        {
            year: '1903',
            title: 'Harley-Davidson Founded',
            description: 'The iconic American motorcycle brand begins production.'
        },
        {
            year: '1960s',
            title: 'Japanese Revolution',
            description: 'Honda, Yamaha, Suzuki, and Kawasaki transform the motorcycle industry.'
        },
        {
            year: '1970s-1980s',
            title: 'Superbike Era',
            description: 'High-performance sport bikes push speed and handling boundaries.'
        },
        {
            year: '2010s-Present',
            title: 'Electric Motorcycles',
            description: 'Zero, Harley LiveWire, and others bring electric power to two wheels.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Motorcycles"
                description="Explore motorcycle evolution from early motorized bicycles to modern electric bikes"
                keywords="motorcycle history, Harley-Davidson, sport bikes, electric motorcycles, superbikes"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Evolution of Motorcycles</Title>
                <Subtitle>
                    From early motorized bicycles to modern electric superbikes,
                    motorcycles have offered freedom and performance for over a century.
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
                    title="Early Motorcycles"
                    year="1885-1900s"
                    description="First motorized bicycles with small engines attached to bicycle frames."
                    inventor="Gottlieb Daimler and others"
                />

                <TechnologyCard
                    title="Harley-Davidson"
                    year="1903-Present"
                    description="Iconic American cruiser motorcycles known for their distinctive sound and style."
                    inventor="William Harley and Arthur Davidson"
                />

                <TechnologyCard
                    title="Japanese Sport Bikes"
                    year="1960s-Present"
                    description="High-performance motorcycles from Honda, Yamaha, Suzuki, and Kawasaki."
                    inventor="Japanese manufacturers"
                />

                <TechnologyCard
                    title="Superbikes"
                    year="1970s-Present"
                    description="Racing-derived motorcycles with extreme performance and advanced technology."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="Electric Motorcycles"
                    year="2010s-Present"
                    description="Zero-emission electric bikes offering instant torque and quiet operation."
                    inventor="Zero, Harley-Davidson, Energica"
                />

                <TechnologyCard
                    title="Honda Motorcycles"
                    year="1948-Present"
                    description="World's largest motorcycle manufacturer. Iconic models: CB series, Gold Wing, CBR sport bikes, Africa Twin adventure."
                    inventor="Soichiro Honda"
                />

                <TechnologyCard
                    title="Yamaha Motorcycles"
                    year="1955-Present"
                    description="Japanese powerhouse known for racing success. Models: YZF-R1, MT series, Tenere adventure bikes."
                    inventor="Yamaha Motor Company"
                />

                <TechnologyCard
                    title="Suzuki Motorcycles"
                    year="1952-Present"
                    description="Japanese manufacturer known for sport bikes. Famous models: GSX-R series, Hayabusa, V-Strom adventure."
                    inventor="Michio Suzuki"
                />

                <TechnologyCard
                    title="Kawasaki Motorcycles"
                    year="1961-Present"
                    description="Japanese manufacturer known for performance. Icons: Ninja series, Z900, Vulcan cruisers."
                    inventor="Kawasaki Heavy Industries"
                />
            </Grid>

            <YouTubeEmbed
                videoId="Qa8qwVIuKTo"
                title="Motorcycles"
            />

            <Timeline events={timelineEvents} title="Motorcycle Evolution Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Motorcycles"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Motorcycles"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Motorcycles;
