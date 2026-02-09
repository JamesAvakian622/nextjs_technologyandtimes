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

const WaterAndSteam = () => {
    const timelineEvents = [
        {
            year: '1st Century AD',
            title: 'Aeolipile',
            description: 'Hero of Alexandria describes a simple steam turbine.'
        },
        {
            year: '1712',
            title: 'Newcomen Engine',
            description: 'Thomas Newcomen builds the first practical steam engine for pumping water.'
        },
        {
            year: '1769',
            title: 'Watt Engine',
            description: 'James Watt improves the steam engine, making it efficient enough for widespread industrial use.'
        },
        {
            year: 'Present',
            title: 'Hydropower',
            description: 'Water continues to be a major source of renewable energy through hydroelectric dams.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Water & Steam"
                description="The power of water."
                keywords="water, steam, hydropower, steam engine, industrial revolution"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Water & Steam</Title>
                <Subtitle>
                    Harnessing the power of water in its liquid and gaseous states to drive civilization.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="Steam Engine"
                    year="18th Century"
                    description="The engine that drove the Industrial Revolution, using steam pressure to perform mechanical work."
                    inventor="Savery, Newcomen, Watt"
                />
                <TechnologyCard
                    title="Hydroelectric Dam"
                    year="19th Century"
                    description="Structures that use the flow of water to generate electricity."
                    inventor="Various"
                />
                <TechnologyCard
                    title="Water Treatment"
                    year="Ancient - Present"
                    description="Processes used to make water more acceptable for a desired end-use, like drinking or irrigation."
                    inventor="Various"
                />
            </Grid>

            <YouTubeEmbed
                videoId="fsXg4l5O4Wg"
                title="How Steam Engines Work"
            />

            <Timeline events={timelineEvents} title="Water Power Timeline" />
        </PageContainer>
    );
};

export default WaterAndSteam;
