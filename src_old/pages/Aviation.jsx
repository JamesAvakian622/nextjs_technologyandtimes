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
  max-width: 800px;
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

const Aviation = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800', title: 'Commercial Jet', description: 'Modern passenger aircraft' },
        { url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800', title: 'Private Aviation', description: 'Small aircraft at sunset' },
        { url: 'https://media.istockphoto.com/id/174905087/photo/closeup-of-flying-red-helicopter-in-contrast-with-blue-sky.jpg?b=1&s=612x612&w=0&k=20&c=EsebymcgxU3O2MUjVr-tRBjompHaoRf_olZpGV_dG2Y=', title: 'Helicopter', description: 'Helicopter over city' },
        { url: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800', title: 'Vintage Plane', description: 'Classic propeller aircraft' },
        { url: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=800', title: 'Cockpit View', description: 'Pilot perspective' },
        { url: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800', title: 'Airport Operations', description: 'Aircraft on runway' },
        { url: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=800', title: 'Fighter Jet', description: 'Military aviation' },
        { url: 'https://media.istockphoto.com/id/589428108/photo/air-rescue-service.jpg?b=1&s=612x612&w=0&k=20&c=OJcj7FcMqwL3EiHRFAHfAavWe6ICf8r50x5Pbond89Q=', title: 'Rescue Helicopter', description: 'Search and rescue' },
        { url: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=800', title: 'Boeing 747', description: 'Jumbo jet icon' },
        { url: 'https://images.pexels.com/photos/31623616/pexels-photo-31623616.jpeg', title: 'Airbus A380', description: 'Double-decker aircraft' },
        { url: 'https://images.pexels.com/photos/129627/pexels-photo-129627.jpeg', title: 'Air Show', description: 'Aerobatic display' },
        { url: 'https://media.istockphoto.com/id/1401444200/photo/drone-white-color-flying-close-up.jpg?b=1&s=612x612&w=0&k=20&c=N97RIL_3HKljHRSMG_xISgYPUYyAcoh9Pc-c_2NVk-w=', title: 'Drone', description: 'UAV technology' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1200', title: 'Modern Plain', description: 'Regular avaition' },
        { url: 'https://media.istockphoto.com/id/116062792/photo/wwii-bomber-b25-mitchell-flying.jpg?b=1&s=612x612&w=0&k=20&c=uEL3VbI6uCKvTioP4_L6-1dmY628I53dgpred9y6-8g=', title: 'Golden Age', description: '1920s-30s - Aviation pioneers push boundaries' },
        { url: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200', title: 'Private Jet', description: '1939 - Sikorsky creates practical helicopter' },
        { url: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200', title: 'Jet Age', description: '1952 - Commercial jet airliners begin service' },
        { url: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=1200', title: 'Jumbo Jets', description: '1970 - Boeing 747 democratizes air travel' },
        { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200', title: 'Modern Aviation', description: '2000s - Fuel-efficient wide-body jets' },
        { url: 'https://images.pexels.com/photos/2868251/pexels-photo-2868251.jpeg', title: 'Electric Future', description: 'Present - eVTOL and sustainable aviation' }
    ];

    const timelineEvents = [
        {
            year: '1903',
            title: 'First Powered Flight',
            description: 'Wright Brothers achieved the first controlled, sustained flight of a powered aircraft.'
        },
        {
            year: '1939',
            title: 'First Helicopter',
            description: 'Igor Sikorsky developed the first practical helicopter with single main rotor.'
        },
        {
            year: '1952',
            title: 'Jet Airliners',
            description: 'De Havilland Comet became the first commercial jet airliner, revolutionizing air travel.'
        },
        {
            year: '1970',
            title: 'Boeing 747 Jumbo Jet',
            description: 'Wide-body aircraft made international air travel accessible to millions.'
        },
        {
            year: '2010s',
            title: 'Electric Aircraft',
            description: 'Small electric planes demonstrate feasibility of battery-powered flight.'
        },
        {
            year: '2020s',
            title: 'eVTOL Air Taxis',
            description: 'Electric vertical takeoff and landing aircraft for urban air mobility.'
        },
        {
            year: '2024',
            title: 'Sustainable Aviation',
            description: 'Development of hydrogen and electric-powered aircraft for zero-emission flight.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Aviation & Helicopters"
                description="Explore the evolution of aircraft and helicopters from Wright Brothers to electric air taxis"
                keywords="aviation history, helicopters, airplanes, Wright Brothers, electric aircraft, eVTOL"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Aviation & Helicopters</Title>
                <Subtitle>
                    From the first powered flight to electric air taxis, aviation has shrunk
                    the world and revolutionized transportation.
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
                    title="Wright Flyer"
                    year="1903"
                    description="First successful powered, heavier-than-air aircraft with controlled flight."
                    inventor="Wright Brothers"
                />

                <TechnologyCard
                    title="Commercial Aviation"
                    year="1920s-1930s"
                    description="Airlines begin regular passenger service, making air travel accessible."
                    inventor="Various airlines"
                />

                <TechnologyCard
                    title="Helicopter"
                    year="1939"
                    description="First practical helicopter with single main rotor and tail rotor design."
                    inventor="Igor Sikorsky"
                />

                <TechnologyCard
                    title="Jet Airliners"
                    year="1950s"
                    description="Jet engines revolutionized commercial aviation with speed and efficiency."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="Boeing 747"
                    year="1970"
                    description="Iconic jumbo jet that democratized international air travel."
                    inventor="Boeing"
                />

                <TechnologyCard
                    title="Electric Aircraft"
                    year="2010s-2020s"
                    description="Battery and hydrogen-powered planes for sustainable aviation."
                    inventor="Various companies"
                />

                <TechnologyCard
                    title="eVTOL Air Taxis"
                    year="2024"
                    description="Electric vertical takeoff aircraft for urban air mobility and short flights."
                    inventor="Joby, Lilium, and others"
                />
            </Grid>

            <YouTubeEmbed
                videoId="VAd3z06N_mE"
                title="Aviation"
            />

            <Timeline events={timelineEvents} title="Aviation Evolution Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Aviation & Helicopters"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Aviation & Helicopters"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Aviation;
