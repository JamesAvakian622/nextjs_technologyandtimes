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

const Era1800s = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '1800s Era - Technology And Times',
    description: 'Explore groundbreaking inventions from the 1800s including the telephone, light bulb, internal combustion engine, and phonograph',
  };

  const timelineEvents = [
    { year: '1804', title: 'Steam Locomotive', description: 'First steam railway journey by Richard Trevithick.' },
    { year: '1810', title: 'Canning', description: 'Nicolas Appert invents food preservation method.' },
    { year: '1825', title: 'Clarks', description: 'Cyrus and James Clark found shoe company in UK.' },
    { year: '1826', title: 'Photography', description: 'Joseph Nicéphore Niépce takes first permanent photograph.' },
    { year: '1833', title: 'Martin Guitars', description: 'C.F. Martin establishes company in US.' },
    { year: '1837', title: 'Telegraph & Hermès', description: 'Morse patent; Hermès founded in Paris.' },
    { year: '1846', title: 'Saxophone', description: 'Adolphe Sax patents the saxophone.' },
    { year: '1847', title: 'Great Inventors Born', description: 'Thomas Edison and Alexander Graham Bell born.' },
    { year: '1851', title: 'Singer Sewing Machine', description: 'Isaac Singer revolutionizes garment industry.' },
    { year: '1853', title: 'Levi\'s & Steinway', description: 'Levi Strauss denim and Steinway pianos founded.' },
    { year: '1854', title: 'Louis Vuitton', description: 'Luxury trunk maker founded in Paris.' },
    { year: '1856', title: 'Pasteurization', description: 'Louis Pasteur discovers bacteria pasteurization.' },
    { year: '1859', title: 'Origin of Species', description: 'Charles Darwin publishes theory of evolution.' },
    { year: '1863', title: 'Slavery Abolished', description: 'Emancipation Proclamation in US.' },
    { year: '1865', title: 'Mendel\'s Genetics', description: 'Gregor Mendel establishes laws of heredity.' },
    { year: '1866', title: 'Nestlé', description: 'Henri Nestlé forms food company.' },
    { year: '1869', title: 'Transcontinental RR', description: 'Railroad connects US East and West coasts.' },
    { year: '1876', title: 'Telephone', description: 'Alexander Graham Bell patents the telephone.' },
    { year: '1877', title: 'Phonograph', description: 'Edison invents sound recording.' },
    { year: '1879', title: 'Light Bulb', description: 'Edison perfects incandescent light bulb.' },
    { year: '1885', title: 'Automobile', description: 'Karl Benz patents first gasoline car.' },
    { year: '1886', title: 'Coca-Cola', description: 'John Pemberton invents Coca-Cola.' },
    { year: '1887', title: 'Yamaha', description: 'Torakusu Yamaha begins instrument production.' },
    { year: '1888', title: 'Kodak Camera', description: 'George Eastman launches consumer photography.' },
    { year: '1891', title: 'Motion Pictures', description: 'Edison develops Kinetoscope.' },
    { year: '1895', title: 'X-Rays', description: 'Wilhelm Röntgen discovers X-ray imaging.' },
    { year: '1898', title: 'Marie Curie', description: 'Discovers radium and polonium.' }
  ];

  return (
    <PageContainer>
      <SEO
        title="1800s Era"
        description="The century of the Industrial Revolution, electricity, and communication"
        keywords="1800s, industrial revolution, telephone, light bulb, inventions"
        jsonLd={jsonLd}
      />

      <Header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Title>The 1800s Era</Title>
        <Subtitle>
          The Industrial Revolution brought unprecedented technological advancement,
          transforming communication, transportation, and daily life forever.
        </Subtitle>
      </Header>




      <Grid>
        <TechnologyCard title="Telephone" year="1876" description="Revolutionized global communication." inventor="Alexander Graham Bell" />
        <TechnologyCard title="Light Bulb" year="1879" description="Brought electric light to the world." inventor="Thomas Edison" />
        <TechnologyCard title="Automobile" year="1885" description="First gasoline-powered car." inventor="Karl Benz" />
        <TechnologyCard title="Phonograph" year="1877" description="Recorded sound for the first time." inventor="Thomas Edison" />
        <TechnologyCard title="Photography" year="1826/1839" description="Capturing reality on film." inventor="Niépce & Daguerre" />
        <TechnologyCard title="Telegraph" year="1837" description="Instant long-distance messaging." inventor="Samuel Morse" />
        <TechnologyCard title="Steam Engine" year="1804" description="Powered the Industrial Revolution." inventor="Watt/Trevithick" />
        <TechnologyCard title="Sewing Machine" year="1851" description="Industrialized clothing production." inventor="Isaac Singer" />
        <TechnologyCard title="Coca-Cola" year="1886" description="World's most famous soft drink." inventor="John Pemberton" />
        <TechnologyCard title="X-Rays" year="1895" description="Medical imaging revolution." inventor="Wilhelm Röntgen" />
        <TechnologyCard title="Radio" year="1896" description="Wireless communication begins." inventor="Guglielmo Marconi" />
        <TechnologyCard title="Motion Pictures" year="1891" description="Birth of the film industry." inventor="Edison/Lumière" />
      </Grid>

      <YouTubeEmbed
        videoId="NBSqA3e3p6M"
        title="19th Century Inventions"
      />

      <Timeline
        events={timelineEvents}
        title="1800s Timeline"
      />
    </PageContainer>
  );
};

export default Era1800s;
