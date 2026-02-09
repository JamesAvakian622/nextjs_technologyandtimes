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

const Era1900 = () => {
  const timelineEvents = [
    { year: '1901', title: 'Marconi Radio', description: 'First transatlantic radio signal sent.' },
    { year: '1902', title: 'Gibson Guitars', description: 'Orville Gibson founds mandolin/guitar company.' },
    { year: '1903', title: 'Wright Brothers', description: 'First powered airplane flight.' },
    { year: '1905', title: 'Einstein Relativity', description: 'Theory of Special Relativity published (E=mc²).' },
    { year: '1906', title: 'Kellogg\'s', description: 'W.K. Kellogg founds cereal company.' },
    { year: '1908', title: 'Model T Ford', description: 'Mass production makes cars affordable.' },
    { year: '1908', title: 'Converse & Brother', description: 'Converse shoes and Brother sewing machines founded.' },
    { year: '1909', title: 'Ajinomoto', description: 'MSG discovered and company founded.' },
    { year: '1911', title: 'Mars, Inc.', description: 'Frank Mars starts candy empire.' },
    { year: '1913', title: 'Assembly Line', description: 'Ford perfects the moving assembly line.' },
    { year: '1914', title: 'WWI Technology', description: 'Tanks, airplanes, and chemical warfare emerge.' },
    { year: '1919', title: 'Danone', description: 'Isaac Carasso founds Danone (yogurt).' },
    { year: '1920s', title: 'Jazz Age', description: 'Louis Armstrong and Duke Ellington define jazz.' },
    { year: '1924', title: 'Hugo Boss', description: 'German fashion house founded.' },
    { year: '1925', title: 'Quantum Mechanics', description: 'Heisenberg and Schrödinger reformulate physics.' },
    { year: '1927', title: 'Talking Movies', description: 'The Jazz Singer is first film with synchronized sound.' },
    { year: '1928', title: 'Penicillin', description: 'Fleming discovers first antibiotic.' },
    { year: '1928', title: 'Mickey Mouse', description: 'Steamboat Willie debuts.' },
    { year: '1929', title: 'Unilever', description: 'Margarine Unie and Lever Brothers merge.' },
    { year: '1930', title: 'Jet Engine', description: 'Frank Whittle patents turbojet engine.' },
    { year: '1933', title: 'Lacoste', description: 'Polo shirt invented.' },
    { year: '1935', title: 'Radar', description: 'Watson-Watt develops practical radar.' },
    { year: '1937', title: 'Turing Machine', description: 'Alan Turing proposes concept of modern computing.' },
    { year: '1938', title: 'Nuclear Fission', description: 'Hahn and Strassmann split the atom.' },
    { year: '1940', title: 'McDonald\'s', description: 'Fast food service model pioneered.' },
    { year: '1942', title: 'Nuclear Reactor', description: 'Fermi achieves first self-sustaining nuclear reaction.' },
    { year: '1945', title: 'Atomic Bomb', description: 'Nuclear weapons end WWII.' },
    { year: '1946', title: 'ENIAC', description: 'First general-purpose electronic computer.' },
    { year: '1946', title: 'Fender & Dior', description: 'Leo Fender (guitars) and Christian Dior (fashion) launch.' },
    { year: '1947', title: 'Transistor', description: 'Bell Labs invents the transistor.' },
    { year: '1948', title: 'Puma & Adidas', description: 'Dassler brothers found rival shoe companies.' },
    { year: '1949', title: 'NATO', description: 'North Atlantic Treaty Organization formed.' },
  ];

  return (
    <PageContainer>
      <SEO
        title="1900-1950 Era"
        description="The first half of the 20th century: Flight, Physics, and World Wars"
        keywords="1900s, wright brothers, relativity, penicillin, nuclear power"
      />

      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>1900-1950 Era</Title>
        <Subtitle>
          An era of rapid innovation that brought flight, mass production, life-saving medicine,
          and the atomic age.
        </Subtitle>
      </Header>

      <Grid>
        <TechnologyCard title="Airplanes" year="1903" description="Humanity takes flight." inventor="Wright Brothers" />
        <TechnologyCard title="Model T" year="1908" description="Automobiles for the masses." inventor="Henry Ford" />
        <TechnologyCard title="Penicillin" year="1928" description="First true antibiotic." inventor="Alexander Fleming" />
        <TechnologyCard title="Nuclear Power" year="1942" description="Unlocking the atom." inventor="Enrico Fermi" />
        <TechnologyCard title="Transistor" year="1947" description="Foundation of modern electronics." inventor="Bardeen/Brattain/Shockley" />
        <TechnologyCard title="Radio" year="1901" description="Mass media begins." inventor="Guglielmo Marconi" />
        <TechnologyCard title="Theory of Relativity" year="1905" description="Redefining space and time." inventor="Albert Einstein" />
        <TechnologyCard title="Television" year="1927" description="Electronic TV demonstrated." inventor="Philo Farnsworth" />
        <TechnologyCard title="Radar" year="1935" description="Seeing with radio waves." inventor="Robert Watson-Watt" />
        <TechnologyCard title="Helicopter" year="1939" description="Vertical flight achieved." inventor="Igor Sikorsky" />
        <TechnologyCard title="Computer (ENIAC)" year="1946" description="Electronic computing begins." inventor="Mauchly & Eckert" />
        <TechnologyCard title="Electric Guitar" year="1946" description="Fender revolutionizes music." inventor="Leo Fender" />
      </Grid>

      <YouTubeEmbed videoId="WfGMYdalClU" title="Greatest Inventions of the 20th Century" />
      <Timeline events={timelineEvents} title="1900-1950 Timeline" />
    </PageContainer>
  );
};

export default Era1900;
