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

const CellPhones = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Modern Smartphone', description: 'Today\'s smartphones are pocket supercomputers' },
        { url: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800', title: 'iPhone', description: 'Apple\'s revolutionary smartphone that changed everything' },
        { url: 'https://images.pexels.com/photos/1474232/pexels-photo-1474232.jpeg', title: 'BlackBerry Telephone', description: 'Portable BlackBerry' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'Android Phone', description: 'Google Android powers billions of devices worldwide' },
        { url: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=800', title: 'Flip Phone Era', description: 'Classic flip phones were icons of the 2000s' },
        { url: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800', title: 'Smartphone Photography', description: 'Modern phones rival professional cameras' },
        { url: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800', title: 'Multiple Devices', description: 'The diverse smartphone ecosystem today' },
        { url: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800', title: 'Samsung Galaxy', description: 'Android flagship competing with iPhone' },
        { url: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800', title: 'Foldable Phone', description: 'The future of mobile with foldable displays' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=1200', title: 'First Mobile Phone', description: '1983 - Motorola DynaTAC 8000X, the first commercial cell phone' },
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200', title: 'Nokia Era', description: '2000s - Nokia 3310 became legendary for durability' },
        { url: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1200', title: 'iPhone Revolution', description: '2007 - Apple iPhone transformed mobile computing forever' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=1200', title: 'Android Rises', description: '2008 - Google Android brings smartphones to the masses' },
        { url: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=1200', title: 'Future of Mobile', description: '2020s - Foldables and 5G define the next generation' }
    ];

    const timelineEvents = [
        {
            year: '1973',
            title: 'First Mobile Call',
            description: 'Martin Cooper made the first handheld mobile phone call on a Motorola DynaTAC prototype.'
        },
        {
            year: '1983',
            title: 'Commercial Cell Phone',
            description: 'Motorola DynaTAC 8000X became the first commercially available mobile phone.'
        },
        {
            year: '1992',
            title: 'First SMS',
            description: 'The first text message was sent, beginning the era of mobile messaging.'
        },
        {
            year: '1999',
            title: 'BlackBerry',
            description: 'BlackBerry devices brought email and messaging to mobile professionals.'
        },
        {
            year: '2007',
            title: 'iPhone Launch',
            description: 'Apple iPhone revolutionized mobile phones with touchscreen and apps.'
        },
        {
            year: '2008',
            title: 'Android',
            description: 'Google Android OS brought smartphone capabilities to multiple manufacturers.'
        },
        {
            year: '2010s-Present',
            title: '5G Era',
            description: 'Fifth-generation networks enable ultra-fast mobile internet and IoT connectivity.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Cell Phones"
                description="Explore mobile phone evolution from brick phones to 5G smartphones"
                keywords="cell phone history, mobile phone, smartphone, iPhone, Android, 5G"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Evolution of Cell Phones</Title>
                <Subtitle>
                    From bulky car phones to pocket supercomputers, mobile technology
                    transformed how we communicate and access information.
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
                    title="Motorola DynaTAC"
                    year="1983"
                    description="The first commercial mobile phone weighed 2 pounds and cost $3,995, offering 30 minutes of talk time."
                    inventor="Martin Cooper and Motorola team"
                />

                <TechnologyCard
                    title="Nokia 3310"
                    year="2000"
                    description="Legendary for its durability and battery life, it became one of the best-selling phones ever."
                    inventor="Nokia"
                />

                <TechnologyCard
                    title="BlackBerry"
                    year="1999-2000s"
                    description="Pioneered mobile email and messaging for business professionals with physical keyboards."
                    inventor="Research In Motion (RIM)"
                />

                <TechnologyCard
                    title="iPhone"
                    year="2007"
                    description="Revolutionized smartphones with multi-touch interface, apps, and mobile internet."
                    inventor="Apple"
                />

                <TechnologyCard
                    title="Android Phones"
                    year="2008-Present"
                    description="Open-source OS enabled diverse smartphone options from multiple manufacturers."
                    inventor="Google and partners"
                />

                <TechnologyCard
                    title="5G Smartphones"
                    year="2019-Present"
                    description="Ultra-fast networks enable new applications in AR, VR, and real-time communication."
                    inventor="Various manufacturers"
                />
            </Grid>

            <YouTubeEmbed
                videoId="QjsPDi21AIo"
                title="Cell Phones"
            />

            <Timeline events={timelineEvents} title="Mobile Phone Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Cell Phones"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Cell Phones"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default CellPhones;
