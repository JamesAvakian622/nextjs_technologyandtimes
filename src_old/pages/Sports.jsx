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
  max-width: 1600px;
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
  max-width: 900px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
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

const Sports = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Sports & Fitness Technology',
        description: 'Explore sports technology from athletic shoes to wearables and AI-powered training',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'SportsEvent', name: 'Olympics' },
            { '@type': 'Thing', name: 'Fitness Trackers' },
            { '@type': 'Thing', name: 'GPS Sports Watches' },
            { '@type': 'Thing', name: 'Smart Gym Equipment' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800', title: 'Running Track', description: 'Athletic track and field' },
        { url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800', title: 'Gym Workout', description: 'Fitness training' },
        { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800', title: 'Cycling', description: 'Competitive cycling' },
        { url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800', title: 'Running', description: 'Marathon running' },
        { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', title: 'Weightlifting', description: 'Strength training' },
        { url: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg', title: 'Soccer', description: 'Football match' },
        { url: 'https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg', title: 'Basketball', description: 'Basketball game' },
        { url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800', title: 'Swimming', description: 'Competitive swimming' },
        { url: 'https://images.pexels.com/photos/7228218/pexels-photo-7228218.jpeg', title: 'Tennis', description: 'Tennis court action' },
        { url: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800', title: 'Golf', description: 'Golf course' },
        { url: 'https://images.pexels.com/photos/1757433/pexels-photo-1757433.jpeg', title: 'Baseball', description: 'Baseball stadium' },

        { url: 'https://media.istockphoto.com/id/1838705103/photo/golf-club-and-golf-ball-on-a-green-lawn-in-a-beautiful-golf-course-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=Hk9oOFD2A52b3Ejoddu-_aGVUrp-bnO4YYmCXFU5zE0=', title: 'Golf', description: 'Golf course' },
        { url: 'https://images.pexels.com/photos/269948/pexels-photo-269948.jpeg', title: 'Football', description: 'Football game' },


        { url: 'https://media.istockphoto.com/id/1182646353/photo/womens-basketball.jpg?b=1&s=612x612&w=0&k=20&c=wiFIpQZASENqk8YbGP8wWaTnCJdSLF2dMgkmSf8pxnc=', title: 'WNBA', description: 'Womens Basketball game' },
        { url: 'https://images.pexels.com/photos/1263426/pexels-photo-1263426.jpeg', title: 'Vollyball', description: 'Vollyball game' },
        { url: 'https://images.pexels.com/photos/3159812/pexels-photo-3159812.jpeg', title: 'Hockey', description: 'Ice hockey game' },
        { url: 'https://images.pexels.com/photos/6572628/pexels-photo-6572628.jpeg', title: 'Gymnastics', description: 'Gymnastics game' },

        { url: 'https://images.pexels.com/photos/1984445/pexels-photo-1984445.jpeg', title: 'Ballet', description: 'Ballet game' },
        { url: 'https://images.pexels.com/photos/1984442/pexels-photo-1984442.jpeg', title: 'Stretching', description: 'Stretching excercise' },
        { url: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800', title: 'Volleyball', description: 'Beach volleyball' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200', title: 'Runners Olympics', description: '776 BC - Athletic competition begins in Greece' },
        { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200', title: 'Modern Olympics', description: '1896 - First modern Olympic Games in Athens' },
        { url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200', title: 'Fitness Revolution', description: '1970s - Heart rate monitors and tracking' },
        { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200', title: 'Gym Culture', description: '1980s-90s - Fitness goes mainstream' },
        { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200', title: 'Professional Sports', description: 'Sports become global entertainment' },
        { url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200', title: 'World Cup', description: 'Soccer becomes world\'s most popular sport' },
        { url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200', title: 'NBA Global', description: 'Basketball gains worldwide popularity' },
        { url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200', title: 'Swimming', description: 'Pool Swimming' }
    ];

    const timelineEvents = [
        {
            year: '1920s',
            title: 'Modern Athletic Shoes',
            description: 'Specialized footwear designed for different sports improves performance.'
        },
        {
            year: '1960s',
            title: 'Synthetic Running Tracks',
            description: 'Rubberized tracks replace cinder, enabling faster times and reducing injuries.'
        },
        {
            year: '1970s',
            title: 'Heart Rate Monitors',
            description: 'Wireless heart rate monitoring helps athletes optimize training intensity.'
        },
        {
            year: '1980s',
            title: 'Performance Apparel',
            description: 'Moisture-wicking fabrics and compression wear enhance athletic performance.'
        },
        {
            year: '2000s',
            title: 'GPS Sports Watches',
            description: 'Wearable devices track distance, pace, and route for runners and cyclists.'
        },
        {
            year: '2010s',
            title: 'Fitness Trackers',
            description: 'Smartwatches and bands monitor activity, sleep, and health metrics 24/7.'
        },
        {
            year: '2015',
            title: 'Video Analysis',
            description: 'AI-powered video analysis helps athletes perfect technique and prevent injuries.'
        },
        {
            year: '2024',
            title: 'Smart Equipment',
            description: 'Connected sports equipment provides real-time performance data and coaching.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Sports & Fitness Technology"
                description="Explore sports technology from athletic shoes to wearables and AI-powered training"
                keywords="sports technology, fitness trackers, athletic performance, wearables, sports science"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Sports & Fitness Technology</Title>
                <Subtitle>
                    From specialized athletic shoes to AI-powered training systems, technology
                    has transformed how we exercise, compete, and optimize performance.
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
                    title="Athletic Footwear"
                    year="1920s-Present"
                    description="Specialized shoes for running, basketball, soccer, and other sports optimize performance and reduce injury."
                    inventor="Adidas, Nike, and others"
                />

                <TechnologyCard
                    title="Performance Fabrics"
                    year="1970s-1980s"
                    description="Moisture-wicking, breathable materials keep athletes cool and dry during intense activity."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="Heart Rate Monitors"
                    year="1977"
                    description="Wireless monitors help athletes train in optimal heart rate zones for better results."
                    inventor="Polar Electro"
                />

                <TechnologyCard
                    title="GPS Sports Watches"
                    year="2000s"
                    description="Wearable devices track distance, pace, elevation, and route for outdoor activities."
                    inventor="Garmin, Suunto, and others"
                />

                <TechnologyCard
                    title="Fitness Trackers"
                    year="2010s"
                    description="Smartwatches and bands monitor steps, calories, sleep, and overall health metrics."
                    inventor="Fitbit, Apple, and others"
                />

                <TechnologyCard
                    title="Smart Gym Equipment"
                    year="2010s-2020s"
                    description="Connected treadmills, bikes, and strength equipment provide interactive workouts and data."
                    inventor="Peloton, Mirror, and others"
                />

                <TechnologyCard
                    title="Video Analysis"
                    year="2015-Present"
                    description="AI-powered systems analyze technique, form, and movement to optimize performance."
                    inventor="Various sports tech companies"
                />

                <TechnologyCard
                    title="Recovery Technology"
                    year="2020s"
                    description="Compression boots, cryotherapy, and other tech accelerate recovery and reduce soreness."
                    inventor="Various manufacturers"
                />
            </Grid>

            <YouTubeEmbed
                videoId="OXaEUUUJJ7s"
                title="Sports Highlights"
            />

            <Timeline events={timelineEvents} title="Sports Technology Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Sports & Fitness"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Sports & Fitness"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Sports;
