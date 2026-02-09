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

const CommercialVehicles = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=800', title: 'Semi Truck', description: 'Long-haul freight transport' },
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800', title: 'City Bus', description: 'Public transit vehicle' },
        { url: 'https://images.pexels.com/photos/6169002/pexels-photo-6169002.jpeg', title: 'Delivery Van', description: 'Package delivery vehicle' },
        { url: 'https://images.pexels.com/photos/9143465/pexels-photo-9143465.jpeg', title: 'RV Camper', description: 'Recreational vehicle' },
        { url: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800', title: 'Moving Truck', description: 'Cargo transport' },
        { url: 'https://images.pexels.com/photos/4543110/pexels-photo-4543110.jpeg', title: 'School Bus', description: 'Student transportation' },
        { url: 'https://images.pexels.com/photos/188679/pexels-photo-188679.jpeg', title: 'Dump Truck', description: 'Construction vehicle' },
        { url: 'https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg', title: 'Cargo Container', description: 'Shipping logistics' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1200', title: 'Tour Bus', description: 'Touring bus' },
        { url: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200', title: 'Trucking Industry', description: '1920s - Trucks replace horse-drawn wagons' },
        { url: 'https://images.pexels.com/photos/31168920/pexels-photo-31168920.jpeg', title: 'Delivery Revolution', description: '1907-1973 - UPS and FedEx transform logistics' },
        { url: 'https://images.pexels.com/photos/1906155/pexels-photo-1906155.jpeg', title: 'RV Lifestyle', description: '1960s - Recreational vehicles enable mobile living' },
        { url: 'https://media.istockphoto.com/id/1347316073/photo/a-fleet-of-electric-yellow-delivery-vans-are-parking-in-front-of-green-trees.jpg?b=1&s=612x612&w=0&k=20&c=91xmnEUA96woLBbVlbPS5hvHns5kQHFk7r_cOvvWLgg=', title: 'Electric Future', description: 'Present - Electric trucks and autonomous delivery' }
    ];

    const timelineEvents = [
        { year: '1895', title: 'First Motor Bus', description: 'Karl Benz creates first motorized bus.' },
        { year: '1907', title: 'UPS Founded', description: 'United Parcel Service begins operations.' },
        { year: '1920s', title: 'Commercial Trucks', description: 'Trucks replace horse-drawn wagons.' },
        { year: '1973', title: 'FedEx Overnight', description: 'Federal Express launches overnight delivery.' },
        { year: '2010s', title: 'Electric Buses', description: 'Cities adopt electric public transit.' },
        { year: '2024', title: 'Autonomous Delivery', description: 'Self-driving trucks begin operations.' }
    ];

    return (
        <PageContainer>
            <SEO title="Commercial Vehicles" description="Evolution of buses, trucks, vans, RVs, and commercial transportation" keywords="buses, trucks, vans, RVs, commercial vehicles" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Commercial Vehicles & Transport</Title>
                <Subtitle>From horse-drawn wagons to electric semi-trucks, commercial vehicles have powered commerce and transportation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Motor Bus" year="1895" description="First motorized bus for public transportation." inventor="Karl Benz" />
                <TechnologyCard title="Delivery Trucks" year="1920s" description="Commercial trucks transformed freight delivery." inventor="Various" />
                <TechnologyCard title="Semi-Trucks" year="1950s" description="Tractor-trailers for long-haul freight." inventor="Various" />
                <TechnologyCard title="UPS" year="1907-Present" description="Pioneered package delivery with iconic brown trucks." inventor="James E. Casey" />
                <TechnologyCard title="FedEx" year="1973-Present" description="Revolutionized overnight delivery." inventor="Frederick W. Smith" />
                <TechnologyCard title="RVs" year="1960s" description="Recreational vehicles for mobile living." inventor="Winnebago" />
                <TechnologyCard title="Electric Trucks" year="2020s" description="Electric delivery for sustainable freight." inventor="Tesla, Rivian" />
            </Grid>

            <YouTubeEmbed videoId="FaLCQo8NJFA" title="Commercial Vehicles" />
            <Timeline events={timelineEvents} title="Commercial Vehicle Evolution" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Commercial Vehicles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Commercial Vehicles" images={carouselImages} />
        </PageContainer>
    );
};

export default CommercialVehicles;
