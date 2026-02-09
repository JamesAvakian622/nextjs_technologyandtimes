import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Computers = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Computers',
    description: 'Explore the history of computing',
    author: { '@type': 'Organization', name: 'Technology And Times' },
    about: [{ '@type': 'Thing', name: 'Computer' }, { '@type': 'Organization', name: 'Apple' }, { '@type': 'Organization', name: 'IBM' }]
  };

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', title: 'Laptop', description: 'Modern laptop computer' },
    { url: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800', title: 'Code', description: 'Programming code' },
    { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Desktop', description: 'Desktop computer setup' },
    { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Hardware', description: 'Computer motherboard' },
    { url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800', title: 'iMac', description: 'Apple iMac computer' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGEQsLfypZtQ3fpwCrdFSs2CH3iLKzkfvOAx1fWVpqn14lzGVROovOOaJ5LBODHZ71HWO4CIh_&s=10', title: 'IBM PC', description: 'IBM Personal Computer and Printer' },
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', title: 'Software', description: 'Code on screen' },
    { url: 'https://images.pexels.com/photos/40879/cpu-processor-macro-pen-40879.jpeg', title: 'Chip', description: 'CPU processor' },
    { url: 'https://media.istockphoto.com/id/1148196201/photo/shot-of-modern-data-center-with-multiple-rows-of-operational-server-racks-modern-high-tech.jpg?b=1&s=612x612&w=0&k=20&c=DrScxh1K2QMUkPlYEsN1qPBzgoPBaNs1ey1ymKgxNPA=', title: 'Server Room', description: 'Data center infrastructure' },
    { url: 'https://media.istockphoto.com/id/1335037574/photo/close-up-of-female-hands-typing-on-keyboard.jpg?b=1&s=612x612&w=0&k=20&c=JCUQV0kEEKI-TkhJquj5aT1Yzooz7hH0wrNcEPuxrBs=', title: 'Keyboard', description: 'Typewriter keyboard layout' },
    { url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800', title: 'Gaming PC', description: 'RGB gaming setup' },
    { url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', title: 'MacBook', description: 'Apple laptop' },
    { url: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800', title: 'Tablet', description: 'Tablet computer' },
    { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800', title: 'Workstation', description: 'Team collaboration' },
    { url: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg', title: 'Robot Playing Chess', description: '2025 - Smart robot play games ' }
  ];

  const carouselImages = [
    { url: 'https://cse.engin.umich.edu/wp-content/uploads/sites/3/2021/02/DSC00524-scaled.jpg', title: 'ENIAC Era', description: '1946 - First electronic general-purpose computer' },
    { url: 'https://media.istockphoto.com/id/513809398/photo/alter-ibm-compter-von-1981.jpg?b=1&s=612x612&w=0&k=20&c=WHVrt1CXmvjFddAxi-AQJd4stMUEQpg2luqxlgxJESA=', title: 'Main Frame Terminal', description: 'Computer Terminal' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGEQsLfypZtQ3fpwCrdFSs2CH3iLKzkfvOAx1fWVpqn14lzGVROovOOaJ5LBODHZ71HWO4CIh_&s=10', title: 'IBM PC', description: '1983 - IBM Personal computer' },

    { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200', title: 'Personal Computers', description: '1970s - Computing comes home' },
    { url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=1200', title: 'Macintosh Revolution', description: '1984 - GUI makes computers accessible' },
    { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1200', title: 'Internet Age', description: '1990s - World Wide Web connects billions' },
    { url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200', title: 'Mobile Computing', description: '2000s - Laptops become dominant' },
    { url: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1200', title: 'Tablet Era', description: '2010s - Touch computing emerges' },
    { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200', title: 'Cloud Computing', description: 'Data centers power modern apps' },
    { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200', title: 'AI Revolution', description: 'Present - Artificial intelligence transforms computing' },
    { url: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg', title: 'Robot Playing Chess', description: '2025 - Smart robot play games ' }
  ];

  const timelineEvents = [
    { year: '1946', title: 'ENIAC', description: 'First electronic computer.' },
    { year: '1969', title: 'Unix', description: 'Multi-user OS from Bell Labs.' },
    { year: '1976', title: 'Apple I', description: 'Personal computer era.' },
    { year: '1981', title: 'MS-DOS & IBM PC', description: 'Business computing standard.' },
    { year: '1984', title: 'Macintosh', description: 'GUI for masses.' },
    { year: '1998', title: 'iMac', description: 'All-in-one colorful design.' },
    { year: '2001', title: 'Mac OS X', description: 'Unix-based macOS debuts.' },
    { year: '2005', title: 'Mac mini', description: 'Compact desktop Mac.' },
    { year: '2020', title: 'Apple Silicon', description: 'M1 chip revolution.' },
    { year: 'Present', title: 'AI Era', description: 'Artificial intelligence.' }
  ];

  return (
    <PageContainer>
      <SEO title="Computers" description="Explore computing history" keywords="computers, PC, Apple, IBM, software" jsonLd={jsonLd} />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Computers</Title>
        <Subtitle>From room-sized mainframes to pocket computers, computing power has transformed humanity.</Subtitle>
      </Header>
      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>
      <Grid>
        <TechnologyCard title="ENIAC" year="1946" description="First electronic computer." inventor="Eckert & Mauchly" />
        <TechnologyCard title="Unix" year="1969" description="Multi-user operating system that influenced all modern OS." inventor="Bell Labs" />
        <TechnologyCard title="Apple II" year="1977" description="Mass-market personal computer." inventor="Steve Wozniak" />
        <TechnologyCard title="MS-DOS" year="1981" description="Microsoft's disk operating system for IBM PC." inventor="Microsoft" />
        <TechnologyCard title="IBM PC" year="1981" description="Business computing standard." inventor="IBM" />
        <TechnologyCard title="Macintosh" year="1984" description="GUI revolution." inventor="Apple" />
        <TechnologyCard title="World Wide Web" year="1991" description="Internet for everyone." inventor="Tim Berners-Lee" />
        <TechnologyCard title="iMac" year="1998" description="All-in-one design revolution with colorful translucent case." inventor="Apple" />
        <TechnologyCard title="macOS" year="2001" description="Apple's Unix-based operating system (originally Mac OS X)." inventor="Apple" />
        <TechnologyCard title="Mac mini" year="2005" description="Compact affordable desktop Mac without display." inventor="Apple" />
        <TechnologyCard title="Apple Silicon M1" year="2020" description="Apple's ARM-based chip with incredible power efficiency." inventor="Apple" />
      </Grid>
      <YouTubeEmbed videoId="gjVX47dLlN8" title="Computers" />
      <Timeline events={timelineEvents} title="Computing Timeline" />
      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Computers" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Computers" images={carouselImages} />
    </PageContainer>
  );
};

export default Computers;
