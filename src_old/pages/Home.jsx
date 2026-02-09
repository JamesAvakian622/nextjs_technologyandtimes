import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';

const HomeContainer = styled.div`
  max-width: 1800px; /* Increased from 1600px */
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Hero = styled(motion.section)`
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const HeroTitle = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4rem);
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
`;

const HeroSubtitle = styled.p`
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 900px;
  margin: 0 auto 2rem;
  line-height: 1.8;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }
`;

const Section = styled.section`
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2rem, 4vw, 2.75rem);
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const TimelineCard = styled(motion(Link))`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.surface}, ${({ theme }) => theme.colors.hover});
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.colors.xl};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const TimelineYear = styled.h3`
  font-size: 2.2rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const TimelineDescription = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Home = () => {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Technology And Times',
        description: 'Explore the evolution of technology from the 1800s to present day',
        url: window.location.origin,
    };

    return (
        <HomeContainer>
            <SEO
                title="Home"
                description="Explore the evolution of technology from the 1800s to present day. Discover innovations in computers, cameras, phones, and more."
                keywords="technology history, innovation, computers, cameras, telephones, inventions"
                jsonLd={jsonLd}
            />

            <Hero
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <HeroTitle>Technology And Times</HeroTitle>
                <HeroSubtitle>
                    Journey through the evolution of modern day, electronics, Transportation, Communicators, Lifestyle, Corporations, and Government technologies from the 1800s to the present day. Discover the innovations that shaped our modern world and transformed human civilization.
                </HeroSubtitle>
                <CTAButton to="/era/1800s">Start Exploring</CTAButton>
            </Hero>

            <Section>
                <SectionTitle>Explore by Timeline</SectionTitle>
                <Grid>
                    <TimelineCard
                        to="/era/1800s"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <TimelineYear>1800s</TimelineYear>
                        <TimelineDescription>
                            Telephone • Light Bulb • Internal Combustion Engine • Phonograph
                        </TimelineDescription>
                    </TimelineCard>

                    <TimelineCard
                        to="/era/1900"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <TimelineYear>1900-1950</TimelineYear>
                        <TimelineDescription>
                            Radio • Airplanes • Antibiotics • Assembly Line • Nuclear Power
                        </TimelineDescription>
                    </TimelineCard>

                    <TimelineCard
                        to="/era/1950"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <TimelineYear>1950-1990</TimelineYear>
                        <TimelineDescription>
                            Television • Transistors • Satellites • Space Exploration • Microchips
                        </TimelineDescription>
                    </TimelineCard>

                    <TimelineCard
                        to="/era/1990"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <TimelineYear>1990-2010</TimelineYear>
                        <TimelineDescription>
                            Personal Computers • Internet • Mobile Phones • Genetic Engineering
                        </TimelineDescription>
                    </TimelineCard>

                    <TimelineCard
                        to="/era/2010"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <TimelineYear>2010-Present</TimelineYear>
                        <TimelineDescription>
                            Smartphones • Social Media • Renewable Energy • AI • CRISPR • Cloud Computing
                        </TimelineDescription>
                    </TimelineCard>
                </Grid>
            </Section>

            <Section>
                <SectionTitle>Featured Technologies</SectionTitle>
                <Grid>
                    <TechnologyCard
                        title="Personal Computer"
                        year="1970s"
                        description="The personal computer revolution brought computing power to homes and offices worldwide, transforming how we work, learn, and communicate."
                        inventor="Multiple pioneers including Steve Jobs, Steve Wozniak, Bill Gates"
                    />
                    <TechnologyCard
                        title="Smartphone"
                        year="2007"
                        description="Combining phone, computer, and camera into one device, smartphones revolutionized mobile communication and internet access."
                        inventor="Apple iPhone team led by Steve Jobs"
                    />
                    <TechnologyCard
                        title="Internet"
                        year="1960s-1990s"
                        description="A global network connecting billions of devices, the internet transformed communication, commerce, and information sharing."
                        inventor="ARPANET team, Tim Berners-Lee (WWW)"
                    />
                </Grid>
            </Section>
        </HomeContainer>
    );
};

export default Home;
