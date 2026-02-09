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

const Pets = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800', title: 'Golden Retriever', description: 'Friendly and loyal family dog' },
        { url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800', title: 'Orange Cat', description: 'Beautiful feline companion' },
        { url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800', title: 'Dogs Playing', description: 'Playful canine companions' },
        { url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800', title: 'Curious Cat', description: 'Cat exploring its surroundings' },
        { url: 'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=800', title: 'Puppy Portrait', description: 'Adorable young dog' },
        { url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=800', title: 'Cat Lounging', description: 'Relaxed cat enjoying the day' },
        { url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800', title: 'Dalmatian', description: 'Spotted dog breed' },
        { url: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=800', title: 'Hamster', description: 'Small furry pocket pet' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1200', title: 'Dogs Domesticated', description: '15,000 BC - First animals domesticated by humans' },
        { url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1200', title: 'Cats Join Us', description: '7,500 BC - Cats domesticated in the Near East' },
        { url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200', title: 'Working Animals', description: 'Pets served as hunters and protectors' },
        { url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1200', title: 'Rise of Pet Keeping', description: '1800s - Pets become companions for all classes' },
        { url: 'https://images.unsplash.com/photo-1452857297128-d9c29adba80b?w=1200', title: 'Pets as Family', description: 'Today - Pets are beloved family members' }
    ];

    const timelineEvents = [
        {
            year: '15,000 BC',
            title: 'Domestication of Dogs',
            description: 'Dogs become the first domesticated animals, serving as hunters and companions.'
        },
        {
            year: '7,500 BC',
            title: 'Domestication of Cats',
            description: 'Cats are domesticated in the Near East, valued for pest control.'
        },
        {
            year: '1800s',
            title: 'Rise of Pet Keeping',
            description: 'Keeping animals solely for companionship becomes popular among the middle class.'
        },
        {
            year: 'Present',
            title: 'Pets as Family',
            description: 'Pets are increasingly viewed as integral family members with rights and healthcare.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Pets"
                description="Our animal companions throughout history."
                keywords="pets, dogs, cats, domestication, animals"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Pets</Title>
                <Subtitle>
                    From working animals to beloved family members, exploring the bond between humans and pets.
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
                    title="Dogs"
                    year="~15,000 BC"
                    description="Man's best friend. The first species to be domesticated by hunter-gatherers."
                    inventor="Nature / Humans"
                />
                <TechnologyCard
                    title="Cats"
                    year="~7,500 BC"
                    description="Independent yet affectionate companions, revered in ancient Egypt."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Exotic Pets"
                    year="20th Century"
                    description="The keeping of reptiles, birds, and other non-traditional animals as pets."
                    inventor="Nature"
                />
            </Grid>

            <YouTubeEmbed
                videoId="fgZChPPL5rc"
                title="Why We Choose Dogs… Or Cats"
            />

            <Timeline events={timelineEvents} title="Pet Domestication Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Pets"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Pets"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Pets;
