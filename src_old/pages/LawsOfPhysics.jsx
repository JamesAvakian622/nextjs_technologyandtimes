import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import ImageGallery from '../components/ImageGallery';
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

const LawsOfPhysics = () => {
    const timelineEvents = [
        {
            year: '1687',
            title: 'Newton\'s Laws of Motion',
            description: 'Isaac Newton publishes "Principia", outlining the laws of motion and universal gravitation.'
        },
        {
            year: '1905',
            title: 'Special Relativity',
            description: 'Albert Einstein introduces the theory of Special Relativity, changing our understanding of space and time.'
        },
        {
            year: '1915',
            title: 'General Relativity',
            description: 'Einstein publishes the theory of General Relativity, describing gravity as a curvature of spacetime.'
        },
        {
            year: '1920s',
            title: 'Quantum Mechanics',
            description: 'Development of quantum mechanics by Planck, Bohr, Heisenberg, Schrödinger, and others.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Laws of Physics"
                description="Explore the fundamental laws that govern the universe."
                keywords="physics, newton, einstein, quantum mechanics, relativity"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Laws of Physics</Title>
                <Subtitle>
                    The fundamental principles that govern the behavior of the universe.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="Newton's Laws"
                    year="1687"
                    description="Three laws describing the relationship between a body and the forces acting upon it, and its motion in response to those forces."
                    inventor="Isaac Newton"
                />
                <TechnologyCard
                    title="Theory of Relativity"
                    year="1905/1915"
                    description="Einstein's theories of special and general relativity, which revolutionized our understanding of space, time, and gravity."
                    inventor="Albert Einstein"
                />
                <TechnologyCard
                    title="Quantum Mechanics"
                    year="Early 20th Century"
                    description="A fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles."
                    inventor="Max Planck, Niels Bohr, et al."
                />
                <TechnologyCard
                    title="Thermodynamics"
                    year="19th Century"
                    description="The branch of physics that deals with the relationships between heat and other forms of energy."
                    inventor="Sadi Carnot, Lord Kelvin, et al."
                />
            </Grid>

            <YouTubeEmbed
                videoId="9aTTC4DInDw"
                title="Laws of Physics"
            />

            <Timeline events={timelineEvents} title="Key Milestones in Physics" />
        </PageContainer>
    );
};

export default LawsOfPhysics;
