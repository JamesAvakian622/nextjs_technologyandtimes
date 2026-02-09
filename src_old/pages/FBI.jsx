import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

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

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const FBI = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=800', title: 'FBI Headquarters', description: 'J. Edgar Hoover Building in Washington, D.C.' },
        { url: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=800', title: 'FBI Badge', description: 'Official FBI Special Agent badge' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Federal Investigation', description: 'FBI agents conducting investigation' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800', title: 'Forensic Lab', description: 'FBI forensic laboratory analysis' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800', title: 'FBI Academy', description: 'Training facility in Quantico, Virginia' },
        { url: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=800', title: 'Digital Forensics', description: 'Cybercrime investigation unit' },
        { url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800', title: 'Press Conference', description: 'FBI Director addressing media' },
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800', title: 'Law Enforcement', description: 'FBI working with local police' },
        { url: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=800', title: 'Evidence Collection', description: 'Crime scene investigation' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'FBI Files', description: 'Case files and documentation' },
        { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800', title: 'Task Force', description: 'Joint task force operations' },
        { url: 'https://images.unsplash.com/photo-1551836022-8b2c64f91ba2?w=800', title: 'Surveillance', description: 'Counter-intelligence operations' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1200', title: 'FBI Founded', description: '1908 - Bureau of Investigation established under Attorney General Bonaparte' },
        { url: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=1200', title: 'J. Edgar Hoover Era', description: '1924 - Hoover becomes Director, transforms the Bureau into modern FBI' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'War on Crime', description: '1930s - FBI takes on gangsters like Dillinger, Pretty Boy Floyd, Machine Gun Kelly' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200', title: 'WWII Counter-Intelligence', description: '1940s - FBI hunts Nazi spies and saboteurs on American soil' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1200', title: 'FBI Academy Opens', description: '1972 - Quantico training facility established for elite agent training' },
        { url: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=1200', title: 'Modern FBI', description: '2001-Present - Focus shifts to counterterrorism and cybercrime' }
    ];

    const timelineEvents = [
        {
            year: '1908',
            title: 'Bureau of Investigation Founded',
            description: 'Attorney General Charles Bonaparte creates Bureau of Investigation under President Theodore Roosevelt. Initially had 34 agents investigating federal crimes.'
        },
        {
            year: '1924',
            title: 'J. Edgar Hoover Becomes Director',
            description: 'At age 29, Hoover takes charge. He modernizes the Bureau with fingerprint files, crime labs, and training academies. Serves as Director for 48 years until 1972.'
        },
        {
            year: '1932',
            title: 'FBI Crime Lab Established',
            description: 'Scientific Crime Detection Laboratory opens. Pioneers forensic science including fingerprint analysis, ballistics, and document examination.'
        },
        {
            year: '1935',
            title: 'Renamed Federal Bureau of Investigation',
            description: 'Bureau officially becomes the FBI. This decade sees battles against famous gangsters: John Dillinger, Bonnie and Clyde, Machine Gun Kelly, Pretty Boy Floyd.'
        },
        {
            year: '1939-1945',
            title: 'WWII Counter-Intelligence',
            description: 'FBI hunts Nazi spies and saboteurs. Operation Pastorius captures German saboteurs. Domestic security becomes major focus.'
        },
        {
            year: '1950s-1960s',
            title: 'Cold War Era',
            description: 'FBI focuses on Soviet espionage. Controversial COINTELPRO program monitors domestic groups. Civil rights cases investigated.'
        },
        {
            year: '1972',
            title: 'FBI Academy Opens at Quantico',
            description: 'State-of-the-art training facility opens in Virginia. Trains FBI agents and law enforcement from around the world. Known for elite behavioral analysis unit.'
        },
        {
            year: '1993',
            title: 'World Trade Center Bombing',
            description: 'FBI investigates first WTC attack. Marks beginning of increased focus on terrorism. Leads to major counterterrorism expansion.'
        },
        {
            year: '2001',
            title: 'Post-9/11 Transformation',
            description: 'FBI restructures to prioritize counterterrorism. National Security Branch created. Intelligence capabilities greatly expanded.'
        },
        {
            year: '2010s-Present',
            title: 'Cybercrime Era',
            description: 'FBI becomes lead agency for cyberattacks, ransomware, election interference. Internet Crime Complaint Center handles millions of reports.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="FBI - Federal Bureau of Investigation"
                description="Explore the history and operations of the FBI, America's premier federal law enforcement agency"
                keywords="FBI, Federal Bureau of Investigation, J. Edgar Hoover, law enforcement, counterterrorism, federal crimes"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🕵️ FBI - Federal Bureau of Investigation</Title>
                <Subtitle>
                    America's principal federal law enforcement agency, protecting the nation from terrorism,
                    espionage, cyberattacks, and major criminal threats since 1908.
                </Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>
                    📸 View Photo Album
                </ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>
                    🎬 View Image Carousel
                </ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard
                    title="🏛️ FBI Founded"
                    year="1908"
                    description="Bureau of Investigation created under Attorney General Charles Bonaparte. Originally 34 agents investigating federal crimes like antitrust, land fraud, and banking violations."
                    inventor="Theodore Roosevelt Administration"
                />

                <TechnologyCard
                    title="👤 J. Edgar Hoover"
                    year="1924-1972"
                    description="Served as FBI Director for 48 years. Modernized the Bureau with fingerprint files, crime labs, and professional training. Controversial legacy includes COINTELPRO surveillance programs."
                    inventor="J. Edgar Hoover"
                />

                <TechnologyCard
                    title="🔬 FBI Crime Lab"
                    year="1932"
                    description="Scientific Crime Detection Laboratory pioneered forensic science. Fingerprint analysis, DNA testing, ballistics, document examination, and digital forensics."
                    inventor="FBI Laboratory Division"
                />

                <TechnologyCard
                    title="🎓 FBI Academy"
                    year="1972"
                    description="Quantico, Virginia training facility. New Agent Training (NAT) program. Behavioral Analysis Unit (BAU) for criminal profiling. Trains agents worldwide."
                    inventor="Quantico, Virginia"
                />

                <TechnologyCard
                    title="🦹 War on Gangsters"
                    year="1930s"
                    description="FBI took down famous criminals: John Dillinger, Bonnie & Clyde, Machine Gun Kelly, Pretty Boy Floyd, Ma Barker gang. 'G-Men' became American heroes."
                    inventor="Public Enemies Era"
                />

                <TechnologyCard
                    title="🕵️ Counter-Intelligence"
                    year="1939-Present"
                    description="From Nazi spies in WWII to Soviet agents in Cold War to modern foreign adversaries. FBI protects against espionage and foreign influence operations."
                    inventor="National Security Branch"
                />

                <TechnologyCard
                    title="🛡️ Counterterrorism"
                    year="2001-Present"
                    description="After 9/11, FBI became lead agency for counterterrorism. Joint Terrorism Task Forces in all 56 field offices. Works with CIA, NSA, and international partners."
                    inventor="National Security Division"
                />

                <TechnologyCard
                    title="💻 Cybercrime Division"
                    year="2002-Present"
                    description="Fights ransomware, hacking, election interference, child exploitation. Internet Crime Complaint Center (IC3). Cyber Action Teams respond globally."
                    inventor="Cyber Division"
                />

                <TechnologyCard
                    title="📋 FBI Structure"
                    year="Present"
                    description="56 Field Offices, 400+ Resident Agencies, 60+ Legal Attaché offices worldwide. Five major branches: National Security, Criminal/Cyber, Intelligence, Science/Tech, Human Resources."
                    inventor="FBI Organization"
                />

                <TechnologyCard
                    title="⚖️ Jurisdiction"
                    year="1908-Present"
                    description="Investigates 200+ federal crime categories: terrorism, espionage, organized crime, white-collar crime, civil rights violations, public corruption, kidnapping, bank robbery."
                    inventor="Federal Law"
                />

                <TechnologyCard
                    title="🤝 Task Forces"
                    year="1980s-Present"
                    description="Joint operations with local/state police, DEA, ATF, Secret Service, and international agencies. Examples: Safe Streets Gang Task Force, Organized Crime Drug Enforcement."
                    inventor="Multi-Agency Cooperation"
                />

                <TechnologyCard
                    title="📊 FBI Today"
                    year="2024"
                    description="~35,000 employees including ~13,000 Special Agents. Budget ~$10 billion. Director Christopher Wray (appointed 2017). Top priorities: terrorism, China threat, cybercrime."
                    inventor="Modern FBI"
                />
            </Grid>

            <YouTubeEmbed
                videoId="TVijFxBFg90"
                title="FBI - Federal Bureau of Investigation"
            />

            <Timeline events={timelineEvents} title="FBI History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="FBI - Federal Bureau of Investigation"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="FBI - Federal Bureau of Investigation"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default FBI;
