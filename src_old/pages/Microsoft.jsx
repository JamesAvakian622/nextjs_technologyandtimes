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

const Microsoft = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=800', title: 'Windows Desktop', description: 'Microsoft Windows operating system' },
    { url: 'https://images.unsplash.com/photo-1625245488600-f03fef636a3c?w=800', title: 'Microsoft Surface', description: 'Surface tablet and laptop devices' },
    { url: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=800', title: 'Xbox Console', description: 'Microsoft gaming platform' },
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Office Software', description: 'Microsoft Office productivity suite' },
    { url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800', title: 'Technology Hub', description: 'Microsoft cloud and technology' },
    { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800', title: 'Corporate Office', description: 'Microsoft headquarters and campus' },
    { url: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?w=800', title: 'Programming', description: 'Software development with Microsoft tools' },
    { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800', title: 'Business Meeting', description: 'Enterprise collaboration with Teams' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=1200', title: 'Microsoft Founded', description: '1975 - Bill Gates and Paul Allen start Microsoft' },
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'MS-DOS Era', description: '1981 - MS-DOS becomes the PC standard' },
    { url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200', title: 'Windows Revolution', description: '1985-1995 - Windows transforms personal computing' },
    { url: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=1200', title: 'Xbox Launch', description: '2001 - Microsoft enters gaming market' },
    { url: 'https://images.unsplash.com/photo-1625245488600-f03fef636a3c?w=1200', title: 'Cloud & AI Era', description: 'Present - Azure and AI leadership under Satya Nadella' }
  ];

  const timelineEvents = [
    { year: '1975', title: 'Microsoft Founded', description: 'Bill Gates and Paul Allen establish Microsoft in Albuquerque, New Mexico.' },
    { year: '1981', title: 'MS-DOS', description: 'Microsoft licenses MS-DOS to IBM, becoming the standard PC operating system.' },
    { year: '1985', title: 'Windows 1.0', description: 'First Windows graphical user interface released.' },
    { year: '1990', title: 'Windows 3.0', description: 'Windows becomes a commercial success with improved GUI.' },
    { year: '1995', title: 'Windows 95', description: 'Revolutionary OS with Start menu and taskbar. Internet Explorer bundled.' },
    { year: '2001', title: 'Windows XP & Xbox', description: 'Iconic OS release and entry into gaming console market.' },
    { year: '2010', title: 'Azure Cloud', description: 'Microsoft enters cloud computing market with Azure.' },
    { year: '2014', title: 'Satya Nadella Era', description: 'New CEO transforms Microsoft into cloud and AI leader.' },
    { year: '2023', title: 'AI Integration', description: 'Copilot AI integrated across Microsoft products. OpenAI partnership.' }
  ];

  return (
    <PageContainer>
      <SEO title="Microsoft" description="History of Microsoft from founding to cloud computing leader" keywords="Microsoft, Windows, Bill Gates, Azure, Xbox, Office" />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Microsoft</Title>
        <Subtitle>From a garage startup to the world's most valuable company, Microsoft has shaped personal computing, enterprise software, and cloud technology.</Subtitle>
      </Header>

      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>

      <Grid>
        <TechnologyCard title="Windows OS" year="1985-Present" description="The dominant desktop operating system powering billions of PCs worldwide." inventor="Microsoft" />
        <TechnologyCard title="Microsoft Office" year="1989-Present" description="Word, Excel, PowerPoint - the standard for productivity software." inventor="Microsoft" />
        <TechnologyCard title="Azure Cloud" year="2010-Present" description="Enterprise cloud platform competing with AWS and Google Cloud." inventor="Microsoft" />
        <TechnologyCard title="Xbox" year="2001-Present" description="Gaming console and services including Game Pass subscription." inventor="Microsoft" />
        <TechnologyCard title="Visual Studio" year="1997-Present" description="Industry-leading development environment for software creators." inventor="Microsoft" />
        <TechnologyCard title="LinkedIn & GitHub" year="Acquisitions" description="Professional networking and code repository platforms." inventor="Acquired by Microsoft" />
      </Grid>

      <YouTubeEmbed videoId="XXb3oW9vLQ8" title="The History of Microsoft" />
      <Timeline events={timelineEvents} title="Microsoft Timeline" />

      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Microsoft" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Microsoft" images={carouselImages} />
    </PageContainer>
  );
};

export default Microsoft;
