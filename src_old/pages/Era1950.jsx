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

const Era1950 = () => {
  const timelineEvents = [
    { year: '1950', title: 'Credit Card', description: 'Diners Club introduces first credit card.' },
    { year: '1951', title: 'Video Tape', description: 'First video tape recorder (VTR) demonstrated.' },
    { year: '1952', title: 'Polio Vaccine', description: 'Jonas Salk develops first polio vaccine.' },
    { year: '1953', title: 'DNA Structure', description: 'Watson and Crick discover the double helix.' },
    { year: '1954', title: 'Solar Cell', description: 'Bell Labs creates practical solar battery.' },
    { year: '1955', title: 'McDonald\'s', description: 'Ray Kroc opens first franchise.' },
    { year: '1956', title: 'Hard Drive', description: 'IBM 305 RAMAC - first HDD (5MB).' },
    { year: '1957', title: 'Sputnik 1', description: 'Soviet Union launches first artificial satellite.' },
    { year: '1958', title: 'Microchip', description: 'Jack Kilby invents integrated circuit.' },
    { year: '1958', title: 'NASA', description: 'National Aeronautics and Space Administration formed.' },
    { year: '1959', title: 'Pacemaker', description: 'First implantable cardiac pacemaker.' },
    { year: '1960', title: 'Laser', description: 'Theodore Maiman operates first functioning laser.' },
    { year: '1961', title: 'Human in Space', description: 'Yuri Gagarin orbits the Earth.' },
    { year: '1962', title: 'LED', description: 'Nick Holonyak Jr. invents visible LED.' },
    { year: '1964', title: 'Nike', description: 'Phil Knight founds Blue Ribbon Sports.' },
    { year: '1964', title: 'BASIC', description: 'Beginner\'s All-purpose Symbolic Instruction Code.' },
    { year: '1965', title: 'PepsiCo', description: 'Pepsi-Cola and Frito-Lay merge.' },
    { year: '1967', title: 'Heart Transplant', description: 'Christiaan Barnard performs first successful transplant.' },
    { year: '1968', title: 'Computer Mouse', description: 'Douglas Engelbart demos the mouse and GUI.' },
    { year: '1969', title: 'Moon Landing', description: 'Apollo 11 lands on the Moon.' },
    { year: '1969', title: 'ARPANET', description: 'Precursor to the Internet created.' },
    { year: '1971', title: 'Microprocessor', description: 'Intel 4004 - first computer on a chip.' },
    { year: '1971', title: 'Email', description: 'Ray Tomlinson sends first networked email.' },
    { year: '1972', title: 'Video Games', description: 'Pong launches video game industry.' },
    { year: '1973', title: 'Cell Phone', description: 'Martin Cooper makes first mobile call.' },
    { year: '1976', title: 'Apple I', description: 'Jobs and Wozniak launch Apple Computer.' },
    { year: '1977', title: 'Star Wars', description: 'A New Hope changes cinema forever.' },
    { year: '1979', title: 'Walkman', description: 'Sony revolutionizes portable music.' },
    { year: '1981', title: 'Space Shuttle', description: 'Columbia makes first orbital flight.' },
    { year: '1981', title: 'MS-DOS', description: 'Microsoft provides OS for IBM PC.' },
    { year: '1983', title: 'Internet (TCP/IP)', description: 'ARPANET switches to TCP/IP.' },
    { year: '1984', title: 'Macintosh', description: 'Apple introduces GUI to the masses.' },
    { year: '1985', title: 'Windows 1.0', description: 'Microsoft releases graphical OS.' },
    { year: '1989', title: 'World Wide Web', description: 'Tim Berners-Lee proposes the Web.' },
    { year: '1989', title: 'Game Boy', description: 'Nintendo creates portable gaming phenomenon.' },
  ];

  return (
    <PageContainer>
      <SEO
        title="1950-1990 Era"
        description="The Digital Revolution: From Transistors to the World Wide Web"
        keywords="1950s, 1960s, 1970s, 1980s, space race, computers, internet"
      />

      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>1950-1990 Era</Title>
        <Subtitle>
          The dawn of the digital age, space exploration, and the technologies that would
          power the information revolution.
        </Subtitle>
      </Header>

      <Grid>
        <TechnologyCard title="Transistor" year="1947" description="Foundation of all modern electronics." inventor="Bell Labs" />
        <TechnologyCard title="DNA Structure" year="1953" description="Double helix discovered." inventor="Watson & Crick" />
        <TechnologyCard title="Sputnik" year="1957" description="Space Age begins." inventor="Soviet Union" />
        <TechnologyCard title="Microchip" year="1958" description="Integrated circuit." inventor="Jack Kilby" />
        <TechnologyCard title="Laser" year="1960" description="Light Amplification by Stimulated Emission." inventor="Theodore Maiman" />
        <TechnologyCard title="Moon Landing" year="1969" description="One small step for man." inventor="NASA/Apollo 11" />
        <TechnologyCard title="Internet (ARPANET)" year="1969" description="Network of networks born." inventor="DARPA" />
        <TechnologyCard title="Microprocessor" year="1971" description="Computer on a chip." inventor="Intel" />
        <TechnologyCard title="Personal Computer" year="1976/1981" description="Computing comes home." inventor="Apple/IBM" />
        <TechnologyCard title="Cell Phone" year="1973/1983" description="Mobile communication." inventor="Martin Cooper (Motorola)" />
        <TechnologyCard title="Space Shuttle" year="1981" description="Reusable spacecraft." inventor="NASA" />
        <TechnologyCard title="World Wide Web" year="1989" description="Information superhighway." inventor="Tim Berners-Lee" />
      </Grid>

      <YouTubeEmbed videoId="xvaEvCNZymo" title="The Space Race Documentary" />

      <Timeline events={timelineEvents} title="1950-1990 Timeline" />
    </PageContainer>
  );
};

export default Era1950;
