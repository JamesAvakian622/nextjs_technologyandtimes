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

const MicroMobility = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/221299/pexels-photo-221299.jpeg', title: 'Vespa Scooter', description: 'Classic Italian motor scooter' },
        { url: 'https://images.pexels.com/photos/1379374/pexels-photo-1379374.jpeg', title: 'Electric Scooter', description: 'Modern e-scooter for urban travel' },
        { url: 'https://images.pexels.com/photos/4413302/pexels-photo-4413302.jpeg', title: 'Kick Scooter', description: 'Foldable personal transport' },
        { url: 'https://images.pexels.com/photos/18075139/pexels-photo-18075139.jpeg', title: 'Shared Scooters', description: 'Rental e-scooters in city' },
        { url: 'https://images.pexels.com/photos/13738405/pexels-photo-13738405.jpeg', title: 'E-Bike', description: 'Electric bicycle for commuting' },
        { url: 'https://images.pexels.com/photos/35263467/pexels-photo-35263467.jpeg', title: 'Urban Transport', description: 'City micro-mobility' },
        { url: 'https://images.pexels.com/photos/159192/vespa-roller-motor-scooter-cult-159192.jpeg', title: 'Scooter Rider', description: 'Personal transportation' },
        { url: 'https://images.pexels.com/photos/35290205/pexels-photo-35290205.jpeg', title: 'City Commute', description: 'Last-mile mobility' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200', title: 'Motor Scooter Era', description: '1915 - First motorized scooters appear' },
        { url: 'https://images.pexels.com/photos/159192/vespa-roller-motor-scooter-cult-159192.jpeg', title: 'Vespa Icon', description: '1946 - Italian scooter becomes cultural symbol' },
        { url: 'https://images.pexels.com/photos/4413303/pexels-photo-4413303.jpeg', title: 'Kick Scooter Boom', description: '1990s - Razor popularizes foldable scooters' },
        { url: 'https://images.pexels.com/photos/4604709/pexels-photo-4604709.jpeg', title: 'Electric Revolution', description: '2010s - Battery-powered e-scooters emerge' },
    ];

    const timelineEvents = [
        { year: '1915', title: 'Motor Scooter', description: 'First motorized scooters for urban transportation.' },
        { year: '1946', title: 'Vespa', description: 'Iconic Italian scooter becomes design classic.' },
        { year: '1990s', title: 'Kick Scooter', description: 'Razor popularizes foldable aluminum scooters.' },
        { year: '2001', title: 'Segway', description: 'Self-balancing personal transporter debuts.' },
        { year: '2017', title: 'Shared E-Scooters', description: 'Dockless scooter sharing launches.' },
        { year: '2024', title: 'Ecosystem', description: 'Integrated micro-mobility in urban transport.' }
    ];

    return (
        <PageContainer>
            <SEO title="Scooters & Micro-Mobility" description="Evolution of scooters from Vespa to electric sharing services" keywords="scooters, electric scooters, micro-mobility, Vespa, e-scooters" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Scooters & Micro-Mobility</Title>
                <Subtitle>From classic Vespas to shared electric scooters, micro-mobility provides flexible, sustainable urban transportation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Motor Scooter" year="1915" description="Early motorized scooters for affordable transport." inventor="Various" />
                <TechnologyCard title="Vespa" year="1946" description="Iconic Italian scooter, cultural phenomenon." inventor="Piaggio" />
                <TechnologyCard title="Kick Scooter" year="1990s" description="Foldable aluminum scooters for short trips." inventor="Razor" />
                <TechnologyCard title="Segway" year="2001" description="Self-balancing personal transporter." inventor="Dean Kamen" />
                <TechnologyCard title="Electric Scooters" year="2010s" description="Battery-powered for last-mile transport." inventor="Various" />
                <TechnologyCard title="Shared E-Scooters" year="2017" description="Dockless scooter sharing in cities." inventor="Bird, Lime" />
            </Grid>

            <YouTubeEmbed videoId="EQwDV2VJEL4" title="Micromobility" />
            <Timeline events={timelineEvents} title="Micro-Mobility Evolution" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Scooters & Micro-Mobility" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Scooters & Micro-Mobility" images={carouselImages} />
        </PageContainer>
    );
};

export default MicroMobility;
