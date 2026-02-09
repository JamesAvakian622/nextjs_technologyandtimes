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

const TheSun = () => {
    const timelineEvents = [
        {
            year: '4.6 Billion Years Ago',
            title: 'Formation',
            description: 'Gravitational collapse of matter within a region of a large molecular cloud.'
        },
        {
            year: '1610',
            title: 'Sunspots Observed',
            description: 'Galileo and others observe sunspots, proving the Sun is not a perfect, unchanging sphere.'
        },
        {
            year: '1900s',
            title: 'Nuclear Fusion',
            description: 'Discovery that the Sun is powered by nuclear fusion transforming hydrogen into helium.'
        },
        {
            year: '2018',
            title: 'Parker Solar Probe',
            description: 'NASA launches a probe to touch the Sun and study its outer corona.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Sun"
                description="The star at the center of our solar system."
                keywords="sun, star, fusion, solar energy, heliophysics"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Sun</Title>
                <Subtitle>
                    The star around which the Earth and other components of the Solar System orbit.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="Nuclear Fusion"
                    year="Ongoing"
                    description="The process by which the Sun generates energy, fusing hydrogen atoms into helium."
                    inventor="Nature"
                />
                <TechnologyCard
                    title="Solar Flares"
                    year="Observed 1859"
                    description="Intense bursts of radiation coming from the release of magnetic energy associated with sunspots."
                    inventor="Carrington (Observer)"
                />
                <TechnologyCard
                    title="Coronal Mass Ejections"
                    year="1970s"
                    description="Significant releases of plasma and accompanying magnetic field from the solar corona."
                    inventor="Various"
                />
            </Grid>

            <YouTubeEmbed
                videoId="2HoTK_Gqi2Q"
                title="The Sun - Our Amazing Star"
            />

            <Timeline events={timelineEvents} title="Solar History" />
        </PageContainer>
    );
};

export default TheSun;
