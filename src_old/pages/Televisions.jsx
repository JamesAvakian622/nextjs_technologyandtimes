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
  max-width: 1800px;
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
  max-width: 800px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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

const Televisions = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800', title: 'Modern Smart TV', description: 'Large flat screen in living room' },
        { url: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800', title: 'Home Theater 4K HD Television', description: 'Entertainment center setup' },
        { url: 'https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=800', title: 'Curved Display', description: 'Modern curved screen TV' },
        { url: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=800', title: 'TV Entertainment', description: 'Family entertainment setup' },
        { url: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800', title: 'Vintage TV', description: 'Classic retro television' },
        { url: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800', title: 'Living Room', description: 'Contemporary living space' },
        { url: 'https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=800', title: 'CRT Gaming TV', description: 'Large screen for gaming' },
        { url: 'https://images.pexels.com/photos/6186821/pexels-photo-6186821.jpeg', title: 'OLED Display', description: 'OLED technology showcase' },
        { url: 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=800', title: 'Samsung TV', description: 'Samsung smart television' },
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1200', title: 'Television Invention', description: '1927 - Philo Farnsworth demonstrates electronic TV' },
        { url: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=1200', title: 'Mass Adoption', description: '1950s - Television becomes household staple' },
        { url: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=1200', title: 'Color Revolution', description: '1954 - RCA introduces color broadcasts' },
        { url: 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=800', title: 'Flat Screen Era', description: '1990s - Plasma and LCD replace CRT' },
        { url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200', title: 'HDTV', description: '2000s - High-definition transforms viewing' },
        { url: 'https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=1200', title: 'Smart TV Age', description: '2010s - Internet-connected streaming TVs' },
        { url: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200', title: 'OLED Technology', description: '2013 - Perfect blacks and contrast' },
    ];

    const timelineEvents = [
        { year: '1918', title: 'Zenith & Panasonic', description: 'Two TV pioneers founded - Zenith in US, Matsushita in Japan.' },
        { year: '1919', title: 'RCA Founded', description: 'Radio Corporation of America established, later pioneers color TV.' },
        { year: '1927', title: 'First Electronic TV', description: 'Philo Farnsworth demonstrates electronic television.' },
        { year: '1946', title: 'Sony Founded', description: 'Tokyo Tsushin Kogyo founded, becomes Sony, Trinitron innovator.' },
        { year: '1950s', title: 'Mass Adoption', description: 'TV becomes household staple in America.' },
        { year: '1954', title: 'Color Television', description: 'RCA introduces color TV broadcasts.' },
        { year: '1958', title: 'LG Founded', description: 'GoldStar founded in Korea, becomes LG Electronics.' },
        { year: '1990s', title: 'Flat Screen TVs', description: 'Plasma and LCD replace bulky CRT televisions.' },
        { year: '1999', title: 'LG Acquires Zenith', description: 'Korean company buys American TV pioneer.' },
        { year: '2002', title: 'Vizio Founded', description: 'American TV brand brings affordable flat screens.' },
        { year: '2010s', title: 'Smart TVs', description: 'Internet-connected TVs with streaming apps.' },
        { year: '2013', title: 'LG OLED', description: 'LG launches first consumer OLED TVs.' },
        { year: 'Present', title: '4K, 8K & OLED', description: 'Samsung, LG, Sony lead ultra-high definition era.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Televisions"
                description="Explore television technology evolution from CRT to OLED smart TVs"
                keywords="television history, TV technology, CRT, LCD, LED, OLED, smart TV, 4K"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Evolution of Televisions</Title>
                <Subtitle>
                    From mechanical scanning to OLED displays, television technology has continuously
                    improved picture quality and viewing experience.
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
                    title="CRT Television"
                    year="1927-2000s"
                    description="Cathode ray tube TVs dominated for decades with their distinctive bulky design."
                    inventor="Philo Farnsworth and others"
                />

                <TechnologyCard
                    title="Color TV"
                    year="1954"
                    description="Color broadcasts transformed television from black-and-white to vibrant imagery."
                    inventor="RCA"
                />

                <TechnologyCard
                    title="Plasma TV"
                    year="1990s"
                    description="First flat-screen TVs offering wide viewing angles and deep blacks."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="LCD/LED TV"
                    year="2000s"
                    description="Liquid crystal displays became the dominant flat-screen technology."
                    inventor="Various manufacturers"
                />

                <TechnologyCard
                    title="Smart TV"
                    year="2010s"
                    description="Internet-connected TVs with built-in streaming apps and voice control."
                    inventor="Samsung, LG, Sony, and others"
                />

                <TechnologyCard
                    title="OLED TV"
                    year="2013-Present"
                    description="Organic LED technology delivers perfect blacks and incredible contrast ratios."
                    inventor="LG and others"
                />

                {/* TV Manufacturers */}
                <TechnologyCard title="Zenith" year="1918-1999" description="American TV pioneer. Invented wireless remote, first portable TVs. Sold to LG." inventor="Karl Hassel & Ralph Mathews" />
                <TechnologyCard title="RCA" year="1919-1986" description="Radio Corporation of America. Pioneered color TV, NBC network. Brand now licensed." inventor="GE/Westinghouse" />
                <TechnologyCard title="Sony" year="1946" description="Japanese giant. Trinitron, BRAVIA, first LCD & OLED TVs. Premium quality brand." inventor="Masaru Ibuka & Akio Morita" />
                <TechnologyCard title="LG Electronics" year="1958" description="Korean manufacturer. OLED TV leader, webOS smart TV platform. Acquired Zenith." inventor="Koo In-hwoi" />
                <TechnologyCard title="Panasonic" year="1918" description="Japanese conglomerate. Plasma TV pioneer, Viera line, professional displays." inventor="Konosuke Matsushita" />
                <TechnologyCard title="Mitsubishi Electric" year="1921" description="Japanese electronics. Large projection TVs, LaserVue, DLP technology." inventor="Mitsubishi" />
                <TechnologyCard title="Samsung" year="1938" description="Korean giant. World's largest TV manufacturer. QLED, The Frame, Neo QLED." inventor="Lee Byung-chul" />
                <TechnologyCard title="Vizio" year="2002" description="American brand. Affordable smart TVs, SmartCast platform. #2 in US market." inventor="William Wang" />
            </Grid>

            <YouTubeEmbed
                videoId="ch_6BQ5Pvmw"
                title="The History Of Television"
            />

            <Timeline events={timelineEvents} title="Television Technology Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Televisions"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Televisions"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Televisions;
