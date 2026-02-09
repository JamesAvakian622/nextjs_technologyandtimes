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

const TheUniverse = () => {
    const timelineEvents = [
        {
            year: '13.8 Billion Years Ago',
            title: 'The Big Bang',
            description: ' The universe begins as a hot, dense point and starts expanding.'
        },
        {
            year: '400,000 Years After Big Bang',
            title: 'Recombination',
            description: 'The universe cools enough for atoms to form; light can now travel freely (CMB).'
        },
        {
            year: '13.6 Billion Years Ago',
            title: 'First Stars Form',
            description: 'The Cosmic Dark Ages end as the first stars ignite and reionize the universe.'
        },
        {
            year: '1929',
            title: 'Hubble Expansion',
            description: 'Edwin Hubble discovers that the universe is expanding.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Universe"
                description="Explore the vastness of the cosmos, from the Big Bang to the present day."
                keywords="universe, cosmos, big bang, space, stars, galaxies"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Universe</Title>
                <Subtitle>
                    From the Big Bang to the formation of galaxies, stars, and planets, explore the history of everything.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="The Big Bang Theory"
                    year="13.8 Billion Years Ago"
                    description="The prevailing cosmological model for the observable universe from the earliest known periods through its subsequent large-scale evolution."
                    inventor="Georges Lemaître"
                />
                <TechnologyCard
                    title="Dark Matter & Energy"
                    year="Discovered 20th C."
                    description="Mysterious forms of matter and energy that make up 95% of the universe but cannot be directly observed."
                    inventor="Vera Rubin et al."
                />
                <TechnologyCard
                    title="Galaxies"
                    year="Billions of Years"
                    description="Vast systems of stars, gas, dust, and dark matter bound together by gravity."
                    inventor="Nature"
                />
            </Grid>

            <YouTubeEmbed
                videoId="libKVRa01L8"
                title="The History of the Universe in 10 Minutes"
            />

            <Timeline events={timelineEvents} title="Cosmic Timeline" />
        </PageContainer>
    );
};

export default TheUniverse;
