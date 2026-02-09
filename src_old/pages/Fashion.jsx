import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 900px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const Fashion = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Fashion & Clothing Technology',
        description: 'Explore fashion technology from sewing machines to smart fabrics and sustainable clothing',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Sewing Machine' },
            { '@type': 'Thing', name: 'Synthetic Fabrics' },
            { '@type': 'Thing', name: 'Fast Fashion' },
            { '@type': 'Thing', name: 'Smart Clothing' }
        ]
    };

    const albumPhotos = [
        { url: 'https://media.istockphoto.com/id/2150930031/photo/leg-girl-in-model-show-fashion-week-hold-umbrella-high-heels-catwalk-closeup-4k.jpg?b=1&s=612x612&w=0&k=20&c=o0O632xwHqLbZ_DbgMFQ3ttbpFL8AHZemjkeGfE6P88=', title: 'Runway Show', description: 'Models on catwalk' },
        { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800', title: 'Clothing Rack', description: 'Designer collection' },
        { url: 'https://images.pexels.com/photos/13604830/pexels-photo-13604830.jpeg', title: 'Elegant Dress', description: 'High fashion garment' },
        { url: 'https://images.pexels.com/photos/7322287/pexels-photo-7322287.jpeg', title: 'Vintage Style', description: 'Classic retro fashion' },
        { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', title: 'Street Style', description: 'Urban fashion trends' },
        { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800', title: 'Shopping', description: 'Retail experience' },
        { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', title: 'Model Portrait', description: 'Fashion photography' },
        { url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800', title: 'Fabric Textile', description: 'Clothing materials' },
        { url: 'https://images.pexels.com/photos/447570/pexels-photo-447570.jpeg', title: 'Suit Style', description: 'Formal menswear' },
        { url: 'https://images.pexels.com/photos/27726971/pexels-photo-27726971.jpeg', title: 'Casual Wear', description: 'Everyday fashion' },
        { url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800', title: 'Accessories', description: 'Fashion accents' },
        { url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', title: 'Fashion Model', description: 'Editorial style' }
    ];

    const carouselImages = [
        { url: 'https://media.istockphoto.com/id/1290548429/photo/women-working-at-a-clothing-factory-wearing-facemasks-and-sewing.jpg?b=1&s=612x612&w=0&k=20&c=KTePIzZoC7NH-9RMOj5pDCWiHLnU6QeG3dhFESlinOI=', title: 'Sewing Revolution', description: '1846 - Sewing machine transforms production' },
        { url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200', title: 'Textile Industry', description: 'Industrial looms create mass fabrics' },
        { url: 'https://images.pexels.com/photos/35299160/pexels-photo-35299160.jpeg', title: 'Haute Couture', description: '1900s - Paris becomes fashion capital' },
        { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200', title: 'Designer Era', description: '1950s - Fashion houses dominate' },
        { url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200', title: 'Ready-to-Wear', description: '1960s - Fashion becomes accessible' },
        { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200', title: 'Street Style Rise', description: '1990s - Urban fashion influences' },
        { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200', title: 'Fast Fashion', description: '2000s - Quick retail cycles' },
        { url: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200', title: 'Sustainability', description: '2020s - Eco-friendly practices' }
    ];

    const timelineEvents = [
        {
            year: '1846',
            title: 'Sewing Machine',
            description: 'Elias Howe patented the sewing machine, revolutionizing garment production.'
        },
        {
            year: '1913',
            title: 'Zipper',
            description: 'Gideon Sundback perfected the modern zipper, transforming clothing fasteners.'
        },
        {
            year: '1930s',
            title: 'Synthetic Fabrics',
            description: 'Nylon and polyester introduced new materials for clothing manufacturing.'
        },
        {
            year: '1960s',
            title: 'Ready-to-Wear Fashion',
            description: 'Mass production made fashionable clothing accessible to everyone.'
        },
        {
            year: '1990s',
            title: 'Performance Fabrics',
            description: 'Technical textiles for sports and outdoor wear with moisture-wicking and breathability.'
        },
        {
            year: '2010s',
            title: 'Fast Fashion',
            description: 'Rapid production cycles bring runway trends to stores in weeks.'
        },
        {
            year: '2020s',
            title: 'Sustainable Fashion',
            description: 'Eco-friendly materials and ethical production gain prominence.'
        },
        {
            year: '2024',
            title: 'Smart Clothing',
            description: 'Wearable technology integrated into fabrics for health monitoring and connectivity.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Fashion & Clothing"
                description="Explore fashion technology from sewing machines to smart fabrics and sustainable clothing"
                keywords="fashion history, clothing technology, textiles, sustainable fashion, smart clothing"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Fashion & Clothing Technology</Title>
                <Subtitle>
                    From hand-sewn garments to smart fabrics, clothing technology has evolved
                    through innovation in materials, manufacturing, and design.
                </Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>
                    📸 View Photo Album
                </ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>
                    🎬 View Image Carousel
                </ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard
                    title="Sewing Machine"
                    year="1846"
                    description="Mechanized sewing revolutionized garment production, making clothing more affordable and accessible."
                    inventor="Elias Howe"
                />

                <TechnologyCard
                    title="Synthetic Fabrics"
                    year="1930s-1940s"
                    description="Nylon, polyester, and other synthetic materials offered new properties and durability."
                    inventor="DuPont and others"
                />

                <TechnologyCard
                    title="Ready-to-Wear"
                    year="1950s-1960s"
                    description="Standardized sizing and mass production democratized fashion for all social classes."
                    inventor="Various designers and manufacturers"
                />

                <TechnologyCard
                    title="Performance Wear"
                    year="1970s-1990s"
                    description="Technical fabrics for sports with moisture-wicking, breathability, and temperature regulation."
                    inventor="Gore-Tex, Nike, and others"
                />

                <TechnologyCard
                    title="Fast Fashion"
                    year="2000s"
                    description="Rapid design-to-retail cycles bringing runway trends to stores in weeks."
                    inventor="Zara, H&M, and others"
                />

                <TechnologyCard
                    title="Sustainable Materials"
                    year="2010s"
                    description="Eco-friendly fabrics from recycled materials, organic cotton, and innovative plant-based textiles."
                    inventor="Various sustainable brands"
                />

                <TechnologyCard
                    title="3D Printing Fashion"
                    year="2010s-2020s"
                    description="Additive manufacturing enables custom-fit clothing and complex designs."
                    inventor="Various designers and tech companies"
                />

                <TechnologyCard
                    title="Smart Clothing"
                    year="2020s"
                    description="Wearable technology integrated into fabrics for health monitoring, heating, and connectivity."
                    inventor="Various tech and fashion companies"
                />
            </Grid>

            <YouTubeEmbed
                videoId="AlkXFGEinoA"
                title="Fashion History & Evolution"
            />

            <Timeline events={timelineEvents} title="Fashion Technology Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Fashion & Clothing"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Fashion & Clothing"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Fashion;
