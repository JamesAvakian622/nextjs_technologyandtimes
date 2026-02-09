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

const Era1990 = () => {
  const timelineEvents = [
    { year: '1990', title: 'World Wide Web', description: 'First web page served at CERN.' },
    { year: '1990', title: 'Hubble Telescope', description: 'Launched into orbit, revolutionizing astronomy.' },
    { year: '1990', title: 'Human Genome Project', description: 'Biologists begin mapping human DNA.' },
    { year: '1991', title: 'Linux', description: 'Linus Torvalds releases Linux kernel.' },
    { year: '1992', title: 'Text Messaging', description: 'First SMS sent: "Merry Christmas".' },
    { year: '1993', title: 'Web Browser', description: 'Mosaic browser makes Web accessible.' },
    { year: '1993', title: 'BAPE', description: 'Streetwear brand founded in Tokyo.' },
    { year: '1994', title: 'Amazon', description: 'Jeff Bezos founds online bookstore.' },
    { year: '1995', title: 'DVD', description: 'Digital Video Disc format announced.' },
    { year: '1995', title: 'eBay & Craigslist', description: 'Online auctions and classifieds begin.' },
    { year: '1995', title: 'Java', description: 'Sun Microsystems releases Java language.' },
    { year: '1996', title: 'Deep Blue', description: 'IBM computer defeats chess champion Kasparov.' },
    { year: '1996', title: 'Dolly the Sheep', description: 'First mammal cloned from adult cell.' },
    { year: '1996', title: 'Under Armour', description: 'Kevin Plank founds athletic wear brand.' },
    { year: '1997', title: 'Wi-Fi', description: '802.11 standard released.' },
    { year: '1997', title: 'Netflix', description: 'DVD rental service founded.' },
    { year: '1998', title: 'Google', description: 'Page and Brin incorporate Google.' },
    { year: '1998', title: 'ISS', description: 'International Space Station construction begins.' },
    { year: '1999', title: 'Napster', description: 'P2P file sharing disrupt music industry.' },
    { year: '2000', title: 'GPS', description: 'GPS signal made accurate for civilians.' },
    { year: '2001', title: 'Wikipedia', description: 'Online encyclopedia launches.' },
    { year: '2001', title: 'iPod', description: 'Apple revolutionizes digital music.' },
    { year: '2002', title: 'SpaceX', description: 'Elon Musk founds space transport company.' },
    { year: '2002', title: 'Crocs', description: 'Foam clog shoes introduced.' },
    { year: '2003', title: 'LinkedIn', description: 'Professional social network launches.' },
    { year: '2003', title: 'Human Genome', description: 'Human Genome Project completed.' },
    { year: '2004', title: 'Facebook', description: 'Social network launches at Harvard.' },
    { year: '2004', title: 'Gmail', description: 'Google launches email with 1GB storage.' },
    { year: '2005', title: 'YouTube', description: 'First video uploaded: "Me at the zoo".' },
    { year: '2006', title: 'Twitter', description: 'Microblogging platform launches.' },
    { year: '2007', title: 'iPhone', description: 'Apple reinvents the smartphone.' },
    { year: '2008', title: 'Tesla Roadster', description: 'First highway-legal electric car produced.' },
    { year: '2008', title: 'App Store', description: 'Apple launches mobile app ecosystem.' },
    { year: '2008', title: 'Android', description: 'Google releases mobile operating system.' },
    { year: '2009', title: 'Bitcoin', description: 'Satoshi Nakamoto mines genesis block.' },
  ];

  return (
    <PageContainer>
      <SEO
        title="1990-2010 Era"
        description="The Information Age: Internet, Genomics, and Mobile Revolution"
        keywords="1990s, 2000s, internet, google, iphone, facebook, genome"
      />

      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>1990-2010 Era</Title>
        <Subtitle>
          The internet revolution connected the world, while personal computing and mobile
          technology became ubiquitous.
        </Subtitle>
      </Header>

      <Grid>
        <TechnologyCard title="World Wide Web" year="1990" description="Global information network." inventor="Tim Berners-Lee" />
        <TechnologyCard title="Hubble Telescope" year="1990" description="Window to the universe." inventor="NASA/ESA" />
        <TechnologyCard title="Smartphone" year="2007" description="Pocket-sized computer." inventor="Apple (iPhone)" />
        <TechnologyCard title="Search Engine" year="1998" description="Organizing world's information." inventor="Google" />
        <TechnologyCard title="Facebook (Meta)" year="2004" description="Connecting people globally." inventor="Mark Zuckerberg" />
        <TechnologyCard title="LinkedIn" year="2003" description="Professional networking." inventor="Reid Hoffman et al." />
        <TechnologyCard title="Human Genome" year="2003" description="Decoding life's blueprint." inventor="International Science" />
        <TechnologyCard title="E-Commerce" year="1994" description="Online shopping revolution." inventor="Amazon" />
        <TechnologyCard title="YouTube" year="2005" description="Broadcast yourself." inventor="Steve Chen et al." />
        <TechnologyCard title="Twitter (X)" year="2006" description="What's happening now." inventor="Jack Dorsey et al." />
        <TechnologyCard title="GPS" year="2000" description="Global positioning for all." inventor="US DoD" />
        <TechnologyCard title="MP3 Player" year="2001" description="1,000 songs in your pocket." inventor="Apple (iPod)" />
        <TechnologyCard title="Electric Car" year="2008" description="EV revolution begins." inventor="Tesla" />
        <TechnologyCard title="Cryptocurrency" year="2009" description="Decentralized digital money." inventor="Satoshi Nakamoto" />
      </Grid>

      <YouTubeEmbed videoId="9hIQjrMHTv4" title="History of the Internet" />

      <Timeline events={timelineEvents} title="1990-2010 Timeline" />
    </PageContainer>
  );
};

export default Era1990;
