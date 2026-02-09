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

const AppleComputer = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', title: 'MacBook Pro', description: 'Apple laptop computer' },
    { url: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800', title: 'iPhone', description: 'Revolutionary smartphone' },
    { url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800', title: 'iPad', description: 'Tablet computing device' },
    { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800', title: 'Apple Watch', description: 'Smartwatch wearable' },
    { url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800', title: 'iMac Desktop', description: 'All-in-one desktop computer' },
    { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'AirPods', description: 'Wireless earbuds' },
    { url: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=800', title: 'iPod Classic', description: 'Revolutionary music player' },
    { url: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=800', title: 'Apple Products', description: 'Apple ecosystem of devices' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200', title: 'Apple Founded', description: '1976 - Steve Jobs and Steve Wozniak start Apple Computer' },
    { url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=1200', title: 'Macintosh Revolution', description: '1984 - First Mac introduces GUI to masses' },
    { url: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=1200', title: 'iPod Era', description: '2001 - iPod transforms music industry' },
    { url: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=1200', title: 'iPhone Launch', description: '2007 - iPhone revolutionizes smartphones' },
    { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=1200', title: 'Wearables & Services', description: 'Present - Apple Watch, AirPods, and subscription services' }
  ];

  const timelineEvents = [
    { year: '1976', title: 'Apple Founded', description: 'Steve Jobs, Steve Wozniak, and Ronald Wayne found Apple Computer Company in a garage.' },
    { year: '1977', title: 'Apple II', description: 'One of the first successful mass-produced personal computers.' },
    { year: '1984', title: 'Macintosh', description: 'Revolutionary computer with graphical user interface and mouse.' },
    { year: '1997', title: 'Steve Jobs Returns', description: 'Jobs returns as CEO, beginning Apple\'s transformation.' },
    { year: '2001', title: 'iPod & iTunes', description: 'Digital music player and store revolutionize music industry.' },
    { year: '2007', title: 'iPhone Launch', description: 'Touch-screen smartphone creates new industry and changes computing.' },
    { year: '2010', title: 'iPad', description: 'Tablet computer creates new device category.' },
    { year: '2015', title: 'Apple Watch', description: 'Smartwatch enters wearable technology market.' },
    { year: '2020', title: 'Apple Silicon', description: 'M1 chip begins transition from Intel, offering revolutionary performance.' },
    { year: '2023', title: 'Vision Pro', description: 'Apple enters spatial computing with mixed reality headset.' }
  ];

  return (
    <PageContainer>
      <SEO title="Apple Computer" description="History of Apple from founding to world's most valuable company" keywords="Apple, Mac, iPhone, iPad, Steve Jobs, Tim Cook" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Apple Computer</Title>
        <Subtitle>From a garage in Cupertino to the world's first trillion-dollar company, Apple has revolutionized personal computing, music, phones, and wearables.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="Macintosh" year="1984-Present" description="Personal computer line that pioneered the graphical user interface for consumers." inventor="Apple Inc." />
        <TechnologyCard title="iPhone" year="2007-Present" description="Smartphone that revolutionized mobile computing and created the app economy." inventor="Apple Inc." />
        <TechnologyCard title="iPad" year="2010-Present" description="Tablet computer that created an entirely new device category." inventor="Apple Inc." />
        <TechnologyCard title="Apple Watch" year="2015-Present" description="Smartwatch and health monitoring device. Best-selling watch in the world." inventor="Apple Inc." />
        <TechnologyCard title="Apple Silicon" year="2020-Present" description="M-series chips delivering industry-leading performance and efficiency." inventor="Apple Inc." />
        <TechnologyCard title="Services" year="2015-Present" description="Apple Music, TV+, Arcade, iCloud, and App Store ecosystem." inventor="Apple Inc." />
      </Grid>

      <YouTubeEmbed videoId="CeSAjK2pDLk" title="The History of Apple - Steve Jobs Documentary" />
      <Timeline events={timelineEvents} title="Apple Timeline" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Apple Computer" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Apple Computer" images={carouselImages} />
    </PageContainer>
  );
};

export default AppleComputer;
