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

const SubCatGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
`;

const SubCatCard = styled(Link)`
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

const SubCatIcon = styled.span`
    font-size: 3rem;
    margin-bottom: 0.75rem;
`;

const SubCatName = styled.h3`
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
`;

const SubCatDesc = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: center;
    margin-top: 0.5rem;
`;

const TheEarth = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Earth from Space', description: 'Blue marble view' },
        { url: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800', title: 'Mountains', description: 'Majestic peaks' },
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', title: 'Ocean Beach', description: 'Coastal beauty' },
        { url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800', title: 'Forest', description: 'Green canopy' },
        { url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800', title: 'Desert', description: 'Arid landscape' },
        { url: 'https://images.unsplash.com/photo-1454982523318-4b6f2f9eb76f?w=800', title: 'Aurora', description: 'Northern lights' },
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', title: 'Valley', description: 'Lush greenery' },
        { url: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800', title: 'Volcano', description: 'Geological power' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'Our Home Planet', description: 'The only world known to harbor life' },
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', title: 'The Oceans', description: '71% of Earth\'s surface is water' },
        { url: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=1200', title: 'The Land', description: 'Continents and landscapes' },
        { url: 'https://images.unsplash.com/photo-1454982523318-4b6f2f9eb76f?w=1200', title: 'The Atmosphere', description: 'Protective blanket of gases' }
    ];

    const timelineEvents = [
        { year: '4.5 Billion Years Ago', title: 'Formation of Earth', description: 'Earth forms from the accretion of dust and gas in the solar nebula.' },
        { year: '3.5 Billion Years Ago', title: 'First Life', description: 'Earliest evidence of life (microbial) appears.' },
        { year: '2.4 Billion Years Ago', title: 'Great Oxidation Event', description: 'Oxygen accumulates in the atmosphere, enabling complex life.' },
        { year: '540 Million Years Ago', title: 'Cambrian Explosion', description: 'Rapid diversification of complex life forms.' },
        { year: '66 Million Years Ago', title: 'Dinosaur Extinction', description: 'Asteroid impact ends the age of dinosaurs.' },
        { year: '200,000 Years Ago', title: 'Homo Sapiens', description: 'Anatomically modern humans evolve in Africa.' }
    ];

    const subCategories = [
        { name: 'The Ocean', path: '/category/ocean', icon: '🌊', desc: 'Vast bodies of saltwater covering 71% of Earth' },
        { name: 'The Planets', path: '/category/planets', icon: '🪐', desc: 'Eight planets orbiting our Sun in the solar system' },
        { name: 'The Sun', path: '/category/sun', icon: '☀️', desc: 'The star at the center of our solar system' },
        { name: 'Energy', path: '/category/energy', icon: '⚡', desc: 'Forms of energy and power generation' },
        { name: 'Water and Steam', path: '/category/water-steam', icon: '💧', desc: 'Water cycle and the power of steam' }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Earth"
                description="Explore our home planet - geology, atmosphere, oceans, and the systems that support life."
                keywords="earth, geology, atmosphere, climate, life, oceans, planets"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🌍 The Earth</Title>
                <Subtitle>The third planet from the Sun and the only astronomical object known to harbor life. Our home in the vastness of space.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>🌐 Related Topics</SectionTitle>
            <SubCatGrid>
                {subCategories.map((cat) => (
                    <SubCatCard key={cat.name} to={cat.path}>
                        <SubCatIcon>{cat.icon}</SubCatIcon>
                        <SubCatName>{cat.name}</SubCatName>
                        <SubCatDesc>{cat.desc}</SubCatDesc>
                    </SubCatCard>
                ))}
            </SubCatGrid>

            <SectionTitle>📊 Earth Systems</SectionTitle>
            <Grid>
                <TechnologyCard title="Plate Tectonics" year="Theory est. 1960s" description="The scientific theory describing the large-scale motion of Earth's lithospheric plates." inventor="Alfred Wegener" />
                <TechnologyCard title="Atmosphere" year="4.5 Billion Years" description="The layer of gases surrounding Earth, retained by gravity, that protects life." inventor="Nature" />
                <TechnologyCard title="Biosphere" year="3.5 Billion Years" description="The global ecological system integrating all living beings and their relationships." inventor="Nature" />
                <TechnologyCard title="Hydrosphere" year="4.4 Billion Years" description="All of Earth's water - oceans, rivers, lakes, groundwater, and ice." inventor="Nature" />
                <TechnologyCard title="Geosphere" year="4.5 Billion Years" description="The solid Earth - crust, mantle, and core comprising our planet's structure." inventor="Nature" />
                <TechnologyCard title="Magnetosphere" year="4 Billion Years" description="Earth's magnetic field that protects us from solar radiation and cosmic rays." inventor="Nature" />
            </Grid>

            <YouTubeEmbed videoId="HCDVN7QKq9E" title="Earth 101" />
            <Timeline events={timelineEvents} title="Earth's History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="The Earth" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="The Earth" images={carouselImages} />
        </PageContainer>
    );
};

export default TheEarth;
