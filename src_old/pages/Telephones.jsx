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

const Telephones = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Telephones',
    description: 'Explore the history of telephone communication',
    author: { '@type': 'Organization', name: 'Technology And Times' },
    about: [{ '@type': 'Thing', name: 'Telephone' }, { '@type': 'Person', name: 'Alexander Graham Bell' }]
  };

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Smartphone', description: 'Modern smartphone device' },
    { url: 'https://i.ebayimg.com/images/g/1t0AAeSwzWpoeA17/s-l1600.webp', title: 'Rotary Phone', description: 'Classic rotary dial telephone' },
    { url: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800', title: 'iPhone', description: 'Apple iPhone smartphone' },
    { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800', title: 'Android', description: 'Android smartphone' },
    { url: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTmaWftdN9aIF0OX_vX4rsLJaxlXnhIbDdXArDTimVrzWBW2FMtNajWYsHskS8m7Qs3EW1vvfUgoJrjW3sLZIdffRaJv79dwFeRBQ4Zb-WMZTwNuvBchAKr', title: 'Vintage', description: 'Antique telephone' },
    { url: 'https://images.pexels.com/photos/17783780/pexels-photo-17783780.jpeg', title: 'Cord Phone', description: 'Corded telephone' },
    { url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800', title: 'Mobile', description: 'Mobile device' },
    { url: 'https://images.pexels.com/photos/1416530/pexels-photo-1416530.jpeg', title: 'Dial', description: 'Phone dial closeup' },
    { url: 'https://images.pexels.com/photos/14127221/pexels-photo-14127221.jpeg', title: 'Flip Phone', description: 'Classic flip phone' },
    { url: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800', title: 'iPhone Screen', description: 'Smartphone display' },
    { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'Samsung', description: 'Samsung Galaxy phone' },
    { url: 'https://images.pexels.com/photos/4744725/pexels-photo-4744725.jpeg', title: 'Payphone', description: 'Public telephone booth' }
  ];

  const carouselImages = [
    { url: 'https://media.istockphoto.com/id/97168573/photo/antique-wall-telephone.jpg?b=1&s=612x612&w=0&k=20&c=DBdO6SM2gin-o6ZrTKANkccdhn5KFbVsJgDDaGc_AWA=', title: 'Telephone Invention', description: '1876 - Alexander Graham Bell patents the telephone' },
    { url: 'https://images.pexels.com/photos/209659/pexels-photo-209659.jpeg', title: 'Rotary Era', description: '1919 - Rotary dial phones automate calling' },
    { url: 'https://images.pexels.com/photos/18041741/pexels-photo-18041741.jpeg', title: 'Touch-Tone', description: '1963 - Push-button phones replace rotary' },
    { url: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=1200', title: 'First Cellphone', description: '1973 - Martin Cooper makes first mobile call' },
    { url: 'https://images.pexels.com/photos/6069515/pexels-photo-6069515.jpeg      ', title: 'Payphone Era', description: '1980s-90s - Public phones everywhere' },
    { url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200', title: 'Early Smartphones', description: '2000s - PDA phones with touchscreens' },
    { url: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1200', title: 'iPhone Revolution', description: '2007 - iPhone transforms mobile computing' },
    { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1200', title: '5G Era', description: 'Present - Ultra-fast 5G connectivity' }
  ];

  const timelineEvents = [
    { year: '1876', title: 'Invention', description: 'Bell patents telephone.' },
    { year: '1915', title: 'Coast to Coast', description: 'Transcontinental call.' },
    { year: '1963', title: 'Touch-tone', description: 'Push-button phones.' },
    { year: '1973', title: 'Cellphone', description: 'First mobile call.' },
    { year: '2007', title: 'iPhone', description: 'Smartphone era begins.' }
  ];

  return (
    <PageContainer>
      <SEO title="Telephones" description="Explore telephone history" keywords="telephone, phone, Bell, smartphone, iPhone" jsonLd={jsonLd} />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Telephones</Title>
        <Subtitle>From Alexander Graham Bell's first call to billions of smartphones, telephones connect the world.</Subtitle>
      </Header>
      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>
      <Grid>
        <TechnologyCard title="Telephone" year="1876" description="Voice transmission." inventor="Alexander Graham Bell" />
        <TechnologyCard title="Rotary Dial" year="1919" description="Automatic switching." inventor="AT&T" />
        <TechnologyCard title="Cellphone" year="1973" description="Mobile communication." inventor="Martin Cooper" />
        <TechnologyCard title="iPhone" year="2007" description="Smartphone revolution." inventor="Steve Jobs" />
        <TechnologyCard title="5G" year="2019" description="Ultra-fast mobile." inventor="Various" />
      </Grid>
      <YouTubeEmbed videoId="j3RbnsHTuVw" title="Telephones" />
      <Timeline events={timelineEvents} title="Telephone Timeline" />
      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Telephones" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Telephones" images={carouselImages} />
    </PageContainer>
  );
};

export default Telephones;
