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

const AudioVideo = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Studio Microphone', description: 'Professional audio recording equipment' },
        { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', title: 'Headphones', description: 'High-quality audio listening experience' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800', title: 'DJ Equipment', description: 'Professional mixing and audio equipment' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', title: 'Recording Studio', description: 'Professional audio production environment' },
        { url: 'https://images.pexels.com/photos/5589593/pexels-photo-5589593.jpeg', title: 'Vinyl Recorder Player', description: 'Record player of vintage vinyl records' },
        { url: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=800', title: 'Cassette Tape', description: 'High-fidelity audio speaker setup' },
        { url: 'https://images.pexels.com/photos/8382618/pexels-photo-8382618.jpeg', title: 'Reel To Reel Tape Recorder', description: 'Magnetic Audio Recorder' },
        { url: 'https://media.istockphoto.com/id/946243928/photo/micro-hi-fi-stereo-system-mockup-network-receiver-cd-and-mp3-player.jpg?b=1&s=612x612&w=0&k=20&c=y2cmqb7NhMlee1WLHLcGJeSQSoJJyOun0LVY6gTZVm0=', title: 'HiFi Speaker System', description: 'High-fidelity audio speaker setup' },
        { url: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800', title: 'Cassette Tapes', description: 'Vintage cassette tape collection' },
        { url: 'https://images.pexels.com/photos/8164853/pexels-photo-8164853.jpeg', title: 'VHS Cassette Tapes', description: 'Video Home System video tape' }
    ];

    const carouselImages = [
        { url: 'https://media.istockphoto.com/id/1200991959/photo/edison-fireside-phonograph.jpg?b=1&s=612x612&w=0&k=20&c=QXM9O9eXOupXTvMXFL_UG28p7U_Q5zRAFfr0ly8u61s=', title: 'Phonograph Era', description: '1877 - Edison invented the first sound recording device' },
        { url: 'https://images.pexels.com/photos/145707/pexels-photo-145707.jpeg', title: 'Vinyl Records', description: '1948 - LP records became the music standard for decades' },
        { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200', title: 'Digital Audio', description: '1982 - CDs and MP3s revolutionized music quality' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200', title: 'Home Video', description: '1976 - VHS brought movies to home entertainment' },
        { url: 'https://i.ebayimg.com/images/g/GzUAAeSwBhVoks9U/s-l1600.jpg', title: 'Laser Disc', description: 'Large video optical disc format' },
        { url: 'https://images.pexels.com/photos/8382288/pexels-photo-8382288.jpeg', title: 'Reel To Reel Tape Recorder', description: 'Audio Magnetic Tape Machine.' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200', title: 'MP3 player', description: 'Improved video quality and storage capacity over VHS.' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200', title: 'Streaming Era', description: '2007 - Spotify, Apple Music, and on-demand audio' }
    ];

    const timelineEvents = [
        {
            year: '1877',
            title: 'Phonograph',
            description: 'Edison invented the phonograph, the first device to record and play back sound.',
            videoURL: 'https://www.youtube.com/watch?v=5Pl2rsLhhwQ'
        },
        {
            year: '1948',
            title: 'Vinyl Records',
            description: 'Long-playing vinyl records became the standard for music distribution.',
            videoURL: 'https://www.youtube.com/watch?v=bwVAsT0C274'
        },
        {
            year: '1963',
            title: 'Cassette Tape',
            description: 'Compact cassettes made audio recording and playback portable.',
            videoURL: 'https://www.youtube.com/watch?v=jVoSQp2yUo4'
        },
        {
            year: '1982',
            title: 'Compact Disc',
            description: 'CDs brought digital audio quality to consumers.',
            videoURL: 'https://www.youtube.com/watch?v=O6vM96uL4vA'
        },
        {
            year: '1987',
            title: 'DAT (Digital Audio Tape)',
            description: 'Sony introduces professional digital audio recording format.',
            videoURL: 'https://www.youtube.com/watch?v=9_HIdB7tTQE'
        },
        {
            year: '1995',
            title: 'DVD',
            description: 'Digital Versatile Disc revolutionized home video with superior quality.',
            videoURL: 'https://www.youtube.com/watch?v=n9HIsB4sKvg'
        },
        {
            year: '2006',
            title: 'Blu-ray',
            description: 'High-definition optical disc format for HD video content.',
            videoURL: 'https://www.youtube.com/watch?v=0_u_mIosDqE'
        },
        {
            year: '2007-Present',
            title: 'Streaming Era',
            description: 'Digital streaming replaced physical media for music and video consumption.',
            videoURL: 'https://www.youtube.com/watch?v=q69H-l_h8-0'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Audio & Video"
                description="Explore audio and video technology from phonographs to streaming services"
                keywords="audio history, video history, phonograph, vinyl, cassette, CD, DVD, Blu-ray, streaming"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Audio & Video Technology</Title>
                <Subtitle>
                    From mechanical phonographs to digital streaming, the evolution of how we
                    record, store, and enjoy audio and video content.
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
                    title="Phonograph"
                    year="1877"
                    description="First device capable of recording and reproducing sound using cylindrical records."
                    inventor="Thomas Edison"
                    videoURL="https://www.youtube.com/watch?v=5Pl2rsLhhwQ"
                />

                <TechnologyCard
                    title="Vinyl Records"
                    year="1948"
                    description="Long-playing records that became the dominant music format for decades."
                    inventor="Columbia Records"
                />

                <TechnologyCard
                    title="Cassette Tape"
                    year="1963"
                    description="Compact magnetic tape format that made audio portable and recordable."
                    inventor="Philips"
                />

                <TechnologyCard
                    title="VHS"
                    year="1976"
                    description="Video Home System brought movies and TV recording to homes worldwide."
                    inventor="JVC"
                />

                <TechnologyCard
                    title="Compact Disc"
                    year="1982"
                    description="Digital optical disc offering superior sound quality and durability."
                    inventor="Sony and Philips"
                />

                <TechnologyCard
                    title="MP3"
                    year="1990s"
                    description="Digital audio compression enabled music sharing and portable players."
                    inventor="Fraunhofer Society"
                />

                <TechnologyCard
                    title="DAT (Digital Audio Tape)"
                    year="1987"
                    description="Professional digital recording format with CD-quality audio on magnetic tape."
                    inventor="Sony"
                />

                <TechnologyCard
                    title="Streaming Services"
                    year="2007-Present"
                    description="Spotify, Netflix, and YouTube transformed media consumption to on-demand streaming."
                    inventor="Various tech companies"
                    videoURL="https://www.youtube.com/watch?v=q69H-l_h8-0"
                />
            </Grid>

            <YouTubeEmbed
                videoId="5Pl2rsLhhwQ"
                title="Audio & Video"
            />

            <Timeline events={timelineEvents} title="Audio & Video Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Audio & Video"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Audio & Video"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default AudioVideo;
