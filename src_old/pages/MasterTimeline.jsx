import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Timeline from '../components/Timeline';

const PageContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 900px;
  margin: 0 auto;
  line-height: 1.6;
`;

const MasterTimeline = () => {
    const masterTimelineEvents = [
        // 1850s-1870s
        { year: '1876', title: 'Telephone', description: 'Alexander Graham Bell invents the telephone, revolutionizing long-distance communication.' },
        { year: '1877', title: 'Phonograph', description: 'Thomas Edison creates the first device to record and play back sound.' },
        { year: '1879', title: 'Light Bulb', description: 'Edison develops the practical incandescent light bulb.' },

        // 1880s-1890s
        { year: '1876', title: 'Internal Combustion Engine', description: 'Nikolaus Otto invents the four-stroke engine, powering the automotive revolution.' },
        { year: '1888', title: 'Kodak Camera', description: 'George Eastman introduces roll film cameras, democratizing photography.' },

        // 1900s-1920s
        { year: '1903', title: 'Airplane', description: 'Wright Brothers achieve powered flight at Kitty Hawk.' },
        { year: '1920s', title: 'Radio Broadcasting', description: 'Commercial radio brings news and entertainment to millions.' },
        { year: '1927', title: 'Television', description: 'Philo Farnsworth demonstrates electronic television.' },
        { year: '1928', title: 'Penicillin', description: 'Alexander Fleming discovers antibiotics, transforming medicine.' },

        // 1930s-1940s
        { year: '1942', title: 'Nuclear Power', description: 'First controlled nuclear chain reaction achieved.' },
        { year: '1945', title: 'ENIAC Computer', description: 'First general-purpose electronic digital computer.' },
        { year: '1947', title: 'Transistor', description: 'Revolutionary component enabling modern electronics.' },

        // 1950s
        { year: '1954', title: 'Color Television', description: 'RCA introduces color TV broadcasts.' },
        { year: '1957', title: 'Sputnik Satellite', description: 'First artificial satellite launches the space age.' },
        { year: '1958', title: 'Microchip', description: 'Integrated circuit invented, enabling computer revolution.' },

        // 1960s
        { year: '1961', title: 'Space Exploration', description: 'Yuri Gagarin becomes first human in space.' },
        { year: '1963', title: 'Cassette Tape', description: 'Compact audio format makes music portable.' },
        { year: '1969', title: 'Moon Landing', description: 'Apollo 11 lands humans on the Moon.' },
        { year: '1969', title: 'ARPANET', description: 'Precursor to the internet connects first computers.' },

        // 1970s
        { year: '1973', title: 'First Mobile Call', description: 'Martin Cooper makes first handheld cell phone call.' },
        { year: '1975', title: 'Digital Camera', description: 'Steven Sasson creates first digital camera at Kodak.' },
        { year: '1976', title: 'Apple Computer', description: 'Apple I brings computing to hobbyists.' },
        { year: '1979', title: 'Sony Walkman', description: 'Portable music player transforms personal audio.' },

        // 1980s
        { year: '1981', title: 'IBM PC', description: 'Personal computer becomes business standard.' },
        { year: '1982', title: 'Compact Disc', description: 'Digital audio quality reaches consumers.' },
        { year: '1983', title: 'Commercial Cell Phone', description: 'Motorola DynaTAC becomes first commercial mobile phone.' },
        { year: '1984', title: 'Macintosh', description: 'Apple introduces graphical user interface to masses.' },
        { year: '1989', title: 'Game Boy', description: 'Nintendo brings portable gaming mainstream.' },
        { year: '1989', title: 'World Wide Web', description: 'Tim Berners-Lee invents the WWW.' },

        // 1990s
        { year: '1991', title: 'Linux', description: 'Open-source operating system launched.' },
        { year: '1995', title: 'DVD', description: 'Digital video disc revolutionizes home entertainment.' },
        { year: '1996', title: 'Palm Pilot', description: 'PDA brings digital organization to pockets.' },
        { year: '1998', title: 'Google Search', description: 'Google transforms internet search.' },

        // 2000s
        { year: '2001', title: 'iPod', description: '1,000 songs in your pocket transforms music industry.' },
        { year: '2004', title: 'Facebook', description: 'Social media begins connecting the world.' },
        { year: '2006', title: 'Blu-ray', description: 'High-definition optical disc format.' },
        { year: '2007', title: 'iPhone', description: 'Smartphone revolution begins with multi-touch interface.' },
        { year: '2007', title: 'Kindle', description: 'E-reader makes digital books mainstream.' },
        { year: '2008', title: 'Android', description: 'Open mobile OS enables diverse smartphone ecosystem.' },

        // 2010s
        { year: '2010', title: 'iPad', description: 'Tablet computing creates new device category.' },
        { year: '2012', title: 'CRISPR', description: 'Gene-editing technology revolutionizes biotechnology.' },
        { year: '2015', title: 'Apple Watch', description: 'Smartwatch brings computing to wrists.' },
        { year: '2016', title: 'AI Breakthrough', description: 'AlphaGo defeats world champion, showcasing AI power.' },

        // 2020s
        { year: '2019', title: '5G Networks', description: 'Fifth-generation wireless enables ultra-fast mobile internet.' },
        { year: '2020', title: 'Cloud Computing Dominance', description: 'Remote work accelerates cloud adoption.' },
        { year: '2022', title: 'ChatGPT', description: 'Large language models bring AI to mainstream.' },
        { year: '2023', title: 'Renewable Energy Growth', description: 'Solar and wind become cost-competitive globally.' },
        { year: '2024', title: 'AI Integration', description: 'AI assistants integrated across consumer devices.' },
        { year: '2025', title: 'Quantum Computing Progress', description: 'Practical quantum computers solve real-world problems.' },
        { year: '2026', title: 'Next Generation', description: 'Emerging technologies continue to transform our world.' },
    ];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Master Timeline of Technology 1850-2026',
        description: 'Comprehensive timeline of major technological innovations from 1850 to 2026',
    };

    return (
        <PageContainer>
            <SEO
                title="Master Timeline 1850-2026"
                description="Comprehensive timeline of major technological innovations from 1850 to 2026"
                keywords="technology timeline, innovation history, technology evolution, inventions timeline"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Title>Master Timeline of Technology</Title>
                <Subtitle>
                    A comprehensive journey through 176 years of innovation, from the telephone to artificial intelligence.
                    Explore the inventions and discoveries that shaped our modern world.
                </Subtitle>
            </Header>

            <Timeline
                events={masterTimelineEvents}
                title="1850 - 2026: The Complete Technology Timeline"
            />
        </PageContainer>
    );
};

export default MasterTimeline;
