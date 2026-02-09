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

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const Matsushita = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800', title: 'Panasonic Television', description: 'Modern Panasonic flat screen TV' },
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', title: 'Camera Equipment', description: 'Lumix digital camera technology' },
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Audio Equipment', description: 'Panasonic audio and sound systems' },
    { url: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800', title: 'Home Appliances', description: 'Kitchen and home electronics' },
    { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Wireless Earphones', description: 'Panasonic wireless audio products' },
    { url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800', title: 'Battery Technology', description: 'Panasonic battery and energy solutions' },
    { url: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800', title: 'Air Conditioning', description: 'Climate control technology' },
    { url: 'https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=800', title: 'Electric Vehicle Tech', description: 'EV battery technology partnership' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1200', title: 'Company Founded', description: '1918 - Konosuke Matsushita starts with 3 employees' },
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'National Brand Era', description: '1927 - Becomes major Japanese appliance manufacturer' },
    { url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200', title: 'Global Expansion', description: '1959 - Panasonic brand created for international markets' },
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200', title: 'Digital Innovation', description: '2000s - Leader in cameras, TVs, and electronics' },
    { url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200', title: 'EV Battery Leader', description: 'Present - Major supplier for Tesla and electric vehicles' }
  ];

  const timelineEvents = [
    { year: '1918', title: 'Company Founded', description: 'Konosuke Matsushita establishes Matsushita Electric Industrial Co. with 3 employees.' },
    { year: '1927', title: 'National Brand', description: 'Launches "National" brand, becomes major appliance manufacturer in Japan.' },
    { year: '1959', title: 'Panasonic Brand', description: 'Creates Panasonic brand for international markets, expanding globally.' },
    { year: '2008', title: 'Panasonic Corporation', description: 'Company officially renamed Panasonic Corporation, unifying all brands.' },
    { year: 'Present', title: 'Global Leader', description: 'Major producer of electronics, batteries, automotive systems. ¥7+ trillion revenue.' }
  ];

  return (
    <PageContainer>
      <SEO title="Matsushita / Panasonic" description="Explore Matsushita (Panasonic) history from 1918 to present" keywords="Matsushita, Panasonic, electronics, appliances, batteries, National brand" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Matsushita / Panasonic</Title>
        <Subtitle>Founded by visionary Konosuke Matsushita, grew from small workshop to global electronics giant.</Subtitle>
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
        <TechnologyCard title="Home Appliances" year="1918-Present" description="Refrigerators, washing machines, air conditioners. Pioneered affordable quality appliances for Japanese homes." inventor="Matsushita Electric" />
        <TechnologyCard title="Panasonic Brand" year="1955-Present" description="Global electronics brand. TVs, cameras, audio equipment, batteries recognized worldwide." inventor="Panasonic Corporation" />
        <TechnologyCard title="Tesla Batteries" year="2014-Present" description="Major supplier of lithium-ion batteries for Tesla vehicles. Leader in EV battery technology." inventor="Panasonic Energy" />
        <TechnologyCard title="Lumix Cameras" year="2001-Present" description="Digital camera innovation. Micro Four Thirds system, full-frame mirrorless excellence." inventor="Panasonic Imaging" />
        <TechnologyCard title="Management Philosophy" year="Cultural Legacy" description="Founder's philosophy of service to society influenced Japanese business culture." inventor="Konosuke Matsushita" />
      </Grid>

      <YouTubeEmbed videoId="qYP-BpZkFuc" title="The History of Panasonic" />
      <Timeline events={timelineEvents} title="Matsushita/Panasonic History" />

      <PhotoAlbum
        isOpen={isAlbumOpen}
        onClose={() => setIsAlbumOpen(false)}
        title="Matsushita / Panasonic"
        photos={albumPhotos}
      />

      <ImageCarousel
        isOpen={isCarouselOpen}
        onClose={() => setIsCarouselOpen(false)}
        title="Matsushita / Panasonic"
        images={carouselImages}
      />
    </PageContainer>
  );
};

export default Matsushita;
