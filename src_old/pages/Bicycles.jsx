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

const Bicycles = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Bicycles',
    description: 'Explore the history of bicycles',
    author: { '@type': 'Organization', name: 'Technology And Times' },
    about: [{ '@type': 'Thing', name: 'Bicycle' }]
  };

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800', title: 'Road Bike', description: 'Modern bicycle' },
    { url: 'https://images.pexels.com/photos/90454/pexels-photo-90454.jpeg', title: 'Mountain', description: 'Mountain bike' },
    { url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800', title: 'City', description: 'City cycling' },
    { url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800', title: 'Vintage', description: 'Classic bicycle' },
    { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800', title: 'Racing', description: 'Race bike' },
    { url: 'https://images.pexels.com/photos/8811560/pexels-photo-8811560.jpeg', title: 'Electric', description: 'E-bike' },
    { url: 'https://images.pexels.com/photos/5465062/pexels-photo-5465062.jpeg', title: 'BMX', description: 'BMX bike' },
    { url: 'https://images.pexels.com/photos/3642537/pexels-photo-3642537.jpeg', title: 'Trail', description: 'Trail riding' },
    { url: 'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=800', title: 'Cycling Tour', description: 'Group riding' },
    { url: 'https://images.unsplash.com/photo-1583467875263-d50dec37a88c?w=800', title: 'Gravel Bike', description: 'Adventure cycling' },
    { url: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800', title: 'Cargo Bike', description: 'Utility cycling' },
    { url: 'https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=800', title: 'Folding Bike', description: 'Compact design' }
  ];

  const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=1200', title: 'Invention', description: '1817 - Draisine walking machine' },
    { url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1200', title: 'Pedal Power', description: '1860s - Pedal bicycles emerge' },
    { url: 'https://media.istockphoto.com/id/1126785367/photo/father-teaching-his-son-cycling-at-park.jpg?b=1&s=612x612&w=0&k=20&c=ZvcjSEAuB73RQL7AQbOIBPENG9nKw0KJDDohXQL6rTY=', title: 'Modern Bicycle', description: 'Modern chain-driven design' },
    { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200', title: 'Tour de France', description: '1903 - Premier cycling race begins' },
    { url: 'https://media.istockphoto.com/id/842857296/photo/young-bmx-bicycle-rider.jpg?b=1&s=612x612&w=0&k=20&c=FRFVR_NkOAtOfzOYoK-SaKKeFbXXvTICtty9-oyKbl0=', title: 'BMX Era', description: '1970s - Freestyle and racing' },
    { url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1200', title: 'Urban Revival', description: '2000s - City cycling grows' },
    { url: 'https://images.unsplash.com/photo-1583467875263-d50dec37a88c?w=1200', title: 'Gravel Revolution', description: '2010s - Adventure cycling' },
    { url: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1200', title: 'E-Bike Era', description: 'Present - Electric revolution' }
  ];

  const timelineEvents = [
    { year: 'Pre-1817', title: 'Early Prototypes', description: '15th-century geared wooden vehicles — early multi-wheel human-powered machines like Giovanni Fontana\'s design.' },
    { year: '1817', title: 'Draisine / Laufmaschine', description: 'Karl von Drais invents the first two-wheeled, steerable vehicle. Wooden frame, no pedals — riders pushed with their feet.' },
    { year: '1860s', title: 'Velocipede / Boneshaker', description: 'First pedal-powered bicycle. Pedals attached to front wheel. Iron wheels and wooden frame made it a rough ride.' },
    { year: '1870s-1880s', title: 'Penny-Farthing', description: 'Huge front wheel, tiny rear wheel. Faster but dangerous due to high center of gravity.' },
    { year: '1886', title: 'Safety Bicycle', description: 'The breakthrough design with equal-sized wheels and chain drive to rear wheel. Much safer and more stable.' },
    { year: 'Late 1800s', title: 'Gears & Freewheel', description: 'Introduction of gears, freewheels, and coaster brakes enabled easier climbing and smoother riding.' },
    { year: '1900s-1950s', title: 'Roadster Era', description: 'Heavy, durable bikes for everyday transport. Popular worldwide, especially in Europe and Asia.' },
    { year: '1903', title: 'Tour de France', description: 'First Tour de France race. Professional cycling becomes a global sport.' },
    { year: '1950s-Present', title: 'Racing Road Bikes', description: 'Drop handlebars, narrow tires. Evolved with aluminum, titanium, and carbon fiber frames.' },
    { year: '1970s', title: 'Mountain Bikes', description: 'Born in California. Wide tires, suspension, strong frames. Revolutionized off-road cycling.' },
    { year: '1970s', title: 'BMX Bikes', description: 'Small, strong bikes for stunts, racing, and freestyle riding.' },
    { year: '1895', title: 'First Electric Bike Patent', description: 'Ogden Bolton Jr. patents first electric bicycle. Modern e-bikes use lithium batteries and pedal assist.' },
    { year: '2010s-Present', title: 'E-Bike Revolution', description: 'Electric bicycles boom with hub motors, mid-drive motors, and long-range batteries.' },
    { year: '2000s-Present', title: 'Modern Specialized Types', description: 'Gravel bikes, fat bikes, cargo bikes, recumbent bikes, fixies, and bike-share city bikes emerge.' }
  ];

  return (
    <PageContainer>
      <SEO title="Bicycles" description="Explore bicycle history" keywords="bicycles, cycling, e-bike, mountain bike" jsonLd={jsonLd} />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Bicycles</Title>
        <Subtitle>From the draisine to electric bikes, cycling remains the world's most popular form of transportation.</Subtitle>
      </Header>
      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>
      <Grid>
        <TechnologyCard title="🪵 Early Prototypes" year="Pre-1817" description="15th-century geared wooden vehicles and early multi-wheel human-powered machines like Giovanni Fontana's design." inventor="Various inventors" />
        <TechnologyCard title="🐎 Draisine / Laufmaschine" year="1817" description="First true two-wheeled, steerable vehicle. Wooden frame, no pedals — riders pushed with their feet." inventor="Karl von Drais" />
        <TechnologyCard title="🛞 Velocipede / Boneshaker" year="1860s" description="First pedal-powered bicycle. Pedals attached directly to front wheel. Iron wheels made it a rough ride." inventor="Pierre Michaux" />
        <TechnologyCard title="🪙 Penny-Farthing" year="1870s-1880s" description="Huge front wheel, tiny rear wheel. Faster but dangerous due to high center of gravity." inventor="James Starley" />
        <TechnologyCard title="✅ Safety Bicycle" year="1886" description="The breakthrough design with equal-sized wheels and chain drive to rear wheel. Much safer and stable." inventor="John Kemp Starley" />
        <TechnologyCard title="⚙️ Geared Bicycles" year="Late 1800s" description="Introduction of gears, freewheels, and coaster brakes enabled easier climbing and smoother riding." inventor="Various inventors" />
        <TechnologyCard title="🚴 Roadster & Utility" year="1900s-1950s" description="Heavy, durable bikes for everyday transport. Popular worldwide, especially in Europe and Asia." inventor="Various manufacturers" />
        <TechnologyCard title="🏁 Racing Road Bikes" year="1950s-Present" description="Drop handlebars, narrow tires. Evolved with aluminum, titanium, and carbon fiber frames." inventor="Various manufacturers" />
        <TechnologyCard title="🏞️ Mountain Bikes" year="1970s-Present" description="Born in California. Wide tires, suspension, strong frames. Revolutionized off-road cycling." inventor="Gary Fisher, Tom Ritchey" />
        <TechnologyCard title="🚲 BMX Bikes" year="1970s-Present" description="Small, strong bikes for stunts, racing, and freestyle riding. Popular with youth culture." inventor="California scene" />
        <TechnologyCard title="🚴‍♀️ Hybrid & Touring" year="1980s-Present" description="Hybrids combine road and mountain features. Touring bikes designed for long-distance comfort and cargo." inventor="Various manufacturers" />
        <TechnologyCard title="🛵 Folding Bicycles" year="1970s-Present" description="Compact, portable bikes for commuters. Fold quickly for public transit and storage." inventor="Brompton, Dahon, others" />
        <TechnologyCard title="⚡ Electric Bicycles" year="1895-Present" description="First e-bike patented by Ogden Bolton Jr. in 1895. Modern e-bikes use lithium batteries and pedal assist." inventor="Ogden Bolton Jr." />
        <TechnologyCard title="🧪 Gravel Bikes" year="2000s-Present" description="Versatile bikes for mixed terrain — road, gravel, and light trails. Drop bars with wider tires." inventor="Various manufacturers" />
        <TechnologyCard title="🏔️ Fat Bikes" year="2000s-Present" description="Extra-wide tires (4+ inches) for snow, sand, and soft terrain. Year-round riding capability." inventor="Surly Bikes" />
        <TechnologyCard title="📦 Cargo Bikes" year="2000s-Present" description="Heavy-duty bikes for hauling loads. Popular in urban areas for deliveries and family transport." inventor="Various manufacturers" />
        <TechnologyCard title="🛋️ Recumbent Bikes" year="1930s-Present" description="Reclined seating position for comfort and aerodynamics. Less stress on back and joints." inventor="Charles Mochet" />
        <TechnologyCard title="🔧 Fixies / Track Bikes" year="Timeless" description="Single-speed, fixed gear. No freewheel — pedals always move. Popular with messengers and minimalists." inventor="Track racing tradition" />
      </Grid>
      <YouTubeEmbed videoId="CQuWbm3r9DA" title="Bicycles" />
      <Timeline events={timelineEvents} title="Bicycle Timeline" />
      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Bicycles" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Bicycles" images={carouselImages} />
    </PageContainer>
  );
};

export default Bicycles;
