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
  @media (max-width: 768px) { padding: 1rem; }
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
  @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }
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
  &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }
`;

const Trains = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800', title: 'Steam Train', description: 'Classic steam locomotive' },
    { url: 'https://images.pexels.com/photos/1658967/pexels-photo-1658967.jpeg', title: 'Modern Train', description: 'High-speed passenger train' },
    { url: 'https://images.pexels.com/photos/21410/pexels-photo.jpg', title: 'Train Station', description: 'Historic railway station' },
    { url: 'https://images.pexels.com/photos/2169286/pexels-photo-2169286.jpeg', title: 'Bullet Train', description: 'Japanese Shinkansen' },
    { url: 'https://images.pexels.com/photos/830822/pexels-photo-830822.jpeg', title: 'Mountain Railway', description: 'Scenic train route' },
    { url: 'https://images.pexels.com/photos/163856/sunset-train-road-163856.jpeg', title: 'Railway Tracks', description: 'Railroad infrastructure' },
    { url: 'https://images.pexels.com/photos/35282142/pexels-photo-35282142.jpeg', title: 'Subway Train', description: 'Urban metro system' },
    { url: 'https://images.pexels.com/photos/1793503/pexels-photo-1793503.jpeg', title: 'Freight Train', description: 'Cargo transportation' },
    { url: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?w=800 ', title: 'TGV France', description: 'French high-speed rail' },
    { url: 'https://images.pexels.com/photos/2422254/pexels-photo-2422254.jpeg', title: 'London Tube', description: 'Underground metro' },
    { url: 'https://images.pexels.com/photos/2771636/pexels-photo-2771636.jpeg', title: 'Scenic Train', description: 'Historic locomotive' },
    { url: 'https://images.pexels.com/photos/33787804/pexels-photo-33787804.jpeg', title: 'Train Tracks', description: 'Passenger train' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200', title: 'Tanker Train', description: 'Modern Train' },
    { url: 'https://images.pexels.com/photos/33666810/pexels-photo-33666810.jpeg', title: 'Public Railways', description: '1825 - Stockton & Darlington Railway opens' },
    { url: 'https://images.pexels.com/photos/35296948/pexels-photo-35296948.jpeg', title: 'Transcontinental', description: '1869 - First railroad across America completed' },
    { url: 'https://images.pexels.com/photos/30892011/pexels-photo-30892011.jpeg', title: 'Diesel Era', description: '1920s - Diesel engines replace steam' },
    { url: 'https://images.pexels.com/photos/28614/pexels-photo.jpg', title: 'Shinkansen', description: '1964 - Japan launches first bullet train' },
    { url: 'https://images.pexels.com/photos/2464436/pexels-photo-2464436.jpeg', title: 'TGV Revolution', description: '1981 - France TGV at 200+ mph' },
    { url: 'https://images.pexels.com/photos/5194487/pexels-photo-5194487.jpeg', title: 'High-Speed Networks', description: '2000s - Europe and Asia expand HSR' },
    { url: 'https://media.istockphoto.com/id/1055157086/photo/shanghai-maglev-train.jpg?b=1&s=612x612&w=0&k=20&c=_TSLpgIxgeCobOIfmrjXlKJexXUJlyLxkGB5InGfTFA=', title: 'Maglev Future', description: 'Present - Magnetic levitation at 300+ mph' }
  ];

  const timelineEvents = [
    { year: '1804', title: 'Steam Locomotive', description: 'Richard Trevithick builds first railway steam locomotive.' },
    { year: '1825', title: 'Public Railway', description: 'Stockton & Darlington Railway opens.' },
    { year: '1869', title: 'Transcontinental', description: 'First railroad across United States.' },
    { year: '1964', title: 'Shinkansen', description: 'Japan launches first high-speed rail.' },
    { year: '1981', title: 'TGV', description: 'France TGV sets European standards.' },
    { year: '2004', title: 'Maglev', description: 'Shanghai Maglev reaches 267 mph.' }
  ];

  return (
    <PageContainer>
      <SEO title="Trains & Railways" description="Explore train evolution from steam locomotives to maglev" keywords="train history, railways, bullet trains, maglev" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>The Evolution of Trains & Railways</Title>
        <Subtitle>From steam-powered locomotives to magnetic levitation, trains have connected cities and transformed transportation.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="Steam Locomotive" year="1804" description="First railway steam locomotive." inventor="Richard Trevithick" />
        <TechnologyCard title="Transcontinental" year="1869" description="Connected east and west coasts of America." inventor="Union Pacific" />
        <TechnologyCard title="Diesel-Electric" year="1920s" description="More efficient than steam engines." inventor="Various" />
        <TechnologyCard title="Shinkansen" year="1964" description="World's first high-speed rail." inventor="Japan National Railways" />
        <TechnologyCard title="TGV" year="1981" description="French high-speed trains at 200+ mph." inventor="SNCF" />
        <TechnologyCard title="Maglev" year="2004" description="Magnetic levitation at 300+ mph." inventor="Various countries" />
      </Grid>

      <YouTubeEmbed videoId="Yzos_QpvHTc" title="Trains" />
      <Timeline events={timelineEvents} title="Railway Evolution Timeline" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Trains & Railways" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Trains & Railways" images={carouselImages} />
    </PageContainer>
  );
};

export default Trains;
