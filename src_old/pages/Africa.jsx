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

const Africa = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Africa',
        description: 'Explore Africa - cradle of humanity and second-largest continent',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Continent', name: 'Africa' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800', title: 'Savanna', description: 'African wildlife' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800', title: 'Safari', description: 'Wildlife viewing' },
        { url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800', title: 'Elephant', description: 'African elephant' },
        { url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800', title: 'Pyramids', description: 'Egyptian pyramids' },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800', title: 'Victoria Falls', description: 'Waterfall landmark' },
        { url: 'https://images.unsplash.com/photo-1504598318550-17eba1008a68?w=800', title: 'Sahara', description: 'Desert landscape' },
        { url: 'https://images.unsplash.com/photo-1516298773066-c48f8e9bd92b?w=800', title: 'Kilimanjaro', description: 'Mount Kilimanjaro' },
        { url: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800', title: 'Zebras', description: 'Wildlife migration' },
        { url: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800', title: 'Lion', description: 'King of the jungle' },
        { url: 'https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=800', title: 'Giraffe', description: 'Tall wonder' },
        { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800', title: 'Cape Town', description: 'Table Mountain' },
        { url: 'https://images.pexels.com/photos/8428013/pexels-photo-8428013.jpeg', title: 'Marrakech', description: 'Moroccan market' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1200', title: 'Human Origins', description: '7 Million Years Ago - Birthplace of humanity' },
        { url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200', title: 'Ancient Egypt', description: '3000 BCE - Great civilization rises' },
        { url: 'https://images.unsplash.com/photo-1504598318550-17eba1008a68?w=1200', title: 'Great Empires', description: 'Mali, Ghana, Songhai flourish' },
        { url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200', title: 'Colonial Era', description: '1400s-1800s - European colonization' },
        { url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200', title: 'Wildlife', description: 'Unique biodiversity preserved' },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1200', title: 'Independence', description: '1960s - Nations gain freedom' },
        { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200', title: 'Modern Cities', description: 'Cape Town, Lagos, Nairobi grow' },
        { url: 'https://images.unsplash.com/photo-1534177616064-ef1385e76617?w=1200', title: 'Present Day', description: '1.4 billion people, rapid growth' }
    ];

    const timelineEvents = [
        { year: '7 MYA', title: 'Human Origins', description: 'Birthplace of humanity.' },
        { year: '3000 BCE', title: 'Ancient Egypt', description: 'Nile civilization rises.' },
        { year: '1400s', title: 'Colonization', description: 'European powers arrive.' },
        { year: '1960s', title: 'Independence', description: 'Nations gain freedom.' },
        { year: 'Present', title: 'Modern Africa', description: '1.4 billion people, fastest growing.' }
    ];

    return (
        <PageContainer>
            <SEO title="Africa" description="Explore Africa - cradle of humanity" keywords="Africa, Sahara, Nile, wildlife, safari, Egypt" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Africa</Title>
                <Subtitle>The cradle of humanity, Africa is the second-largest continent with unparalleled biodiversity.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Sahara Desert" year="Largest Hot Desert" description="9.2 million km², size of US." inventor="Nature" />
                <TechnologyCard title="Nile River" year="Longest River" description="6,650 km, 11 countries." inventor="Nature" />
                <TechnologyCard title="Great Rift Valley" year="Geological Marvel" description="6,000 km, Africa splitting." inventor="Nature" />
                <TechnologyCard title="Wildlife" year="Unmatched Diversity" description="Elephants, lions, gorillas." inventor="Nature" />
                <TechnologyCard title="Population" year="1.4 Billion" description="54 countries, 2,000+ languages." inventor="Nature" />
            </Grid>
            <YouTubeEmbed videoId="6wiTZZ5EbQ4" title="Africa" />
            <Timeline events={timelineEvents} title="African History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Africa" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Africa" images={carouselImages} />
        </PageContainer>
    );
};

export default Africa;
