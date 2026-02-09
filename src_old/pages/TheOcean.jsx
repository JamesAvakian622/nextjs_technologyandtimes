import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';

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

const TheOcean = () => {
    const timelineEvents = [
        {
            year: '3.8 Billion Years Ago',
            title: 'Formation of Oceans',
            description: 'Water vapor condenses to form the first oceans on Earth.'
        },
        {
            year: '1872-1876',
            title: 'HMS Challenger Expedition',
            description: 'The first expedition organized specifically to gather data on a wide range of ocean features, laying the groundwork for oceanography.'
        },
        {
            year: '1960',
            title: 'Trieste Dive',
            description: 'Jacques Piccard and Don Walsh descend to the bottom of the Mariana Trench.'
        },
        {
            year: 'Present',
            title: 'Ocean Exploration',
            description: 'Continued exploration of the deep sea using ROVs and AUVs, discovering new species and ecosystems.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Ocean"
                description="Explore the mysteries of the deep blue sea."
                keywords="ocean, marine biology, exploration, mariana trench, coral reefs"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Ocean</Title>
                <Subtitle>
                    Covering over 70% of our planet, the ocean remains one of the last great frontiers of exploration.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="Submersibles"
                    year="20th Century"
                    description="Small watercraft designed to operate underwater, used for oceanography, underwater archaeology, and ocean exploration."
                    inventor="Various"
                />
                <TechnologyCard
                    title="Sonar"
                    year="Early 20th Century"
                    description="Sound Navigation and Ranging, a technique that uses sound propagation to navigate, communicate with or detect objects on or under the surface of the water."
                    inventor="Paul Langevin et al."
                />
                <TechnologyCard
                    title="SCUBA Gear"
                    year="1943"
                    description="Self-Contained Underwater Breathing Apparatus, co-invented by Jacques Cousteau."
                    inventor="Jacques Cousteau & Émile Gagnan"
                />
            </Grid>

            <YouTubeEmbed
                videoId="qLEihpHjS4k"
                title="Mysteries of the Deep Ocean"
            />

            <Timeline events={timelineEvents} title="Oceanography Timeline" />
        </PageContainer>
    );
};

export default TheOcean;
