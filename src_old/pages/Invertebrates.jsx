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

const Invertebrates = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/672142/pexels-photo-672142.jpeg', title: 'Butterfly', description: 'Colorful flying insect' },
        { url: 'https://images.pexels.com/photos/276298/pexels-photo-276298.jpeg', title: 'Spider', description: 'Eight-legged arachnid' },
        { url: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?w=800', title: 'Octopus', description: 'Intelligent cephalopod' },
        { url: 'https://images.unsplash.com/photo-1546500840-ae38253aba9b?w=800', title: 'Jellyfish', description: 'Gelatinous marine animal' },
        { url: 'https://images.pexels.com/photos/460961/pexels-photo-460961.jpeg', title: 'Bee', description: 'Important pollinator' },
        { url: 'https://images.pexels.com/photos/76966/crab-red-klippenkrabbe-grapsus-grapsus-shellfish-76966.jpeg', title: 'Crab', description: 'Crustacean with claws' },
        { url: 'https://images.pexels.com/photos/1522160/pexels-photo-1522160.jpeg', title: 'Coral', description: 'Colonial marine polyps' },
        { url: 'https://media.istockphoto.com/id/995369236/photo/starfish-on-beach.jpg?b=1&s=612x612&w=0&k=20&c=xdqsuRWi2vj6TLlNw1SZxV49PDDJGPG-1gFbyBEUudw=', title: 'Starfish', description: 'Echinoderm regeneration' },
        { url: 'https://images.pexels.com/photos/121472/ladybug-beetle-coccinellidae-insect-121472.jpeg', title: 'Ladybug', description: 'Beneficial garden insect' },
        { url: 'https://images.pexels.com/photos/56010/dragonfly-insect-animal-wing-56010.jpeg', title: 'Dragonfly', description: 'Ancient flying insect' },
        { url: 'https://images.pexels.com/photos/320956/pexels-photo-320956.jpeg', title: 'Snail', description: 'Slow-moving mollusk' },
        { url: 'https://images.pexels.com/photos/1104974/pexels-photo-1104974.jpeg', title: 'Ant', description: 'Social colony insect' }
    ];

    const carouselImages = [
        { url: 'https://images.pexels.com/photos/4763552/pexels-photo-4763552.jpeg', title: 'First Animals', description: '600 million years ago - Invertebrates are first animals' },
        { url: 'https://images.pexels.com/photos/1643919/pexels-photo-1643919.jpeg', title: 'Cambrian Explosion', description: '540 MYA - Incredible diversity of invertebrates' },
        { url: 'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?w=1200', title: 'Cephalopod Intelligence', description: 'Octopuses develop remarkable problem-solving' },
        { url: 'https://images.unsplash.com/photo-1546500840-ae38253aba9b?w=1200', title: 'Ocean Drifters', description: 'Jellyfish have existed for 500+ million years' },
        { url: 'https://images.pexels.com/photos/164470/pexels-photo-164470.jpeg', title: 'Pollinators', description: 'Bees become essential for flowering plants' },
        { url: 'https://images.pexels.com/photos/3157890/pexels-photo-3157890.jpeg', title: 'Reef Builders', description: 'Coral create massive underwater ecosystems' },
        { url: 'https://images.pexels.com/photos/70403/pexels-photo-70403.jpeg', title: 'Insect Flight', description: '350 MYA - First flying animals are insects' },
        { url: 'https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg', title: 'Global Dominance', description: 'Today - 97% of all animal species' }
    ];

    const timelineEvents = [
        { year: '600 MYA', title: 'First Animals', description: 'Simple invertebrates like sponges appear.' },
        { year: '540 MYA', title: 'Cambrian Explosion', description: 'Rapid diversification of invertebrate body plans.' },
        { year: '450 MYA', title: 'Land Colonization', description: 'Arthropods become first land animals.' },
        { year: '350 MYA', title: 'Insect Flight', description: 'First flying animals are insects.' },
        { year: '300 MYA', title: 'Giant Insects', description: 'Dragonflies with 2-foot wingspans.' },
        { year: '100 MYA', title: 'Flowering Plants', description: 'Co-evolution with pollinators begins.' },
        { year: 'Present', title: 'Invertebrate Dominance', description: '97% of animals, over 1.3 million species.' }
    ];

    return (
        <PageContainer>
            <SEO title="Invertebrates" description="Animals without a backbone - insects, spiders, mollusks, and more" keywords="invertebrates, insects, spiders, mollusks, jellyfish, crustaceans" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦋 Invertebrates</Title>
                <Subtitle>Animals without a backbone, featuring diverse body structures from insects to octopuses. Invertebrates make up approximately 97% of all animal species on Earth.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Butterflies & Moths" year="Lepidoptera" description="Flying insects with colorful scaled wings." inventor="Worldwide" />
                <TechnologyCard title="Bees" year="Apoidea" description="Essential pollinators, produce honey." inventor="Worldwide" />
                <TechnologyCard title="Ants" year="Formicidae" description="Social insects living in complex colonies." inventor="Worldwide" />
                <TechnologyCard title="Spiders" year="Araneae" description="Eight-legged arachnids that spin webs." inventor="Worldwide" />
                <TechnologyCard title="Octopuses" year="Octopoda" description="Highly intelligent cephalopods with 8 arms." inventor="Oceans" />
                <TechnologyCard title="Squid" year="Teuthida" description="Fast-swimming cephalopods, some giant species." inventor="Oceans" />
                <TechnologyCard title="Jellyfish" year="Scyphozoa" description="Gelatinous marine animals, some venomous." inventor="Oceans" />
                <TechnologyCard title="Crabs" year="Brachyura" description="Crustaceans with claws and hard shells." inventor="Worldwide" />
                <TechnologyCard title="Lobsters" year="Nephropidae" description="Large marine crustaceans prized as food." inventor="Atlantic" />
                <TechnologyCard title="Corals" year="Anthozoa" description="Colonial animals that build reefs." inventor="Tropical Oceans" />
                <TechnologyCard title="Starfish" year="Asteroidea" description="Echinoderms with remarkable regeneration." inventor="Oceans" />
                <TechnologyCard title="Earthworms" year="Lumbricina" description="Soil engineers essential for agriculture." inventor="Worldwide" />
            </Grid>
            <YouTubeEmbed videoId="nWhdBLfF2S8" title="Invertebrates" />
            <Timeline events={timelineEvents} title="Invertebrate Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Invertebrates" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Invertebrates" images={carouselImages} />
        </PageContainer>
    );
};

export default Invertebrates;
