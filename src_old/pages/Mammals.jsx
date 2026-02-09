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

const Mammals = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800', title: 'Lion', description: 'King of the African savanna' },
        { url: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800', title: 'Elephant', description: 'Largest land mammal' },
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=800', title: 'Gorilla', description: 'Great ape of Africa' },
        { url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=800', title: 'Tiger', description: 'Powerful striped big cat' },
        { url: 'https://images.pexels.com/photos/162256/wolf-predator-european-wolf-carnivores-162256.jpeg', title: 'Wolf', description: 'Pack hunter of the north' },
        { url: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=800', title: 'Polar Bear', description: 'Arctic apex predator' },
        { url: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=800', title: 'Dolphin', description: 'Intelligent marine mammal' },
        { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800', title: 'Whale', description: 'Largest animal on Earth' },
        { url: 'https://images.pexels.com/photos/259554/pexels-photo-259554.jpeg', title: 'Giraffe', description: 'Tallest living animal' },
        { url: 'https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=800', title: 'Zebra', description: 'Striped equine of Africa' },
        { url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=800', title: 'Koala', description: 'Australian marsupial' },
        { url: 'https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=800', title: 'Cheetah', description: 'Fastest land animal' },
        { url: 'https://images.pexels.com/photos/802112/pexels-photo-802112.jpeg', title: 'Giraffe Close-up', description: 'Detailed view of a giraffe\'s face' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Rhinoceros', description: 'Endangered horned mammals' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Bat', description: 'Unique winged mammals that use echolocation' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Monkey', description: 'Variety of arboreal primates' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Fox', description: 'Adapted to various environments' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Deer', description: 'Herbivorous ungulates of many types' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Otter', description: 'Aquatic mammals skilled at swimming and diving' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Seal', description: 'Marine mammals adapted to aquatic life' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Squirrel', description: 'Common tree squirrel of North America' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Camel', description: 'Adapted to desert conditions' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Badger', description: 'Burrowing mammals of Eurasia and North America' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Cat', description: 'Independent felines of various breeds' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Dog', description: 'Man\'s best friend, versatile working dog' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Bird', description: 'Feathered flighted vertebrates of diverse species' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Rodent', description: 'Vast group of gnawing mammals like rats and squirrels' },
        // { url: 'https://images.unsplash.com/photo-1568430462989-44163eb1ec80?w=800', title: 'Bear', description: 'Versatile omnivores of diverse habitats' },
        { url: 'https://images.pexels.com/photos/397863/pexels-photo-397863.jpeg', title: 'Grey Wolf', description: 'Majestic wolf in the wild' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1200', title: 'First Mammals', description: '200 million years ago - Small, shrew-like creatures emerge' },
        { url: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200', title: 'Dinosaur Extinction', description: '66 million years ago - Mammals rise to dominance' },
        { url: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=1200', title: 'Primates Evolve', description: '55 million years ago - Our ancestors emerge in forests' },
        { url: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1200', title: 'Big Cats Appear', description: '25 million years ago - Felidae family diversifies' },
        { url: 'https://images.pexels.com/photos/3889918/pexels-photo-3889918.jpeg', title: 'Ice Age Megafauna', description: '2.5 million years ago - Mammoths and Bison roam the frozen Earth' },
        { url: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=1200', title: 'Arctic Adaptation', description: 'Polar bears evolve for ice hunting' },
        { url: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=1200', title: 'Marine Mammals', description: 'Whales and dolphins return to the sea' },
        { url: 'https://images.pexels.com/photos/2041627/pexels-photo-2041627.jpeg', title: 'Modern Diversity', description: 'Today - 6,400+ species across all habitats' }
    ];

    const timelineEvents = [
        { year: '200 MYA', title: 'First Mammals', description: 'Small, nocturnal creatures evolve from synapsids.' },
        { year: '66 MYA', title: 'K-Pg Extinction', description: 'Dinosaurs extinct, mammals diversify rapidly.' },
        { year: '55 MYA', title: 'Primates Emerge', description: 'Early primates appear in tropical forests.' },
        { year: '50 MYA', title: 'Whales Evolve', description: 'Land mammals return to the sea.' },
        { year: '2.5 MYA', title: 'Ice Age Megafauna', description: 'Mammoths, saber-tooth cats roam Earth.' },
        { year: '300,000', title: 'Homo sapiens', description: 'Modern humans evolve in Africa.' },
        { year: 'Present', title: 'Mammal Diversity', description: '6,400+ species from mice to whales.' }
    ];

    return (
        <PageContainer>
            <SEO title="Mammals" description="Warm-blooded vertebrates with hair and mammary glands" keywords="mammals, animals, vertebrates, warm-blooded, lions, elephants, whales" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦁 Mammals</Title>
                <Subtitle>Warm-blooded vertebrates with hair or fur, give live birth, and feed young with milk. From tiny shrews to massive whales, mammals are found in nearly all habitats on Earth.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Lions" year="Panthera leo" description="Social big cats living in prides, apex predators of African savannas." inventor="Africa" />
                <TechnologyCard title="Elephants" year="Elephantidae" description="Largest land mammals with remarkable intelligence and memory." inventor="Africa/Asia" />
                <TechnologyCard title="Whales" year="Cetacea" description="Marine mammals including the blue whale, largest animal ever." inventor="Oceans" />
                <TechnologyCard title="Dolphins" year="Delphinidae" description="Highly intelligent marine mammals known for social behavior." inventor="Oceans" />
                <TechnologyCard title="Gorillas" year="Gorilla" description="Largest living primates, share 98% DNA with humans." inventor="Africa" />
                <TechnologyCard title="Tigers" year="Panthera tigris" description="Largest wild cat species, powerful solitary hunters." inventor="Asia" />
                <TechnologyCard title="Bears" year="Ursidae" description="Large carnivores found across North America, Europe, Asia." inventor="Worldwide" />
                <TechnologyCard title="Wolves" year="Canis lupus" description="Pack hunters, ancestors of domestic dogs." inventor="Northern Hemisphere" />
                <TechnologyCard title="Horses" year="Equus caballus" description="Domesticated 4,000 BC, transformed human civilization." inventor="Central Asia" />
                <TechnologyCard title="Dogs" year="Canis familiaris" description="First domesticated animal, 15,000+ years of companionship." inventor="Worldwide" />
                <TechnologyCard title="Cats" year="Felis catus" description="Domesticated in Near East, beloved companions worldwide." inventor="Near East" />
                <TechnologyCard title="Bats" year="Chiroptera" description="Only flying mammals, crucial for pollination and pest control." inventor="Worldwide" />
            </Grid>
            <YouTubeEmbed videoId="wbisaf8eZlQ" title="Mammals" />
            <Timeline events={timelineEvents} title="Mammal Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Mammals" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Mammals" images={carouselImages} />
        </PageContainer>
    );
};

export default Mammals;
