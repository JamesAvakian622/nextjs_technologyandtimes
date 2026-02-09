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

const RealEstate = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Real Estate & Homes',
        description: 'Explore the history and evolution of real estate, housing, and home ownership from ancient times to modern smart homes',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Real Estate' },
            { '@type': 'Thing', name: 'Housing' },
            { '@type': 'Thing', name: 'Home Ownership' },
            { '@type': 'Thing', name: 'Smart Homes' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', title: 'Modern Home', description: 'Contemporary architecture' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', title: 'Luxury Estate', description: 'High-end real estate' },
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', title: 'Suburban House', description: 'Family home in suburbs' },
        { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', title: 'Apartment Living', description: 'Urban condo living' },
        { url: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800', title: 'Historic Home', description: 'Victorian architecture' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', title: 'Pool Home', description: 'Luxury with pool' },
        { url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800', title: 'New Construction', description: 'Modern development' },
        { url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800', title: 'Beach House', description: 'Coastal living' },
        { url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800', title: 'For Sale', description: 'Real estate market' },
        { url: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800', title: 'Interior Design', description: 'Modern interior' },
        { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', title: 'Kitchen', description: 'Modern kitchen design' },
        { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800', title: 'Living Room', description: 'Open living space' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200', title: 'Ancient Dwellings', description: 'Early humans build permanent shelters' },
        { url: 'https://images.pexels.com/photos/35276100/pexels-photo-35276100.jpeg', title: 'Classic San Francisco', description: 'Classic San Francisco houses' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', title: 'Industrial Revolution', description: 'Mass housing and urban development' },
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', title: 'Suburban Expansion', description: '1950s - American Dream and suburbs' },
        { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200', title: 'Condominium Era', description: '1970s - High-rise living' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200', title: 'McMansion Era', description: '1990s - Large suburban homes' },
        { url: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200', title: 'Green Building', description: '2000s - Sustainable construction' },
        { url: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=1200', title: 'Smart Homes', description: '2020s - IoT and automation' }
    ];

    const timelineEvents = [
        {
            year: 'Ancient',
            title: 'First Permanent Dwellings',
            description: 'Humans transition from nomadic life to permanent settlements, building mud brick and stone homes.'
        },
        {
            year: '3000 BC',
            title: 'Urban Housing',
            description: 'Ancient civilizations in Egypt, Mesopotamia, and Indus Valley develop organized city housing.'
        },
        {
            year: '1700s',
            title: 'Property Rights',
            description: 'Modern concepts of land ownership and property rights emerge in Western societies.'
        },
        {
            year: '1862',
            title: 'Homestead Act',
            description: 'U.S. government grants free land to settlers, promoting westward expansion and home ownership.'
        },
        {
            year: '1934',
            title: 'FHA Established',
            description: 'Federal Housing Administration created, making home loans accessible to average Americans.'
        },
        {
            year: '1950s',
            title: 'Suburban Boom',
            description: 'Levittown and suburban developments create the American Dream of home ownership.'
        },
        {
            year: '1968',
            title: 'Fair Housing Act',
            description: 'Legislation prohibits discrimination in housing sales and rentals.'
        },
        {
            year: '1990s',
            title: 'Online Listings',
            description: 'Websites like Realtor.com and Zillow revolutionize home searching.'
        },
        {
            year: '2008',
            title: 'Housing Crisis',
            description: 'Subprime mortgage crisis leads to global financial meltdown and housing market crash.'
        },
        {
            year: '2010s',
            title: 'Smart Home Technology',
            description: 'IoT devices, smart thermostats, and home automation become mainstream.'
        },
        {
            year: '2020s',
            title: 'Remote Work Revolution',
            description: 'COVID-19 transforms housing preferences, with demand for larger homes and home offices.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Real Estate & Homes"
                description="Explore the history and evolution of real estate, housing, and home ownership from ancient times to modern smart homes"
                keywords="real estate, homes, housing, property, home ownership, smart homes, architecture"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🏠 Real Estate & Homes</Title>
                <Subtitle>
                    From ancient dwellings to modern smart homes, explore the evolution of real estate,
                    housing technology, and the American Dream of home ownership.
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
                    title="Ancient Dwellings"
                    year="10,000 BC"
                    description="Early humans build permanent structures from mud, stone, and timber, marking the transition from nomadic life."
                    inventor="Early Civilizations"
                />

                <TechnologyCard
                    title="Property Rights"
                    year="1700s"
                    description="Modern concepts of land ownership and deeds emerge, establishing the foundation of real estate law."
                    inventor="Western Legal Systems"
                />

                <TechnologyCard
                    title="Homestead Act"
                    year="1862"
                    description="U.S. grants 160 acres to settlers who improve the land, promoting westward expansion and ownership."
                    inventor="U.S. Congress"
                />

                <TechnologyCard
                    title="FHA Mortgages"
                    year="1934"
                    description="Federal Housing Administration makes 30-year mortgages accessible to average Americans."
                    inventor="U.S. Government"
                />

                <TechnologyCard
                    title="Suburban Development"
                    year="1947"
                    description="Levittown pioneers mass-produced suburban housing, creating the American Dream template."
                    inventor="William Levitt"
                />

                <TechnologyCard
                    title="Fair Housing Act"
                    year="1968"
                    description="Legislation prohibits discrimination in housing based on race, religion, or national origin."
                    inventor="U.S. Congress"
                />

                <TechnologyCard
                    title="Real Estate Websites"
                    year="1990s"
                    description="Online listings revolutionize home searching with Realtor.com, Zillow, and Redfin."
                    inventor="Various Tech Companies"
                />

                <TechnologyCard
                    title="Smart Home Technology"
                    year="2010s"
                    description="IoT devices, smart thermostats, security systems, and voice assistants transform modern living."
                    inventor="Nest, Ring, Amazon, Google"
                />

                <TechnologyCard
                    title="RE/MAX"
                    year="1973"
                    description="Revolutionary commission model and franchise system transforms real estate sales."
                    inventor="Dave & Gail Liniger"
                />

                <TechnologyCard
                    title="Century 21"
                    year="1971"
                    description="One of the largest real estate franchise networks with iconic gold jacket branding."
                    inventor="Art Bartlett & Marsh Fisher"
                />

                <TechnologyCard
                    title="Keller Williams"
                    year="1983"
                    description="Agent-centric model and training programs make it the largest brokerage by agent count."
                    inventor="Gary Keller & Joe Williams"
                />

                <TechnologyCard
                    title="Zillow & Redfin"
                    year="2004-2006"
                    description="Online platforms disrupt traditional real estate with Zestimates and discount commissions."
                    inventor="Rich Barton, Glenn Kelman"
                />
            </Grid>

            <YouTubeEmbed
                videoId="D8YDu0lNA-I"
                title="Real Estate & Home Buying"
            />

            <Timeline events={timelineEvents} title="Real Estate History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Real Estate & Homes"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Real Estate & Homes"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default RealEstate;
