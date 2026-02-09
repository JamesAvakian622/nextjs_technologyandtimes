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

const HandheldElectronics = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/12419211/pexels-photo-12419211.jpeg', title: 'Portable Cassette Player', description: 'Vintage portable music player from the cassette era' },
        { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=800', title: 'Retro Gaming Console', description: 'Classic handheld gaming device' },
        { url: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=800', title: 'Digital Music Player', description: 'Portable MP3 player with click wheel' },
        { url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800', title: 'Tablet Device', description: 'Modern touchscreen tablet computer' },
        { url: 'https://media.istockphoto.com/id/470986841/photo/handheld.jpg?b=1&s=612x612&w=0&k=20&c=6N6peMiuChZ-rQwRce3Q5EkwfQQQi56BOqNNRcZlego=', title: 'Tablet Device', description: 'Modern touchscreen tablet computer' },
        { url: 'https://images.pexels.com/photos/2041891/pexels-photo-2041891.jpeg', title: 'E-Reader Device', description: 'Digital book reader with e-ink display' },
        { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800', title: 'Smartwatch', description: 'Wearable computing device on wrist' },
        { url: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800', title: 'Portable Gaming System', description: 'Modern hybrid gaming console' },
        { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Computer System', description: 'Computer' },
        { url: 'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg', title: 'Camera', description: 'Camera' },
        { url: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg', title: 'iOS Calculator', description: 'Cell phone software' },
        { url: 'https://images.pexels.com/photos/6963017/pexels-photo-6963017.jpeg', title: 'Desk Calculator', description: 'calculator' },
        { url: 'https://images.pexels.com/photos/3082341/pexels-photo-3082341.jpeg', title: 'Hand tablet and Pencil', description: 'Hand tablet' },
        { url: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg', title: 'Cellphone', description: 'Cellphone' },
        { url: 'https://images.pexels.com/photos/7621136/pexels-photo-7621136.jpeg', title: 'Shopping commerce', description: 'eCommerce' },
        { url: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg', title: 'Robot Playing Chess', description: '2025 - Smart robot play games ' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=1200', title: 'Handheld Gaming', description: '1989 - Portable gaming consoles revolutionized entertainment' },
        { url: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=1200', title: 'Digital Music Players', description: '2001 - MP3 players put thousands of songs in your pocket' },
        { url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200', title: 'Tablet Computing', description: '2010 - Tablets created a new device category' },
        { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=1200', title: 'Wearable Technology', description: '2015 - Smartwatches bring computing to your wrist' },
        { url: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg', title: 'Robot Playing Chess', description: '2025 - Smart robot play games ' }

    ];

    const timelineEvents = [
        {
            year: '1979',
            title: 'Sony Walkman',
            description: 'Portable cassette player revolutionized personal music listening on the go.'
        },
        {
            year: '1989',
            title: 'Game Boy',
            description: 'Nintendo Game Boy brought portable gaming to the masses.'
        },
        {
            year: '1996',
            title: 'Palm Pilot',
            description: 'Personal Digital Assistant (PDA) organized contacts, calendar, and notes.'
        },
        {
            year: '2001',
            title: 'iPod',
            description: 'Apple iPod transformed portable music with 1,000 songs in your pocket.'
        },
        {
            year: '2007',
            title: 'Kindle',
            description: 'Amazon Kindle e-reader made digital books portable and readable.'
        },
        {
            year: '2010',
            title: 'iPad',
            description: 'Tablets brought touchscreen computing to a portable form factor.'
        },
        {
            year: '2015-Present',
            title: 'Smartwatches & Wearables',
            description: 'Wearable technology brought computing to our wrists and bodies.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Handheld Electronics"
                description="Explore portable electronic devices from Walkman to smartwatches"
                keywords="handheld electronics, portable devices, Walkman, iPod, tablet, smartwatch, wearables"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Handheld Electronics</Title>
                <Subtitle>
                    Portable devices that brought entertainment, productivity, and connectivity
                    wherever we go.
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
                    title="Sony Walkman"
                    year="1979"
                    description="Revolutionary portable cassette player that made personal music listening mobile."
                    inventor="Sony"
                />

                <TechnologyCard
                    title="Game Boy"
                    year="1989"
                    description="Iconic handheld gaming console that sold over 118 million units worldwide."
                    inventor="Nintendo"
                />

                <TechnologyCard
                    title="Palm Pilot"
                    year="1996"
                    description="PDA that pioneered touchscreen input and mobile organization."
                    inventor="Palm Computing"
                />

                <TechnologyCard
                    title="iPod"
                    year="2001"
                    description="Digital music player with iconic click wheel and massive storage capacity."
                    inventor="Apple"
                />

                <TechnologyCard
                    title="Kindle"
                    year="2007"
                    description="E-ink reader that made digital books comfortable to read for hours."
                    inventor="Amazon"
                />

                <TechnologyCard
                    title="iPad"
                    year="2010"
                    description="Tablet computer that created a new category between phones and laptops."
                    inventor="Apple"
                />

                <TechnologyCard
                    title="Apple Watch"
                    year="2015"
                    description="Smartwatch bringing notifications, fitness tracking, and apps to your wrist."
                    inventor="Apple"
                />
            </Grid>

            <YouTubeEmbed
                videoId="P9DZsdEng2A"
                title="Handheld Electronics"
            />

            <Timeline events={timelineEvents} title="Handheld Electronics Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Handheld Electronics"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Handheld Electronics"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default HandheldElectronics;
