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

const Olympics = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'The Olympic Games - History & Evolution',
        description: 'Explore the history of the Olympic Games from ancient Greece to the modern era',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'SportsEvent', name: 'Summer Olympics' },
            { '@type': 'SportsEvent', name: 'Winter Olympics' },
            { '@type': 'SportsEvent', name: 'Paralympic Games' },
            { '@type': 'Thing', name: 'Olympic Athletes' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/24286129/pexels-photo-24286129.jpeg', title: 'Olympic Rings', description: 'The iconic Olympic symbol' },
        { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800', title: 'Track & Field', description: 'Olympic athletics competition' },
        { url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800', title: 'Swimming', description: 'Olympic swimming events' },
        { url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800', title: 'Marathon', description: 'Olympic marathon running' },
        { url: 'https://images.pexels.com/photos/6572628/pexels-photo-6572628.jpeg', title: 'Gymnastics', description: 'Olympic gymnastics competition' },
        { url: 'https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg', title: 'Basketball', description: 'Olympic basketball game' },
        { url: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg', title: 'Soccer', description: 'Olympic football match' },
        { url: 'https://images.pexels.com/photos/1263426/pexels-photo-1263426.jpeg', title: 'Volleyball', description: 'Olympic volleyball match' },
        { url: 'https://images.pexels.com/photos/7228218/pexels-photo-7228218.jpeg', title: 'Tennis', description: 'Olympic tennis competition' },
        { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800', title: 'Cycling', description: 'Olympic cycling event' },
        { url: 'https://images.pexels.com/photos/3159812/pexels-photo-3159812.jpeg', title: 'Ice Hockey', description: 'Winter Olympics hockey' },
        { url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800', title: 'Figure Skating', description: 'Winter Olympics skating' },
        { url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800', title: 'Skiing', description: 'Winter Olympics alpine skiing' },
        { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', title: 'Weightlifting', description: 'Olympic weightlifting' },
        { url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800', title: 'Training', description: 'Olympic athlete training' },
        { url: 'https://images.pexels.com/photos/1984445/pexels-photo-1984445.jpeg', title: 'Ballet Training', description: 'Artistic preparation' }
    ];

    const carouselImages = [
        { url: 'https://images.pexels.com/photos/34514/spot-runs-start-la.jpg', title: 'Ancient Olympics', description: '776 BC - The first Olympic Games in Olympia, Greece' },
        { url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200', title: 'Modern Olympics', description: '1896 - First modern Olympic Games in Athens' },
        { url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200', title: 'Track & Field', description: 'Athletics - the heart of the Olympic Games' },
        { url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200', title: 'Swimming', description: 'Aquatic sports at the Olympics' },
        { url: 'https://images.pexels.com/photos/6572628/pexels-photo-6572628.jpeg?w=1200', title: 'Gymnastics', description: 'Grace and strength in Olympic gymnastics' },
        { url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1200', title: 'Winter Olympics', description: 'The Winter Games since 1924' },
        { url: 'https://images.pexels.com/photos/128457/pexels-photo-128457.jpeg?w=1200', title: 'Team Sports', description: 'Basketball, volleyball, and more' },
        { url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200', title: 'Cycling', description: 'Olympic cycling competitions' }
    ];

    const timelineEvents = [
        {
            year: '776 BC',
            title: 'Ancient Olympics Begin',
            description: 'The first recorded Olympic Games held in Olympia, Greece, featuring a single footrace called the stadion.'
        },
        {
            year: '393 AD',
            title: 'Ancient Olympics End',
            description: 'Roman Emperor Theodosius I bans the Olympic Games as part of the campaign to impose Christianity.'
        },
        {
            year: '1896',
            title: 'Modern Olympics Revival',
            description: 'Pierre de Coubertin revives the Olympic Games in Athens, Greece with 241 athletes from 14 nations.'
        },
        {
            year: '1900',
            title: 'Women First Compete',
            description: 'Women participate in the Olympics for the first time at the Paris Games in tennis, golf, and sailing.'
        },
        {
            year: '1924',
            title: 'Winter Olympics Begin',
            description: 'The first Winter Olympic Games are held in Chamonix, France, featuring skiing, skating, and ice hockey.'
        },
        {
            year: '1936',
            title: 'First Televised Olympics',
            description: 'The Berlin Olympics become the first Games to be broadcast on television to local audiences.'
        },
        {
            year: '1960',
            title: 'Paralympic Games',
            description: 'The first Paralympic Games are held in Rome, Italy, for athletes with physical disabilities.'
        },
        {
            year: '1992',
            title: 'Dream Team Era',
            description: 'Professional athletes allowed to compete, highlighted by the USA Basketball "Dream Team".'
        },
        {
            year: '2008',
            title: 'Beijing Spectacle',
            description: 'China hosts a record-breaking Olympics with Michael Phelps winning 8 gold medals.'
        },
        {
            year: '2021',
            title: 'Tokyo 2020',
            description: 'Olympics held during pandemic with no spectators, a historic first in modern Olympic history.'
        },
        {
            year: '2024',
            title: 'Paris Olympics',
            description: 'France hosts the Summer Olympics for the third time, featuring breakdancing as a new sport.'
        },
        {
            year: '2028',
            title: 'Los Angeles Olympics',
            description: 'Los Angeles set to host the Summer Olympics, bringing the Games back to the USA.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Olympic Games - History & Evolution"
                description="Explore the history of the Olympic Games from ancient Greece to the modern era"
                keywords="Olympics, Olympic Games, summer Olympics, winter Olympics, athletic competition, sports history"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🏅 The Olympic Games</Title>
                <Subtitle>
                    From ancient Greece to the modern era, the Olympic Games represent the pinnacle
                    of athletic achievement and international unity. Explore the history, events,
                    and legendary athletes who have defined this global celebration of sport.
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
                    title="Ancient Olympics"
                    year="776 BC - 393 AD"
                    description="Athletic competitions held in honor of Zeus at Olympia, featuring running, wrestling, boxing, and chariot racing."
                    inventor="Ancient Greeks"
                />

                <TechnologyCard
                    title="Modern Olympics Revival"
                    year="1896"
                    description="Pierre de Coubertin revived the Olympic Games in Athens, establishing the modern Olympic movement."
                    inventor="Pierre de Coubertin"
                />

                <TechnologyCard
                    title="Summer Olympics"
                    year="Every 4 Years"
                    description="The world's largest sporting event featuring athletics, swimming, gymnastics, team sports, and more."
                    inventor="International Olympic Committee"
                />

                <TechnologyCard
                    title="Winter Olympics"
                    year="Since 1924"
                    description="Ice and snow sports including skiing, skating, ice hockey, bobsled, and snowboarding."
                    inventor="International Olympic Committee"
                />

                <TechnologyCard
                    title="Paralympic Games"
                    year="Since 1960"
                    description="The world's largest sporting event for athletes with physical disabilities, held after the Olympics."
                    inventor="Sir Ludwig Guttmann"
                />

                <TechnologyCard
                    title="Olympic Records"
                    year="Ongoing"
                    description="Athletes continuously push the limits of human performance, breaking records in speed, strength, and endurance."
                    inventor="World's Greatest Athletes"
                />

                <TechnologyCard
                    title="Youth Olympics"
                    year="Since 2010"
                    description="An international multi-sport event for athletes aged 15-18, combining sports with culture and education."
                    inventor="International Olympic Committee"
                />

                <TechnologyCard
                    title="Olympic Broadcasting"
                    year="Since 1936"
                    description="From early television broadcasts to 4K streaming, the Olympics reach billions of viewers worldwide."
                    inventor="Olympic Broadcasting Services"
                />
            </Grid>

            <YouTubeEmbed
                videoId="Wcy9nDBPCpA"
                title="Olympic Games Highlights"
            />

            <Timeline events={timelineEvents} title="Olympic Games Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Olympics"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Olympic Games"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Olympics;
