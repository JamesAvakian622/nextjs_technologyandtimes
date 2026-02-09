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

const DNA = () => {
    const timelineEvents = [
        {
            year: '1869',
            title: 'Discovery of Nuclein',
            description: 'Friedrich Miescher identifies "nuclein" (DNA) in the nuclei of human white blood cells.'
        },
        {
            year: '1953',
            title: 'Double Helix Structure',
            description: 'Watson and Crick describe the double helix structure of DNA.'
        },
        {
            year: '1990-2003',
            title: 'Human Genome Project',
            description: 'International research effort to determine the DNA sequence of the entire human genome.'
        },
        {
            year: '2012',
            title: 'CRISPR-Cas9',
            description: 'Development of gene editing technology that allows for precise modification of DNA.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Biology & Human DNA"
                description="The blueprint of life and the study of living organisms."
                keywords="DNA, genetics, genome, humans, biology, double helix"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Biology & Human DNA</Title>
                <Subtitle>
                    Exploring the blueprint of life and the biological systems that define humanity.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="The Double Helix"
                    year="1953"
                    description="The twisted-ladder structure of DNA, formed by two nucleotide strands coiled around each other."
                    inventor="Watson, Crick, Franklin, Wilkins"
                />
                <TechnologyCard
                    title="PCR"
                    year="1983"
                    description="Polymerase Chain Reaction, a method to amplify a single copy or a few copies of a segment of DNA."
                    inventor="Kary Mullis"
                />
                <TechnologyCard
                    title="Gene Sequencing"
                    year="1970s-Present"
                    description="The process of determining the precise order of nucleotides within a DNA molecule."
                    inventor="Fred Sanger et al."
                />
            </Grid>

            <YouTubeEmbed
                videoId="8kK2zwjRV0M"
                title="What is DNA and How Does it Work?"
            />

            <Timeline events={timelineEvents} title="Genetics Timeline" />
        </PageContainer>
    );
};

export default DNA;
