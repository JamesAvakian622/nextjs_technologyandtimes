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

const Birds = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800', title: 'Bald Eagle', description: 'Symbol of America' },
        { url: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800', title: 'Parrot', description: 'Colorful and intelligent' },
        { url: 'https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=800', title: 'Owl', description: 'Nocturnal hunter' },
        { url: 'https://images.pexels.com/photos/1680214/pexels-photo-1680214.jpeg', title: 'Flamingo', description: 'Pink wading bird' },
        { url: 'https://images.pexels.com/photos/638738/pexels-photo-638738.jpeg', title: 'Peacock', description: 'Spectacular display' },
        { url: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=800', title: 'Penguin', description: 'Flightless swimmer' },
        { url: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?w=800', title: 'Hummingbird', description: 'Tiny and fast' },
        { url: 'https://images.pexels.com/photos/1266446/pexels-photo-1266446.jpeg', title: 'Toucan', description: 'Tropical icon' },
        { url: 'https://images.pexels.com/photos/54635/swan-water-bird-animal-nature-54635.jpeg', title: 'Swan', description: 'Graceful waterbird' },
        { url: 'https://images.pexels.com/photos/3647326/pexels-photo-3647326.jpeg', title: 'Cardinal', description: 'Vibrant red songbird' },
        { url: 'https://images.pexels.com/photos/326900/pexels-photo-326900.jpeg', title: 'Kingfisher', description: 'Expert fish hunter' },
        { url: 'https://images.pexels.com/photos/1618424/pexels-photo-1618424.jpeg', title: 'Macaw', description: 'Colorful tropical parrot' },
        { url: 'https://images.pexels.com/photos/15478033/pexels-photo-15478033.jpeg', title: 'Keel-billed Toucan', description: 'Famous for its colorful beak' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200', title: 'Dinosaur Origins', description: '150 million years ago - Birds evolve from theropod dinosaurs' },
        { url: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=1200', title: 'Archaeopteryx', description: '150 MYA - First known bird fossil discovered' },
        { url: 'https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=1200', title: 'Flight Evolution', description: 'Birds develop unique respiratory system for flight' },
        { url: 'https://images.unsplash.com/photo-1497206365907-f5e630693df0?w=1200', title: 'Global Spread', description: 'Birds colonize every continent including Antarctica' },
        { url: 'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=1200', title: 'Flightless Adaptation', description: 'Penguins adapt to swimming in cold waters' },
        { url: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?w=1200', title: 'Smallest Birds', description: 'Hummingbirds become nature\'s smallest birds' },
        { url: 'https://images.unsplash.com/photo-1555169062-013468b47731?w=1200', title: 'Domestication', description: '5,000 BC - Humans begin domesticating birds' },
        { url: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?w=1200', title: 'Modern Birds', description: 'Today - 10,000+ species worldwide' }
    ];

    const timelineEvents = [
        { year: '150 MYA', title: 'Archaeopteryx', description: 'Earliest known bird, link between dinosaurs and birds.' },
        { year: '66 MYA', title: 'K-Pg Survival', description: 'Birds survive mass extinction that killed dinosaurs.' },
        { year: '60 MYA', title: 'Diversification', description: 'Modern bird orders begin to emerge.' },
        { year: '40 MYA', title: 'Penguins', description: 'Flightless birds adapt to Antarctic waters.' },
        { year: '20 MYA', title: 'Songbirds', description: 'Passerines become most diverse bird group.' },
        { year: '5,000 BC', title: 'Domestication', description: 'Chickens domesticated in Southeast Asia.' },
        { year: 'Present', title: 'Bird Diversity', description: '10,000+ species, found on every continent.' }
    ];

    return (
        <PageContainer>
            <SEO title="Birds" description="Warm-blooded vertebrates with feathers and beaks" keywords="birds, avian, feathers, flight, eagles, parrots, penguins" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🦅 Birds</Title>
                <Subtitle>Warm-blooded vertebrates with feathers, beaks, and most can fly. Birds evolved from theropod dinosaurs and have colonized every continent on Earth.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Eagles" year="Accipitridae" description="Powerful birds of prey with exceptional eyesight." inventor="Worldwide" />
                <TechnologyCard title="Parrots" year="Psittaciformes" description="Colorful, intelligent birds capable of mimicking speech." inventor="Tropics" />
                <TechnologyCard title="Owls" year="Strigiformes" description="Nocturnal hunters with excellent night vision and hearing." inventor="Worldwide" />
                <TechnologyCard title="Penguins" year="Spheniscidae" description="Flightless birds adapted to swimming in cold waters." inventor="Southern Hemisphere" />
                <TechnologyCard title="Hummingbirds" year="Trochilidae" description="Tiny birds that can hover, fly backward, smallest bird species." inventor="Americas" />
                <TechnologyCard title="Flamingos" year="Phoenicopteridae" description="Wading birds with pink plumage from their diet." inventor="Americas/Africa/Asia" />
                <TechnologyCard title="Peacocks" year="Pavo" description="Known for spectacular iridescent tail feather displays." inventor="Asia" />
                <TechnologyCard title="Crows & Ravens" year="Corvidae" description="Highly intelligent birds capable of problem-solving and tool use." inventor="Worldwide" />
                <TechnologyCard title="Chickens" year="Gallus gallus" description="Most common domestic bird, 25 billion worldwide." inventor="Southeast Asia" />
                <TechnologyCard title="Ducks & Geese" year="Anatidae" description="Waterfowl with waterproof feathers and webbed feet." inventor="Worldwide" />
                <TechnologyCard title="Toucans" year="Ramphastidae" description="Tropical birds with oversized colorful bills." inventor="Americas" />
                <TechnologyCard title="Ostriches" year="Struthio" description="Largest living bird, flightless but fastest on land." inventor="Africa" />
            </Grid>
            <YouTubeEmbed videoId="mQVd9L8YcSs" title="Birds" />
            <Timeline events={timelineEvents} title="Bird Evolution Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Birds" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Birds" images={carouselImages} />
        </PageContainer>
    );
};

export default Birds;
