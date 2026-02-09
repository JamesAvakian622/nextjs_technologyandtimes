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

const Fish = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=800', title: 'Clownfish', description: 'Finding Nemo star' },
        { url: '/manta_ray.png', title: 'Great White Shark', description: 'Apex ocean predator' },
        { url: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=800', title: 'Goldfish', description: 'Popular pet fish' },
        { url: '/tropical_fish.png', title: 'Tropical Fish', description: 'Coral reef inhabitants' },
        { url: '/koi_fish.png', title: 'Koi', description: 'Ornamental Japanese carp' },
        { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', title: 'Salmon', description: 'Migratory fish' },
        { url: '/betta_fish.png', title: 'Betta Fish', description: 'Colorful fighting fish' },
        { url: 'https://images.pexels.com/photos/11733667/pexels-photo-11733667.jpeg', title: 'Angelfish', description: 'Elegant reef fish' },
        { url: 'https://images.unsplash.com/photo-1546500840-ae38253aba9b?w=800', title: 'Jellyfish', description: 'Gelatinous drifter' },
        { url: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800', title: 'Pufferfish', description: 'Inflatable defense' },
        { url: '/seahorse.png', title: 'Seahorse', description: 'Unique body shape' },
        { url: '/manta_ray.png', title: 'Manta Ray', description: 'Graceful ocean giant' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=1200', title: 'First Fish', description: '530 million years ago - First vertebrates evolve' },
        { url: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200', title: 'Age of Fishes', description: '420-360 MYA - Devonian period dominance' },
        { url: 'https://images.pexels.com/photos/13476998/pexels-photo-13476998.jpeg', title: 'Sharks Emerge', description: '400 MYA - Cartilaginous fish appear' },
        { url: 'https://media.istockphoto.com/id/613678930/photo/tropical-fish-on-a-coral-reef.jpg?b=1&s=612x612&w=0&k=20&c=jdquthhucNEF3RwdTMBqbbkSUdqM6Y_GNSJvxrxKvsU=', title: 'Coral Reefs', description: 'Tropical fish diversify in reef ecosystems' },
        { url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg', title: 'Domestication', description: 'Humans breed ornamental fish like koi' },
        { url: 'https://media.istockphoto.com/id/456035709/photo/salmon-jumping-up-the-falls.jpg?b=1&s=612x612&w=0&k=20&c=5Hf1hrBbbLZ_EEhCLngFbQV0jxxS7cqKe8qphDIXQYI=', title: 'Migration', description: 'Salmon undertake epic spawning journeys' },
        { url: 'https://media.istockphoto.com/id/1424955928/photo/shark-and-stingray-swim-in-blue-deep-sea-water.jpg?b=1&s=612x612&w=0&k=20&c=X51Gnb1z8nEb80klkY9x-GAFuFVztMsaDP7SEGrKi38=', title: 'Ocean Giants', description: 'Rays and sharks patrol the seas' },
        { url: 'https://images.unsplash.com/photo-1504472478235-9bc48ba4d60f?w=1200', title: 'Modern Diversity', description: 'Today - 35,000+ species, largest vertebrate group' }
    ];

    const timelineEvents = [
        { year: '530 MYA', title: 'First Vertebrates', description: 'Jawless fish appear in Cambrian oceans.' },
        { year: '420 MYA', title: 'Jawed Fish', description: 'Placoderms and early sharks evolve jaws.' },
        { year: '400 MYA', title: 'Age of Fishes', description: 'Devonian period, diverse fish dominate oceans.' },
        { year: '360 MYA', title: 'Land Pioneers', description: 'Lobe-finned fish begin transition to land.' },
        { year: '250 MYA', title: 'Modern Groups', description: 'Ray-finned fish and sharks survive extinction.' },
        { year: '100 MYA', title: 'Teleost Explosion', description: 'Bony fish diversify into modern forms.' },
        { year: 'Present', title: 'Fish Diversity', description: '35,000+ species, most diverse vertebrate group.' }
    ];

    return (
        <PageContainer>
            <SEO title="Fish" description="Cold-blooded aquatic vertebrates with gills and scales" keywords="fish, sharks, salmon, tropical fish, aquatic, vertebrates" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🐟 Fish</Title>
                <Subtitle>Cold-blooded aquatic vertebrates that breathe through gills and have scales. Fish are the largest and most diverse group of vertebrates with over 35,000 species.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Great White Shark" year="Carcharodon carcharias" description="Apex predator, up to 20 feet long." inventor="Worldwide Oceans" />
                <TechnologyCard title="Salmon" year="Salmonidae" description="Migratory fish that return to birthplace to spawn." inventor="North Atlantic/Pacific" />
                <TechnologyCard title="Tuna" year="Thunnini" description="Fast-swimming, warm-blooded fish prized for sushi." inventor="Worldwide Oceans" />
                <TechnologyCard title="Clownfish" year="Amphiprioninae" description="Lives symbiotically with sea anemones." inventor="Indo-Pacific" />
                <TechnologyCard title="Goldfish" year="Carassius auratus" description="Domesticated 1,000+ years ago, popular pet." inventor="China" />
                <TechnologyCard title="Koi" year="Cyprinus rubrofuscus" description="Ornamental carp bred for colors and patterns." inventor="Japan" />
                <TechnologyCard title="Betta Fish" year="Betta splendens" description="Colorful Siamese fighting fish." inventor="Southeast Asia" />
                <TechnologyCard title="Anglerfish" year="Lophiiformes" description="Deep-sea fish with bioluminescent lure." inventor="Deep Ocean" />
                <TechnologyCard title="Swordfish" year="Xiphias gladius" description="Fast predator with distinctive bill." inventor="Worldwide" />
                <TechnologyCard title="Manta Ray" year="Mobula" description="Largest rays, up to 29 feet wingspan." inventor="Tropical Oceans" />
                <TechnologyCard title="Seahorse" year="Hippocampus" description="Males carry eggs, poor swimmers." inventor="Worldwide" />
                <TechnologyCard title="Piranha" year="Serrasalmidae" description="Freshwater fish with sharp teeth." inventor="South America" />
            </Grid>
            <YouTubeEmbed videoId="w5d6mDXjoGE" title="Fish" />
            <Timeline events={timelineEvents} title="Fish Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Fish" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Fish" images={carouselImages} />
        </PageContainer>
    );
};

export default Fish;
