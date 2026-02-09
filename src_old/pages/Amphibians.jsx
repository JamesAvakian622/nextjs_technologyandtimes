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

const Amphibians = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/35231498/pexels-photo-35231498.jpeg', title: 'Tree Frog', description: 'Colorful rainforest dweller' },
        { url: 'https://images.pexels.com/photos/4102897/pexels-photo-4102897.jpeg', title: 'Salamander', description: 'Moist-skinned amphibian' },
        { url: 'https://images.pexels.com/photos/3180755/pexels-photo-3180755.jpeg', title: 'Poison Dart Frog', description: 'Toxic and colorful' },
        { url: 'https://images.pexels.com/photos/34023332/pexels-photo-34023332.jpeg', title: 'Bullfrog', description: 'Large North American frog' },
        { url: 'https://images.pexels.com/photos/18145368/pexels-photo-18145368.jpeg', title: 'Axolotl', description: 'Mexican walking fish' },
        { url: 'https://images.pexels.com/photos/70083/frog-macro-amphibian-green-70083.jpeg', title: 'Toad', description: 'Warty land dweller' },
        { url: 'https://images.pexels.com/photos/23408580/pexels-photo-23408580.jpeg', title: 'Red-Eyed Tree Frog', description: 'Icon of the rainforest' },
        { url: 'https://images.pexels.com/photos/7674470/pexels-photo-7674470.jpeg', title: 'Newt', description: 'Aquatic salamander' },
        { url: 'https://images.pexels.com/photos/76957/tree-frog-frog-red-eyed-amphibian-76957.jpeg', title: 'Frog on Leaf', description: 'Tropical species' },
        { url: 'https://images.pexels.com/photos/3258237/pexels-photo-3258237.jpeg', title: 'Green Frog', description: 'Common pond frog' },
        { url: 'https://images.pexels.com/photos/4102897/pexels-photo-4102897.jpeg', title: 'Fire Salamander', description: 'Black and yellow' },
        { url: 'https://images.pexels.com/photos/4485012/pexels-photo-4485012.jpeg', title: 'Tadpoles', description: 'Frog larvae stage' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=1200', title: 'First Tetrapods', description: '370 million years ago - Fish evolve legs, leave water' },
        { url: 'https://images.pexels.com/photos/11653954/pexels-photo-11653954.jpeg', title: 'Carboniferous Period', description: '350 MYA - Giant amphibians dominate swamps' },
        { url: 'https://images.pexels.com/photos/16673609/pexels-photo-16673609.jpeg', title: 'Tropical Diversity', description: 'Poison dart frogs evolve in rainforests' },
        { url: 'https://images.pexels.com/photos/11575310/pexels-photo-11575310.jpeg', title: 'Modern Frogs', description: 'Frogs become most diverse amphibian group' },
        { url: 'https://media.istockphoto.com/id/2152028406/photo/axolotl-aquarium-salamander-nature-tank-stone.jpg?b=1&s=612x612&w=0&k=20&c=-Khm_Q0lCwuRbPXdHiR7UU4KU1Yt6k_r9YE-65Hvzmw=', title: 'Unique Adaptations', description: 'Axolotls retain larval features throughout life' },
        { url: 'https://images.pexels.com/photos/31826530/pexels-photo-31826530.jpeg', title: 'Land Adaptation', description: 'Toads adapt to drier environments' },
        { url: 'https://images.pexels.com/photos/23645284/pexels-photo-23645284.jpeg', title: 'Rainforest Icons', description: 'Red-eyed tree frogs symbolize biodiversity' },
        { url: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?w=1200', title: 'Indicator Species', description: 'Today - 8,000+ species, sensitive to environment' }
    ];

    const timelineEvents = [
        { year: '370 MYA', title: 'First Tetrapods', description: 'Tiktaalik and relatives leave water for land.' },
        { year: '350 MYA', title: 'Giant Amphibians', description: 'Carboniferous swamps host 2-meter amphibians.' },
        { year: '300 MYA', title: 'Reptiles Diverge', description: 'Amniotes split from amphibian ancestors.' },
        { year: '250 MYA', title: 'Mass Extinction', description: 'Permian extinction, amphibians survive.' },
        { year: '200 MYA', title: 'Modern Orders', description: 'Frogs, salamanders, caecilians diverge.' },
        { year: '1990s', title: 'Amphibian Crisis', description: 'Chytrid fungus causes global decline.' },
        { year: 'Present', title: 'Indicator Species', description: '8,000+ species, sensitive to environmental changes.' }
    ];

    return (
        <PageContainer>
            <SEO title="Amphibians" description="Cold-blooded vertebrates that live in water and on land" keywords="amphibians, frogs, salamanders, newts, toads, cold-blooded" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐸 Amphibians</Title>
                <Subtitle>Cold-blooded vertebrates that live both in water and on land with moist skin. Amphibians are sensitive to environmental changes, making them important indicator species for ecosystem health.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Tree Frogs" year="Hylidae" description="Climbing frogs with toe pads, found in rainforests." inventor="Worldwide" />
                <TechnologyCard title="Poison Dart Frogs" year="Dendrobatidae" description="Brightly colored toxic frogs used for hunting darts." inventor="Central/South America" />
                <TechnologyCard title="Bullfrogs" year="Lithobates" description="Large North American frogs with deep calls." inventor="North America" />
                <TechnologyCard title="Toads" year="Bufonidae" description="Warty-skinned amphibians adapted to drier habitats." inventor="Worldwide" />
                <TechnologyCard title="Salamanders" year="Caudata" description="Lizard-like amphibians with tails throughout life." inventor="Northern Hemisphere" />
                <TechnologyCard title="Newts" year="Pleurodelinae" description="Aquatic salamanders common in ponds and streams." inventor="Europe/Asia/N.America" />
                <TechnologyCard title="Axolotl" year="Ambystoma mexicanum" description="Mexican 'walking fish' that retains larval features." inventor="Mexico" />
                <TechnologyCard title="Caecilians" year="Gymnophiona" description="Legless burrowing amphibians resembling worms." inventor="Tropics" />
                <TechnologyCard title="Fire Salamander" year="Salamandra" description="Black and yellow European salamander with toxins." inventor="Europe" />
                <TechnologyCard title="Giant Salamander" year="Andrias" description="Largest amphibian, up to 6 feet long." inventor="China/Japan" />
                <TechnologyCard title="Glass Frogs" year="Centrolenidae" description="Transparent-skinned frogs showing internal organs." inventor="Americas" />
                <TechnologyCard title="Goliath Frog" year="Conraua goliath" description="Largest frog species, up to 7 lbs." inventor="Africa" />
            </Grid>
            <YouTubeEmbed videoId="4YzEyB9dVaI" title="Amphibians" />
            <Timeline events={timelineEvents} title="Amphibian Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Amphibians" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Amphibians" images={carouselImages} />
        </PageContainer>
    );
};

export default Amphibians;
