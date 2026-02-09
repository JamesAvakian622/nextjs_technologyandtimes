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
  border: none;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin: 2rem 0 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;

const Wearables = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800', title: 'Apple Watch', description: 'Modern smartwatch bringing computing to your wrist' },
        { url: 'https://images.pexels.com/photos/4378962/pexels-photo-4378962.jpeg', title: 'Fitness Tracker', description: 'Wearable fitness band for health monitoring' },
        { url: 'https://media.istockphoto.com/id/2220205078/photo/pov-of-woman-wearing-smart-ring-during-walking-outdoors.jpg?b=1&s=612x612&w=0&k=20&c=dLkDM58FyuDE_yVYgq0s8wmCkF7ffrskQ-O0vYut7x8=', title: 'Smart Ring', description: 'Next-generation wearable technology in ring form' },
        { url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800', title: 'Wireless Earbuds', description: 'True wireless earbuds with smart features' },
        { url: 'https://images.pexels.com/photos/3183164/pexels-photo-3183164.jpeg', title: 'VR Headset', description: 'Virtual reality headset for immersive experiences' },
        { url: 'https://images.pexels.com/photos/8900018/pexels-photo-8900018.jpeg', title: 'Heart Rate Monitor', description: 'Chest strap heart rate monitor for athletes' },
        { url: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800', title: 'Sports Watch', description: 'GPS-enabled sports watch for runners' },
        { url: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800', title: 'Fitness Tracker', description: 'fitness calculator' },
        { url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800', title: 'Luxury Smartwatch', description: 'Premium smartwatch with elegant design' },
        { url: 'https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg', title: 'Smart eyeglasses', description: 'AI wearable computer' },
        { url: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800', title: 'Medical Wearable', description: 'Health monitoring wearable device' },
        { url: 'https://images.pexels.com/photos/8097814/pexels-photo-8097814.jpeg', title: 'Gaming Wearable', description: 'Wearable tech for gaming enthusiasts' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=1200', title: 'The Smartwatch Era', description: '2015 - Smartwatches revolutionized how we interact with technology on our wrists' },
        { url: 'https://images.pexels.com/photos/4378964/pexels-photo-4378964.jpeg', title: 'Fitness Revolution', description: '2013 - Fitness trackers sparked a health and wellness movement' },
        { url: 'https://images.pexels.com/photos/3183164/pexels-photo-3183164.jpeg', title: 'Virtual Reality', description: '2016 - VR headsets brought immersive experiences to consumers' },
        { url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=1200', title: 'Wireless Audio', description: '2016 - True wireless earbuds eliminated the need for cables' },
        { url: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=1200', title: 'Fitness Tracker', description: '2023 - Fitness tracker ' }
    ];

    const timelineEvents = [
        {
            year: '1972',
            title: 'Pulsar Calculator Watch',
            description: 'Hamilton Watch Company releases the first digital watch, paving the way for wearable computing.'
        },
        {
            year: '2001',
            title: 'iPod & Bluetooth Headsets',
            description: 'Apple iPod and Bluetooth headsets popularize mobile audio accessories.'
        },
        {
            year: '2009',
            title: 'Fitbit Classic',
            description: 'Fitbit launches the first mainstream fitness tracker, starting the quantified self movement.'
        },
        {
            year: '2012',
            title: 'Pebble Smartwatch',
            description: 'Pebble raises $10M on Kickstarter, proving consumer demand for smartwatches.'
        },
        {
            year: '2013',
            title: 'Google Glass',
            description: 'Google releases Glass Explorer Edition, introducing smart glasses to the public.'
        },
        {
            year: '2015',
            title: 'Apple Watch',
            description: 'Apple Watch launches, mainstreaming smartwatches with health and fitness features.'
        },
        {
            year: '2016',
            title: 'AirPods & VR Headsets',
            description: 'Apple AirPods debut; Oculus Rift and HTC Vive bring VR to consumers.'
        },
        {
            year: '2019',
            title: 'Galaxy Watch & Ring',
            description: 'Samsung Galaxy Watch Active and Oura Ring advance health monitoring capabilities.'
        },
        {
            year: '2023',
            title: 'Apple Vision Pro',
            description: 'Apple announces Vision Pro, a spatial computing headset blending AR and VR.'
        },
        {
            year: 'Present',
            title: 'AI-Powered Wearables',
            description: 'Wearables integrate AI for personalized health insights and smart assistants.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Wearables Technology"
                description="Explore the evolution of wearable technology from fitness trackers to smartwatches, VR headsets, and beyond"
                keywords="wearables, smartwatch, fitness tracker, Apple Watch, VR headset, AR glasses, AirPods, Fitbit, Garmin, wearable technology"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Wearables Technology</Title>
                <Subtitle>
                    From fitness trackers to smartwatches, VR headsets to AR glasses — wearable
                    technology has transformed how we monitor our health, stay connected, and
                    experience digital content on the go.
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

            <SectionTitle>Wearable Device Categories</SectionTitle>
            <Grid>
                <TechnologyCard
                    title="Smartwatches"
                    year="2015"
                    description="Wrist-worn computers featuring notifications, health tracking, apps, and cellular connectivity."
                    inventor="Apple, Samsung, Garmin"
                />

                <TechnologyCard
                    title="Fitness Trackers"
                    year="2009"
                    description="Wearable bands that monitor steps, heart rate, sleep patterns, and physical activity."
                    inventor="Fitbit, Xiaomi, Garmin"
                />

                <TechnologyCard
                    title="Smart Rings"
                    year="2015"
                    description="Compact ring-form wearables for health monitoring, payments, and notifications."
                    inventor="Oura, Motiv, Samsung"
                />

                <TechnologyCard
                    title="Wireless Earbuds"
                    year="2016"
                    description="True wireless earbuds with Bluetooth, active noise cancellation, and smart features."
                    inventor="Apple, Sony, Samsung"
                />

                <TechnologyCard
                    title="VR Headsets"
                    year="2016"
                    description="Head-mounted displays for immersive virtual reality gaming and experiences."
                    inventor="Meta, HTC, Sony"
                />

                <TechnologyCard
                    title="AR Glasses"
                    year="2013"
                    description="Smart glasses overlaying digital information onto the real world."
                    inventor="Google, Meta, Apple"
                />

                <TechnologyCard
                    title="Health Monitors"
                    year="2010"
                    description="Medical-grade wearables for continuous glucose monitoring, ECG, and blood oxygen."
                    inventor="Dexcom, Abbott, Apple"
                />

                <TechnologyCard
                    title="Smart Clothing"
                    year="2018"
                    description="Garments embedded with sensors for biometric tracking and performance analysis."
                    inventor="Hexoskin, Sensoria, Under Armour"
                />
            </Grid>

            <YouTubeEmbed
                videoId="L4vG6M8d0w0"
                title="The History of Wearable Tech"
            />

            <Timeline events={timelineEvents} title="Wearables Technology Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Wearables Gallery"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Wearables Evolution"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Wearables;
