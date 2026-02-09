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

const Era2010 = () => {
  const timelineEvents = [
    { year: '2010', title: 'Instagram', description: 'Photo-sharing app launches.' },
    { year: '2010', title: 'iPad', description: 'Apple defines the modern tablet.' },
    { year: '2011', title: 'Siri', description: 'Apple introduces AI voice assistant.' },
    { year: '2012', title: 'CRISPR', description: 'Gene editing technology invented.' },
    { year: '2012', title: 'Tesla Model S', description: 'First mass-market long-range EV.' },
    { year: '2012', title: 'Higgs Boson', description: 'God particle discovered at CERN.' },
    { year: '2013', title: 'PlayStation 4', description: 'Sony launches next-gen console.' },
    { year: '2014', title: 'Amazon Echo', description: 'Alexa smart speaker released.' },
    { year: '2015', title: 'SpaceX Landing', description: 'Falcon 9 rocket lands commercially.' },
    { year: '2015', title: 'Kraft Heinz', description: 'Food giants merge.' },
    { year: '2016', title: 'TikTok', description: 'Short-form video app launches (as Douyin).' },
    { year: '2017', title: 'Fortnite', description: 'Battle Royale phenomenon begins.' },
    { year: '2018', title: 'Falcon Heavy', description: 'SpaceX launches most powerful operational rocket.' },
    { year: '2019', title: 'Black Hole Image', description: 'Event Horizon Telescope captures black hole.' },
    { year: '2020', title: 'COVID-19 Vaccines', description: 'mRNA vaccines developed in record time.' },
    { year: '2020', title: 'SpaceX Dragon', description: 'First commercial crew launch to ISS.' },
    { year: '2021', title: 'NFT Boom', description: 'Digital art market explodes.' },
    { year: '2021', title: 'James Webb Telescope', description: 'Successor to Hubble launched.' },
    { year: '2022', title: 'ChatGPT', description: 'Generative AI enters mainstream.' },
    { year: '2023', title: 'Vision Pro', description: 'Apple announces spatial computing headset.' },
  ];

  return (
    <PageContainer>
      <SEO
        title="2010-Present Era"
        description="The Era of AI, Space, and Sustainability"
        keywords="2010s, 2020s, AI, CRISPR, spaceX, renewable energy"
      />

      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>2010-Present Era</Title>
        <Subtitle>
          The age of artificial intelligence, gene editing, and sustainable technology,
          reshaping society and our relationship with the planet.
        </Subtitle>
      </Header>

      <Grid>
        <TechnologyCard title="Instagram" year="2010" description="Visual storytelling transformed social media." inventor="Kevin Systrom & Mike Krieger" />
        <TechnologyCard title="TikTok" year="2016" description="Short-form video phenomenon." inventor="ByteDance" />
        <TechnologyCard title="Tablet Computing" year="2010" description="Post-PC era begins." inventor="Apple (iPad)" />
        <TechnologyCard title="CRISPR/Cas9" year="2012" description="Precise gene editing." inventor="Doudna & Charpentier" />
        <TechnologyCard title="Reusable Rockets" year="2015" description="Reducing cost of space travel." inventor="SpaceX" />
        <TechnologyCard title="Voice Assistants" year="2011/2014" description="Siri and Alexa." inventor="Apple/Amazon" />
        <TechnologyCard title="mRNA Vaccines" year="2020" description="Revolutionary medical response." inventor="BioNTech/Moderna" />
        <TechnologyCard title="Generative AI" year="2022" description="AI creates content." inventor="OpenAI (ChatGPT)" />
        <TechnologyCard title="Commercial Spaceflight" year="2020" description="Privatization of orbit." inventor="SpaceX/Blue Origin" />
        <TechnologyCard title="Deep Learning" year="2012+" description="AI breakthroughs." inventor="Geoffrey Hinton et al." />
        <TechnologyCard title="Blockchain/DeFi" year="2010s" description="Decentralized finance." inventor="Various" />
        <TechnologyCard title="Smart Home" year="2010s" description="IoT connectivity." inventor="Various" />
        <TechnologyCard title="VR/AR" year="2016+" description="Immersive realities." inventor="Oculus/Apple" />
      </Grid>

      <YouTubeEmbed videoId="kms0WrEbs0Q" title="The AI Revolution" />

      <Timeline events={timelineEvents} title="2010-Present Timeline" />
    </PageContainer >
  );
};

export default Era2010;
