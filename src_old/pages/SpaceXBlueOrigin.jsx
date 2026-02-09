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

const SpaceXBlueOrigin = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=800', title: 'Falcon Heavy', description: 'SpaceX Falcon Heavy launch' },
        { url: 'https://images.unsplash.com/photo-1541103554737-fe33e243b45c?w=800', title: 'Rocket Launch', description: 'Journey to the stars' },
        { url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800', title: 'SpaceX Landing', description: 'Reusable rocket booster landing' },
        { url: 'https://images.unsplash.com/photo-1541103554737-fe33e243b45c?w=800', title: 'New Shepard', description: 'Blue Origin suborbital rocket' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800', title: 'Earth from Space', description: 'The view from orbit' },
        { url: 'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=800', title: 'Space Exploration', description: 'Pushing the boundaries' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=1200', title: 'Falcon Heavy', description: 'The world\'s most powerful operational rocket' },
        { url: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=1200', title: 'Reusability', description: 'Landing rockets to lower the cost of access to space' },
        { url: 'https://images.unsplash.com/photo-1541103554737-fe33e243b45c?w=1200', title: 'Commercial Space', description: 'A new era of private space exploration' },
        { url: 'https://images.unsplash.com/photo-1454789548779-d08225064532?w=1200', title: 'Future of Space', description: 'Mars colonization and lunar bases' },
        { url: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200', title: 'Blue Origin Vision', description: 'Millions of people living and working in space' }
    ];

    const timelineEvents = [
        { year: '2000', title: 'Blue Origin Founded', description: 'Jeff Bezos establishes Blue Origin with the goal of making space travel cheaper and more reliable.' },
        { year: '2002', title: 'SpaceX Founded', description: 'Elon Musk founds SpaceX with the mission to reduce space transportation costs to enable the colonization of Mars.' },
        { year: '2008', title: 'Falcon 1 Success', description: 'SpaceX becomes the first private company to launch a liquid-fueled rocket into orbit.' },
        { year: '2015', title: 'New Shepard Landing', description: 'Blue Origin successfully lands its New Shepard suborbital rocket after reaching space.' },
        { year: '2015', title: 'Falcon 9 Landing', description: 'SpaceX successfully lands a Falcon 9 orbital class rocket booster for the first time.' },
        { year: '2020', title: 'Crew Dragon Demo-2', description: 'SpaceX launches NASA astronauts Bob Behnken and Doug Hurley to the ISS, the first crewed launch from US soil since 2011.' },
        { year: '2021', title: 'First Crewed New Shepard', description: 'Jeff Bezos and three others fly to space on Blue Origin\'s first crewed mission.' },
        { year: 'Present', title: 'Starship & New Glenn', description: 'Development continues on massive next-generation rockets: SpaceX\'s Starship and Blue Origin\'s New Glenn.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="SpaceX & Blue Origin"
                description="The billionaire space race: SpaceX vs Blue Origin and the future of commercial spaceflight"
                keywords="SpaceX, Blue Origin, Elon Musk, Jeff Bezos, rockets, space, Mars"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>SpaceX & Blue Origin</Title>
                <Subtitle>The Billionaire Space Race: Revolutionizing access to space through reusable rockets and bold visions.</Subtitle>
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
                    title="Blue Origin"
                    year="Founded 2000"
                    description="Founded by Jeff Bezos. Motto: 'Gradatim Ferociter' (Step by Step, Ferociously). Focus on suborbital tourism (New Shepard) and heavy lift (New Glenn)."
                    inventor="Jeff Bezos"
                />
                <TechnologyCard
                    title="SpaceX"
                    year="Founded 2002"
                    description="Founded by Elon Musk. Goal: Make life multi-planetary. Known for Falcon 9, Falcon Heavy, Dragon, and Starship. First to land orbital rockets."
                    inventor="Elon Musk"
                />
                <TechnologyCard
                    title="Falcon 9"
                    year="2010"
                    description="Workhorse of the industry. First orbital class rocket capable of reflight. Powers Starlink and launches astronauts to the ISS."
                    inventor="SpaceX"
                />
                <TechnologyCard
                    title="New Shepard"
                    year="2015"
                    description="Fully reusable suborbital launch vehicle for space tourism. Named after Alan Shepard. successfully landing vertically after every flight."
                    inventor="Blue Origin"
                />
                <TechnologyCard
                    title="Starship"
                    year="In Development"
                    description="Fully reusable, super heavy-lift launch vehicle designed to carry humanity to Mars. The largest and most powerful rocket ever built."
                    inventor="SpaceX"
                />
            </Grid>

            <YouTubeEmbed
                videoId="VxqY_LDmTEw?start=5"
                title="SpaceX vs Blue Origin: The Battle for Space"
            />

            <Timeline events={timelineEvents} title="Commercial Space Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="SpaceX & Blue Origin"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="SpaceX & Blue Origin"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default SpaceXBlueOrigin;
