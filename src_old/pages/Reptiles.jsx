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

const Reptiles = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=800', title: 'Crocodile', description: 'Ancient predator' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800', title: 'Sea Turtle', description: 'Ocean traveler' },
        { url: 'https://images.pexels.com/photos/751687/pexels-photo-751687.jpeg', title: 'Iguana', description: 'Tropical lizard' },
        { url: 'https://images.pexels.com/photos/312826/pexels-photo-312826.jpeg', title: 'Chameleon', description: 'Color-changing marvel' },
        { url: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=800', title: 'Python', description: 'Constrictor snake' },
        { url: 'https://images.pexels.com/photos/35231518/pexels-photo-35231518.jpeg', title: 'Gecko', description: 'Wall-climbing lizard' },
        { url: 'https://media.istockphoto.com/id/1171368832/photo/american-alligator-swimming-in-the-spring-swamp.jpg?b=1&s=612x612&w=0&k=20&c=WZV0tYlRiIgBxLRHTDJxUok8qcXHq5BP-QrdWQPGYQg=', title: 'Alligator', description: 'American predator' },
        { url: 'https://images.pexels.com/photos/106690/pexels-photo-106690.jpeg', title: 'Snake', description: 'Slithering reptile' },
        { url: 'https://images.unsplash.com/photo-1508455858334-95337ba25607?w=800', title: 'Tortoise', description: 'Slow and steady' },
        { url: 'https://images.pexels.com/photos/751044/pexels-photo-751044.jpeg', title: 'Lizard', description: 'Basking in the sun' },
        { url: 'https://images.pexels.com/photos/30570507/pexels-photo-30570507.jpeg', title: 'Cobra', description: 'Venomous snake' },
        { url: 'https://images.pexels.com/photos/35204500/pexels-photo-35204500.jpeg', title: 'Monitor Lizard', description: 'Large predatory lizard' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=1200', title: 'First Reptiles', description: '320 million years ago - First amniotes evolve' },
        { url: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200', title: 'Age of Reptiles', description: '252-66 MYA - Dinosaurs rule the Earth' },
        { url: 'https://media.istockphoto.com/id/1390038554/photo/tyrannosaurus-from-the-cretaceous-era-3d-illustration.jpg?b=1&s=612x612&w=0&k=20&c=8HiFUFCT_yzjrm_j5uuL32EVx6lSmjlA4en2-uBxz3Y=', title: 'Dinosaur Era', description: 'Giant reptiles dominate all ecosystems' },
        { url: 'https://images.pexels.com/photos/5776884/pexels-photo-5776884.jpeg', title: 'K-Pg Event', description: '66 MYA - Mass extinction, smaller reptiles survive' },
        { url: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=1200', title: 'Snake Evolution', description: 'Snakes diversify after dinosaur extinction' },
        { url: 'https://images.pexels.com/photos/325946/pexels-photo-325946.jpeg', title: 'Lizard Diversity', description: 'Geckos, iguanas spread worldwide' },
        { url: 'https://images.pexels.com/photos/35016088/pexels-photo-35016088.jpeg', title: 'Ancient Survivors', description: 'Crocodilians unchanged for millions of years' },
        { url: 'https://images.pexels.com/photos/407037/gecko-reptile-terrarium-lizard-407037.jpeg', title: 'Modern Reptiles', description: 'Today - 10,000+ species worldwide' }
    ];

    const timelineEvents = [
        { year: '320 MYA', title: 'First Reptiles', description: 'Amniotes evolve, first true reptiles appear.' },
        { year: '252 MYA', title: 'Permian Extinction', description: 'Great Dying, 90% of species lost.' },
        { year: '230 MYA', title: 'Dinosaurs Emerge', description: 'First dinosaurs evolve from archosaurs.' },
        { year: '200 MYA', title: 'Age of Reptiles', description: 'Dinosaurs dominate land, pterosaurs fly.' },
        { year: '66 MYA', title: 'K-Pg Extinction', description: 'Non-avian dinosaurs extinct, reptiles survive.' },
        { year: '55 MYA', title: 'Modern Snakes', description: 'Snakes diversify after dinosaur extinction.' },
        { year: 'Present', title: 'Reptile Diversity', description: '10,000+ species of snakes, lizards, turtles, crocodilians.' }
    ];

    return (
        <PageContainer>
            <SEO title="Reptiles" description="Cold-blooded vertebrates with scales" keywords="reptiles, snakes, lizards, turtles, crocodiles, cold-blooded" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦎 Reptiles</Title>
                <Subtitle>Cold-blooded vertebrates with scales, most lay eggs and breathe air. Reptiles thrive in warm climates and are ectothermic, regulating body temperature through environment.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Crocodiles" year="Crocodylidae" description="Ancient predators dating back 200 million years." inventor="Tropics" />
                <TechnologyCard title="Alligators" year="Alligatoridae" description="North American apex predators of swamps and rivers." inventor="Americas/China" />
                <TechnologyCard title="Sea Turtles" year="Chelonioidea" description="Ocean-going reptiles that migrate thousands of miles." inventor="Oceans" />
                <TechnologyCard title="Tortoises" year="Testudinidae" description="Land-dwelling turtles, some live 150+ years." inventor="Worldwide" />
                <TechnologyCard title="Komodo Dragons" year="Varanus komodoensis" description="Largest living lizard, up to 10 feet long." inventor="Indonesia" />
                <TechnologyCard title="Chameleons" year="Chamaeleonidae" description="Color-changing lizards with independent eye movement." inventor="Africa/Madagascar" />
                <TechnologyCard title="Iguanas" year="Iguanidae" description="Herbivorous lizards of the Americas." inventor="Americas" />
                <TechnologyCard title="Geckos" year="Gekkonidae" description="Lizards with adhesive toe pads for climbing." inventor="Worldwide" />
                <TechnologyCard title="Pythons" year="Pythonidae" description="Large constrictor snakes, non-venomous." inventor="Africa/Asia/Australia" />
                <TechnologyCard title="Cobras" year="Elapidae" description="Venomous snakes with iconic hood display." inventor="Africa/Asia" />
                <TechnologyCard title="Rattlesnakes" year="Crotalus" description="Venomous pit vipers with warning rattles." inventor="Americas" />
                <TechnologyCard title="Tuataras" year="Sphenodon" description="Living fossils from New Zealand, 200 million year lineage." inventor="New Zealand" />
            </Grid>
            <YouTubeEmbed videoId="9KxuRXvWcCI" title="Reptiles" />
            <Timeline events={timelineEvents} title="Reptile Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Reptiles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Reptiles" images={carouselImages} />
        </PageContainer>
    );
};

export default Reptiles;
