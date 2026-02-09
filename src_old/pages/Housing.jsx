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

const ContentSection = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const BrokerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const BrokerCard = styled.a`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 0.3s;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  .logo-container {
    width: 120px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    background: white;
    border-radius: 0.5rem;
    padding: 0.5rem;
  }

  .logo-text {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({ $brandColor }) => $brandColor || '#333'};
  }

  h4 {
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .year {
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const Housing = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', title: 'Modern Home', description: 'Contemporary architecture' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', title: 'Luxury Estate', description: 'High-end residential' },
        { url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800', title: 'Suburban House', description: 'Family home' },
        { url: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800', title: 'Historic Home', description: 'Victorian era design' },
        { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', title: 'Apartment Interior', description: 'Modern living space' },
        { url: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800', title: 'Condo Building', description: 'Urban high-rise' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', title: 'Ranch Style', description: 'Single-story living' },
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', title: 'Townhome', description: 'Attached residences' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Real Estate Sign', description: 'For sale property' },
        { url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800', title: 'Keys & Home', description: 'New homeowner' },
        { url: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800', title: 'Real Estate Agent', description: 'Property showing' },
        { url: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800', title: 'Open House', description: 'Property viewing' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200', title: 'Victorian Era', description: '1800s - Ornate craftsmanship and grand designs' },
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200', title: 'Mid-Century Modern', description: '1950s - Clean lines and open floor plans' },
        { url: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200', title: 'High-Rise Living', description: '1960s - Condos transform urban housing' },
        { url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200', title: 'Suburban Expansion', description: '1970s - Planned communities flourish' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200', title: 'Luxury Estates', description: '1990s - McMansions and gated communities' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Online Real Estate', description: '2000s - Digital listings transform industry' },
        { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', title: 'Smart Homes', description: '2010s - Connected living technology' },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200', title: 'Sustainable Design', description: '2020s - Net-zero and eco-friendly homes' }
    ];

    const timelineEvents = [
        {
            year: '1800s',
            title: 'Traditional Housing',
            description: 'Single-family homes built with wood, brick, and stone using traditional construction methods.'
        },
        {
            year: '1850s',
            title: 'Apartment Buildings',
            description: 'Multi-family dwellings emerge in growing cities to accommodate urban populations.'
        },
        {
            year: '1908',
            title: 'National Association of Realtors',
            description: 'NAR founded in Chicago, establishing professional standards for real estate agents.'
        },
        {
            year: '1920s',
            title: 'Modern Construction',
            description: 'Steel frame construction enables taller buildings and more efficient apartment complexes.'
        },
        {
            year: '1960s',
            title: 'Condominiums',
            description: 'Condominium ownership model allows individual ownership of units in multi-family buildings.'
        },
        {
            year: '1970s',
            title: 'Suburban Development',
            description: 'Planned communities and suburban single-family home developments expand across America.'
        },
        {
            year: '1990s',
            title: 'Smart Home Technology',
            description: 'Home automation systems begin integrating lighting, security, and climate control.'
        },
        {
            year: '1996',
            title: 'Realtor.com Launches',
            description: 'First major online real estate listing platform transforms how Americans search for homes.'
        },
        {
            year: '2000s',
            title: 'Green Building',
            description: 'LEED certification and sustainable building practices become standard.'
        },
        {
            year: '2006',
            title: 'Zillow & Redfin',
            description: 'Tech startups disrupt traditional real estate with home values and online buying.'
        },
        {
            year: '2010s',
            title: 'Connected Homes',
            description: 'IoT devices, smart thermostats, and voice assistants transform home living.'
        },
        {
            year: '2020s',
            title: 'Virtual Tours & iBuying',
            description: 'Pandemic accelerates virtual showings and instant cash offers from tech companies.'
        }
    ];

    // Historic and Modern Real Estate Brokerages
    const historicBrokers = [
        {
            name: 'Coldwell Banker',
            year: 'Founded 1906',
            description: 'Oldest and most established residential real estate franchise in the U.S.',
            url: 'https://www.coldwellbanker.com',
            brandColor: '#003DA5'
        },
        {
            name: 'Sotheby\'s International Realty',
            year: 'Founded 1976',
            description: 'Luxury real estate brand affiliated with famous auction house.',
            url: 'https://www.sothebysrealty.com',
            brandColor: '#002855'
        },
        {
            name: 'Century 21',
            year: 'Founded 1971',
            description: 'One of the largest real estate franchises worldwide with iconic gold branding.',
            url: 'https://www.century21.com',
            brandColor: '#BD8B40'
        },
        {
            name: 'RE/MAX',
            year: 'Founded 1973',
            description: 'Global network with famous red, white, and blue balloon logo.',
            url: 'https://www.remax.com',
            brandColor: '#DC1C2E'
        },
        {
            name: 'Keller Williams',
            year: 'Founded 1983',
            description: 'Largest real estate franchise by agent count in the U.S.',
            url: 'https://www.kw.com',
            brandColor: '#B40101'
        },
        {
            name: 'Berkshire Hathaway HomeServices',
            year: 'Founded 2013',
            description: 'Warren Buffett\'s real estate brand, successor to Prudential Real Estate.',
            url: 'https://www.bhhs.com',
            brandColor: '#5C068C'
        }
    ];

    const modernPlatforms = [
        {
            name: 'Realtor.com®',
            year: 'Founded 1996',
            description: 'Official site of the National Association of Realtors. The most accurate listing data.',
            url: 'https://www.realtor.com',
            brandColor: '#D92228'
        },
        {
            name: 'Homes.com',
            year: 'Founded 1992',
            description: 'Comprehensive home search platform now owned by CoStar Group.',
            url: 'https://www.homes.com',
            brandColor: '#006341'
        },
        {
            name: 'Zillow',
            year: 'Founded 2006',
            description: 'Pioneered the "Zestimate" home value tool. Most visited real estate website.',
            url: 'https://www.zillow.com',
            brandColor: '#006AFF'
        },
        {
            name: 'Redfin',
            year: 'Founded 2004',
            description: 'Tech-driven brokerage with salaried agents and lower commission fees.',
            url: 'https://www.redfin.com',
            brandColor: '#A02021'
        },
        {
            name: 'Trulia',
            year: 'Founded 2005',
            description: 'Known for neighborhood insights and crime maps. Now owned by Zillow.',
            url: 'https://www.trulia.com',
            brandColor: '#43B02A'
        },
        {
            name: 'Opendoor',
            year: 'Founded 2014',
            description: 'Pioneer of iBuying — instant cash offers to buy your home directly.',
            url: 'https://www.opendoor.com',
            brandColor: '#5046E4'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Homes & Architecture"
                description="Explore residential architecture evolution from traditional homes to smart condos, sustainable housing, and American real estate brokers"
                keywords="housing history, apartments, condos, single family homes, smart homes, architecture, sustainable housing, real estate, Realtor.com, Zillow, Redfin"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🏡 Homes & Residential Architecture</Title>
                <Subtitle>
                    From traditional single-family homes to smart condominiums and sustainable apartments,
                    residential architecture has evolved with technology and changing lifestyles.
                    Discover America's leading real estate brokers from the first to present day.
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
                    title="Single-Family Homes"
                    year="1800s-Present"
                    description="Detached houses on individual lots, from traditional craftsman to modern designs."
                    inventor="Various architects and builders"
                />

                <TechnologyCard
                    title="Apartment Buildings"
                    year="1850s-Present"
                    description="Multi-family residential buildings with rental units, from walk-ups to high-rise towers."
                    inventor="Various developers"
                />

                <TechnologyCard
                    title="Condominiums"
                    year="1960s-Present"
                    description="Individually owned units in multi-family buildings with shared common areas and amenities."
                    inventor="Various developers"
                />

                <TechnologyCard
                    title="Townhouses"
                    year="1970s-Present"
                    description="Multi-story attached homes combining privacy of houses with efficiency of apartments."
                    inventor="Various developers"
                />

                <TechnologyCard
                    title="Smart Home Systems"
                    year="1990s-Present"
                    description="Automated lighting, security, climate control, and entertainment systems."
                    inventor="Various tech companies"
                />

                <TechnologyCard
                    title="Green Buildings"
                    year="2000s-Present"
                    description="LEED-certified homes with energy efficiency, sustainable materials, and reduced environmental impact."
                    inventor="USGBC and builders"
                />

                <TechnologyCard
                    title="Modular & Prefab Homes"
                    year="2010s-Present"
                    description="Factory-built homes assembled on-site, offering faster construction and lower costs."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="Net-Zero Homes"
                    year="2020s"
                    description="Homes producing as much energy as they consume through solar panels and efficient design."
                    inventor="Various sustainable builders"
                />
            </Grid>

            {/* Historic Real Estate Brokerages */}
            <ContentSection>
                <SectionTitle>🏛️ Historic American Real Estate Brokerages</SectionTitle>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    These pioneering companies established the modern real estate industry in America,
                    creating the franchise model that agents use today.
                </p>
                <BrokerGrid>
                    {historicBrokers.map((broker, index) => (
                        <BrokerCard
                            key={index}
                            href={broker.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            $brandColor={broker.brandColor}
                        >
                            <div className="logo-container">
                                <span className="logo-text">{broker.name.split(' ')[0]}</span>
                            </div>
                            <h4>{broker.name}</h4>
                            <span className="year">{broker.year}</span>
                            <p>{broker.description}</p>
                        </BrokerCard>
                    ))}
                </BrokerGrid>
            </ContentSection>

            {/* Modern Real Estate Platforms */}
            <ContentSection>
                <SectionTitle>🌐 Modern Real Estate Platforms</SectionTitle>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    The digital revolution transformed how Americans search for, buy, and sell homes.
                    These platforms dominate today's real estate landscape.
                </p>
                <BrokerGrid>
                    {modernPlatforms.map((platform, index) => (
                        <BrokerCard
                            key={index}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            $brandColor={platform.brandColor}
                        >
                            <div className="logo-container">
                                <span className="logo-text">{platform.name.replace('®', '')}</span>
                            </div>
                            <h4>{platform.name}</h4>
                            <span className="year">{platform.year}</span>
                            <p>{platform.description}</p>
                        </BrokerCard>
                    ))}
                </BrokerGrid>
            </ContentSection>

            <YouTubeEmbed
                videoId="qYUmI5kGsYk"
                title="How Video Games Can Help Us Build Better Cities - TED Talk"
            />

            <Timeline events={timelineEvents} title="Housing & Real Estate Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Homes & Architecture"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Homes & Architecture"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Housing;
