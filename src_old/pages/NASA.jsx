import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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

const SectionTitle = styled.h2`
    font-size: 1.5rem;
    margin: 2rem 0 1rem;
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

const FacilityGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
`;

const FacilityCard = styled(Link)`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    text-decoration: none;
    transition: all 0.3s;
    box-shadow: ${({ theme }) => theme.shadows.sm};
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: ${({ theme }) => theme.shadows.lg};
    }
`;

const FacilityIcon = styled.span`
    font-size: 3rem;
    margin-bottom: 0.75rem;
`;

const FacilityName = styled.h3`
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
`;

const FacilityLocation = styled.span`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
`;

const FacilityDesc = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: center;
    margin-top: 0.5rem;
`;

const NASA = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Earth from Space', description: 'NASA satellite view' },
        { url: 'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=800', title: 'Rocket Launch', description: 'Powerful liftoff' },
        { url: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=800', title: 'Astronaut', description: 'Spacewalk mission' },
        { url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800', title: 'Moon Landing', description: 'Historic achievement' },
        { url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=800', title: 'Mars Rover', description: 'Exploring the red planet' },
        { url: 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=800', title: 'Space Station', description: 'ISS in orbit' },
        { url: 'https://images.unsplash.com/photo-1460186136353-977e9d6085a1?w=800', title: 'Hubble Telescope', description: 'Deep space imaging' },
        { url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800', title: 'Launch Pad', description: 'Kennedy Space Center' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'NASA: Exploring the Universe', description: 'America\'s space agency since 1958' },
        { url: 'https://images.unsplash.com/photo-1457364887197-9150188c107b?w=1200', title: 'Rocket Technology', description: 'From Mercury to Artemis missions' },
        { url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1200', title: 'Moon Exploration', description: 'Apollo missions and beyond' },
        { url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=1200', title: 'Mars Missions', description: 'Rovers exploring the red planet' }
    ];

    const timelineEvents = [
        { year: '1958', title: 'NASA Founded', description: 'National Aeronautics and Space Administration established.' },
        { year: '1961', title: 'First American in Space', description: 'Alan Shepard completes suborbital flight.' },
        { year: '1962', title: 'John Glenn Orbits Earth', description: 'First American to orbit Earth.' },
        { year: '1969', title: 'Moon Landing', description: 'Apollo 11: Neil Armstrong walks on the Moon.' },
        { year: '1971', title: 'Mars Exploration Begins', description: 'Mariner 9 orbits Mars.' },
        { year: '1972', title: 'Apollo 17', description: 'Last crewed Moon mission of Apollo program.' },
        { year: '1981', title: 'Space Shuttle Era', description: 'Columbia launches, beginning reusable spacecraft era.' },
        { year: '1990', title: 'Hubble Telescope', description: 'Revolutionary space telescope deployed.' },
        { year: '1998', title: 'ISS Construction', description: 'International Space Station assembly begins.' },
        { year: '2004', title: 'Mars Rovers', description: 'Spirit and Opportunity land on Mars.' },
        { year: '2012', title: 'Curiosity Rover', description: 'Advanced Mars Science Laboratory lands.' },
        { year: '2020', title: 'Perseverance & Ingenuity', description: 'Mars rover with first helicopter on another planet.' },
        { year: '2022', title: 'Artemis I', description: 'Uncrewed mission around the Moon begins return program.' },
        { year: 'Present', title: 'Artemis Program', description: 'Preparing to return humans to the Moon.' }
    ];

    const launchFacilities = [
        { name: 'Vandenberg Space Force Base', location: 'California', path: '/category/vandenberg', icon: '🛸', desc: 'West coast launch site for polar orbit missions' },
        { name: 'Cape Canaveral', location: 'Florida', path: '/category/cape-canaveral', icon: '🏝️', desc: 'Historic launch complex since 1950' },
        { name: 'Texas Launch Site', location: 'Boca Chica, Texas', path: '/category/texas-launch', icon: '🤠', desc: 'SpaceX Starbase and testing facility' },
        { name: 'Space Mission Headquarters', location: 'Houston, Texas', path: '/category/mission-headquarters', icon: '🏢', desc: 'Johnson Space Center - Mission Control' }
    ];

    const spaceMissions = [
        { name: 'Moon Space Missions', location: 'Apollo & Artemis', path: '/category/moon-missions', icon: '🌙', desc: 'Lunar exploration from 1969 to present' },
        { name: 'The Planets', location: 'Solar System', path: '/category/planets', icon: '🪐', desc: 'Eight planets orbiting our Sun' },
        { name: 'The Earth', location: 'Our Home', path: '/category/earth', icon: '🌍', desc: 'Third planet from the Sun, our home' },
        { name: 'The Sun', location: 'Our Star', path: '/category/sun', icon: '☀️', desc: 'The star at the center of our solar system' },
        { name: 'Energy', location: 'Power & Physics', path: '/category/energy', icon: '⚡', desc: 'Forms of energy and power generation' },
        { name: 'Water and Steam', location: 'H₂O States', path: '/category/water-steam', icon: '💧', desc: 'Water cycle and steam power' }
    ];

    return (
        <PageContainer>
            <SEO
                title="NASA"
                description="Explore NASA - America's space agency, launch facilities, missions, and space exploration history"
                keywords="NASA, space exploration, Cape Canaveral, Vandenberg, Moon missions, Mars, astronauts"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚀 NASA</Title>
                <Subtitle>The National Aeronautics and Space Administration leads America's space exploration, scientific discovery, and aeronautics research since 1958.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>🚀 Launch Facilities</SectionTitle>
            <FacilityGrid>
                {launchFacilities.map((facility) => (
                    <FacilityCard key={facility.name} to={facility.path}>
                        <FacilityIcon>{facility.icon}</FacilityIcon>
                        <FacilityName>{facility.name}</FacilityName>
                        <FacilityLocation>{facility.location}</FacilityLocation>
                        <FacilityDesc>{facility.desc}</FacilityDesc>
                    </FacilityCard>
                ))}
            </FacilityGrid>

            <SectionTitle>🌙 Space Missions</SectionTitle>
            <FacilityGrid>
                {spaceMissions.map((mission) => (
                    <FacilityCard key={mission.name} to={mission.path}>
                        <FacilityIcon>{mission.icon}</FacilityIcon>
                        <FacilityName>{mission.name}</FacilityName>
                        <FacilityLocation>{mission.location}</FacilityLocation>
                        <FacilityDesc>{mission.desc}</FacilityDesc>
                    </FacilityCard>
                ))}
            </FacilityGrid>

            <SectionTitle>📊 Quick Overview</SectionTitle>
            <Grid>
                <TechnologyCard title="Space Shuttle Program" year="1981-2011" description="135 missions over 30 years, reusable spacecraft that built the ISS." inventor="NASA" />
                <TechnologyCard title="International Space Station" year="1998-Present" description="Largest structure in space, continuous habitation since 2000." inventor="NASA & Partners" />
                <TechnologyCard title="Mars Exploration" year="1997-Present" description="Multiple rovers exploring Mars: Sojourner, Spirit, Opportunity, Curiosity, Perseverance." inventor="NASA JPL" />
                <TechnologyCard title="Hubble Space Telescope" year="1990-Present" description="Revolutionary space telescope capturing the universe's wonders." inventor="NASA & ESA" />
                <TechnologyCard title="James Webb Telescope" year="2021-Present" description="Most powerful space telescope, observing the earliest galaxies." inventor="NASA, ESA, CSA" />
                <TechnologyCard title="Artemis Program" year="2022-Future" description="Returning humans to the Moon and preparing for Mars exploration." inventor="NASA" />
            </Grid>

            <YouTubeEmbed videoId="a97JinhUYbU" title="NASA" />
            <Timeline events={timelineEvents} title="NASA Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="NASA" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="NASA" images={carouselImages} />
        </PageContainer>
    );
};

export default NASA;
