import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const TrademarkOverlay = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #000000;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 2rem;
`;

const TrademarkHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    position: sticky;
    top: 60px;
    background: rgba(0, 0, 0, 0.95);
    padding: 1rem;
    border-radius: 0.5rem;
    z-index: 10;
`;

const TrademarkTitle = styled.h2`
    color: white;
    font-size: 1.5rem;
`;

const CloseButton = styled.button`
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    &:hover { opacity: 0.8; }
`;

const TrademarkSection = styled.div`
    margin-bottom: 2rem;
`;

const TrademarkSectionTitle = styled.h3`
    color: white;
    font-size: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`;

const TrademarkGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
`;

const TrademarkCard = styled.a`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    text-decoration: none;
    transition: all 0.3s;
    cursor: pointer;
    display: block;
    &:hover {
        transform: scale(1.05);
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
`;

const TrademarkLogo = styled.div`
    font-size: 3rem;
    margin-bottom: 0.75rem;
`;

const TrademarkName = styled.h4`
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    margin-bottom: 0.25rem;
`;

const TrademarkTM = styled.span`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 600;
`;

const MusicalInstruments = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isTrademarksOpen, setIsTrademarksOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800', title: 'Electric Guitar', description: 'Fender Stratocaster' },
        { url: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800', title: 'Les Paul', description: 'Gibson Les Paul' },
        { url: 'https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=800', title: 'Guitar Amp', description: 'Tube amplifier' },
        { url: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=800', title: 'Acoustic Guitar', description: 'Classical guitar' },
        { url: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800', title: 'Drum Kit', description: 'Full drum set' },
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800', title: 'Piano', description: 'Grand piano' },
        { url: 'https://images.unsplash.com/photo-1558098329-a11cff621064?w=800', title: 'Bass Guitar', description: 'Electric bass' },
        { url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800', title: 'Violin', description: 'String instrument' },
        { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800', title: 'Music Studio', description: 'Recording setup' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Concert', description: 'Live performance' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', title: 'Saxophone', description: 'Jazz instrument' },
        { url: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?w=800', title: 'Guitar Collection', description: 'Multiple guitars' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=1200', title: 'Acoustic Guitar Origins', description: 'Guitar design evolves over centuries' },
        { url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=1200', title: 'Fender Telecaster', description: '1950 - First mass-produced solid-body electric guitar' },
        { url: 'https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=1200', title: 'Gibson Les Paul', description: '1952 - Iconic solid-body guitar design' },
        { url: 'https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=1200', title: 'Fender Stratocaster', description: '1954 - Revolutionary guitar design' },
        { url: 'https://images.unsplash.com/photo-1558098329-a11cff621064?w=1200', title: 'Fender Precision Bass', description: '1951 - First mass-produced electric bass' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200', title: 'Rock Revolution', description: '1960s - Electric guitars define rock music' },
        { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200', title: 'Modern Era', description: 'Digital technology meets classic design' },
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200', title: 'Piano History', description: 'From harpsichord to digital piano' }
    ];

    const timelineEvents = [
        { year: '1700', title: 'Piano Invented', description: 'Bartolomeo Cristofori invents the pianoforte in Italy.' },
        { year: '1931', title: 'First Electric Guitar', description: 'Rickenbacker "Frying Pan" - first commercially successful electric guitar.' },
        { year: '1946', title: 'Fender Founded', description: 'Leo Fender starts Fender Electric Instrument Company in California.' },
        { year: '1947', title: 'Fender Amplifiers', description: 'Fender begins producing guitar amplifiers.' },
        { year: '1950', title: 'Fender Telecaster', description: 'First mass-produced solid-body electric guitar revolutionizes music.' },
        { year: '1951', title: 'Fender Precision Bass', description: 'First mass-produced electric bass guitar.' },
        { year: '1952', title: 'Gibson Les Paul', description: 'Gibson introduces the legendary Les Paul solid-body guitar.' },
        { year: '1954', title: 'Fender Stratocaster', description: 'Iconic double-cutaway design with tremolo system debuts.' },
        { year: '1958', title: 'Gibson Flying V & Explorer', description: 'Radical futuristic guitar designs introduced.' },
        { year: '1959', title: 'Marshall Amplifiers', description: 'Jim Marshall opens his first shop, later creates iconic amps.' },
        { year: '1961', title: 'Gibson SG', description: 'Gibson SG replaces Les Paul as the standard model.' },
        { year: '1964', title: 'Moog Synthesizer', description: 'Robert Moog creates the analog synthesizer, launching electronic music.' },
        { year: '1965', title: 'Fender Rhodes', description: 'Electric piano becomes essential in jazz, soul, and rock.' },
        { year: '1965', title: 'Fender Sold to CBS', description: 'Leo Fender sells company for $13 million.' },
        { year: '1966', title: 'Marshall Stack', description: 'The 100-watt amp stack becomes rock standard.' },
        { year: '1980s', title: 'Superstrat Era', description: 'High-performance guitars with Floyd Rose tremolo systems.' },
        { year: '1985', title: 'Fender Reborn', description: 'Employee buyout saves Fender, begins new era.' },
        { year: '1623', title: 'Zildjian', description: 'Cymbal-making dynasty founded in Constantinople.' },
        { year: '1906', title: 'Paiste', description: 'Michail Toomas Paiste starts cymbal company in Russia.' },
        { year: 'Present', title: 'Modern Era', description: 'Digital modeling and classic reissues coexist.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Musical Instruments"
                description="History of musical instruments - Fender, Gibson, amplifiers, and legendary guitars"
                keywords="musical instruments, Fender, Gibson, Telecaster, Stratocaster, Les Paul, amplifiers, guitars"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎸 Musical Instruments</Title>
                <Subtitle>From the first electric guitars to legendary amplifiers, explore the instruments that shaped modern music.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsTrademarksOpen(true)}>™️ View Trademarks</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Fender Telecaster" year="1950" description="First mass-produced solid-body electric guitar, bright twangy tone." inventor="Leo Fender" />
                <TechnologyCard title="Fender Precision Bass" year="1951" description="First mass-produced electric bass, foundation of modern bass." inventor="Leo Fender" />
                <TechnologyCard title="Gibson Les Paul" year="1952" description="Iconic solid-body guitar with warm, thick humbucker tone." inventor="Gibson / Les Paul" />
                <TechnologyCard title="Fender Stratocaster" year="1954" description="Revolutionary double-cutaway design with tremolo bridge." inventor="Leo Fender" />
                <TechnologyCard title="Gibson SG" year="1961" description="Lighter double-cutaway design, favored in rock and metal." inventor="Gibson" />
                <TechnologyCard title="Gibson ES-335" year="1958" description="First commercial semi-hollowbody guitar, versatile tone." inventor="Gibson" />
                <TechnologyCard title="Fender Jazz Bass" year="1960" description="Offset body bass with dual pickups for jazz and rock." inventor="Leo Fender" />
                <TechnologyCard title="Marshall JTM45" year="1962" description="First Marshall amplifier, launched the British sound." inventor="Jim Marshall" />
                <TechnologyCard title="Fender Twin Reverb" year="1963" description="Legendary clean amplifier with spring reverb." inventor="Fender" />
                <TechnologyCard title="Marshall Amps" year="1965" description="The 100-watt amp that defined rock guitar tone." inventor="Jim Marshall" />
                <TechnologyCard title="Gibson Flying V" year="1958" description="Radical futuristic V-shaped body design." inventor="Gibson" />
                <TechnologyCard title="Fender Jaguar" year="1962" description="Offset body with complex switching, surf rock icon." inventor="Leo Fender" />
                <TechnologyCard title="Piano" year="1700" description="Keyboard instrument with hammered strings, foundation of Western music." inventor="Bartolomeo Cristofori" />
                <TechnologyCard title="Fender Rhodes" year="1965" description="Electric piano with distinctive bell-like tone, jazz and soul icon." inventor="Harold Rhodes" />
                <TechnologyCard title="Moog Synthesizer" year="1964" description="Revolutionary analog synthesizer that created electronic music." inventor="Robert Moog" />
                <TechnologyCard title="Acoustic Guitar" year="1850s" description="Steel-string acoustic guitar, essential folk and country instrument." inventor="C.F. Martin" />
                <TechnologyCard title="Violin" year="1550s" description="Four-stringed bowed instrument, foundation of orchestral music." inventor="Andrea Amati" />
                <TechnologyCard title="Cello" year="1660s" description="Deep-voiced bowed string instrument for classical and modern music." inventor="Italian Luthiers" />
                <TechnologyCard title="Drums" year="Ancient" description="Percussion instruments central to rhythm in all music genres." inventor="Various Cultures" />
                <TechnologyCard title="Saxophone" year="1846" description="Brass/woodwind hybrid popular in jazz, classical, and rock." inventor="Adolphe Sax" />
                <TechnologyCard title="Trumpet" year="1500 BC" description="Brass instrument with brilliant tone for orchestras and jazz." inventor="Ancient Civilizations" />
                <TechnologyCard title="Guitar Center" year="1959" description="First national music retailer chain in America, founded in Hollywood." inventor="Wayne Mitchell" />
                <TechnologyCard title="Sweetwater" year="1979" description="Leading online music retailer known for customer service and expertise." inventor="Chuck Surack" />
                <TechnologyCard title="Reverb.com" year="2013" description="Online marketplace for new, used, and vintage musical instruments." inventor="David Kalt" />
                <TechnologyCard title="Seymour Duncan" year="1976" description="Premium guitar pickups hand-wound in Santa Barbara, powering legendary tones." inventor="Seymour W. Duncan" />
                <TechnologyCard title="Epiphone" year="1873" description="120+ years of guitar making. Affordable Gibson alternatives, legendary archtops." inventor="Anastasios Stathopoulos" />
                <TechnologyCard title="Zildjian" year="1623" description="World's oldest cymbal company, founded in Constantinople." inventor="Avedis Zildjian" />
                <TechnologyCard title="Paiste" year="1906" description="Swiss cymbal maker known for bright, crisp tones." inventor="Michail Toomas Paiste" />
            </Grid>
            <YouTubeEmbed videoId="XOaeyBt6vHM" title="Musical Instruments" />
            <Timeline events={timelineEvents} title="Musical Instruments Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Musical Instruments" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Musical Instruments" images={carouselImages} />

            {/* Trademarks Modal */}
            <AnimatePresence>
                {isTrademarksOpen && (
                    <TrademarkOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <TrademarkHeader>
                            <TrademarkTitle>™️ Musical Instrument Trademarks</TrademarkTitle>
                            <CloseButton onClick={() => setIsTrademarksOpen(false)}>✕ Close</CloseButton>
                        </TrademarkHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🎸 Guitar Manufacturers</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🎸', name: 'Fender', reg: '®', url: 'https://www.fender.com' },
                                    { logo: '🎸', name: 'Gibson', reg: '®', url: 'https://www.gibson.com' },
                                    { logo: '🎸', name: 'Epiphone', reg: '®', url: 'https://www.epiphone.com' },
                                    { logo: '🎸', name: 'PRS', reg: '®', url: 'https://www.prsguitars.com' },
                                    { logo: '🎸', name: 'Ibanez', reg: '®', url: 'https://www.ibanez.com' },
                                    { logo: '🎸', name: 'ESP', reg: '®', url: 'https://www.espguitars.com' },
                                    { logo: '🎸', name: 'Jackson', reg: '®', url: 'https://www.jacksonguitars.com' },
                                    { logo: '🎸', name: 'Gretsch', reg: '®', url: 'https://www.gretschguitars.com' },
                                    { logo: '🎸', name: 'Martin', reg: '®', url: 'https://www.martinguitar.com' },
                                    { logo: '🎸', name: 'Taylor', reg: '®', url: 'https://www.taylorguitars.com' },
                                    { logo: '🎸', name: 'Rickenbacker', reg: '®', url: 'https://www.rickenbacker.com' },
                                    { logo: '🎸', name: 'Schecter', reg: '®', url: 'https://www.schecterguitars.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🔊 Amplifier & Effects Brands</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🔊', name: 'Marshall', reg: '®', url: 'https://www.marshall.com' },
                                    { logo: '🔊', name: 'Vox', reg: '®', url: 'https://www.voxamps.com' },
                                    { logo: '🔊', name: 'Orange', reg: '®', url: 'https://www.orangeamps.com' },
                                    { logo: '🔊', name: 'Mesa/Boogie', reg: '®', url: 'https://www.mesaboogie.com' },
                                    { logo: '🔊', name: 'Peavey', reg: '®', url: 'https://www.peavey.com' },
                                    { logo: '🎛️', name: 'Boss', reg: '®', url: 'https://www.boss.info' },
                                    { logo: '🎛️', name: 'Electro-Harmonix', reg: '®', url: 'https://www.ehx.com' },
                                    { logo: '🎛️', name: 'MXR', reg: '®', url: 'https://www.jimdunlop.com/mxr' },
                                    { logo: '🎛️', name: 'Strymon', reg: '®', url: 'https://www.strymon.net' },
                                    { logo: '🎛️', name: 'Line 6', reg: '®', url: 'https://www.line6.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🥁 Drums & Percussion Brands</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🥁', name: 'Zildjian', reg: '®', url: 'https://www.zildjian.com' },
                                    { logo: '🥁', name: 'Paiste', reg: '®', url: 'https://www.paiste.com' },
                                    { logo: '🥁', name: 'Sabian', reg: '®', url: 'https://www.sabian.com' },
                                    { logo: '🥁', name: 'DW Drums', reg: '®', url: 'https://www.dwdrums.com' },
                                    { logo: '🥁', name: 'Pearl', reg: '®', url: 'https://www.pearldrum.com' },
                                    { logo: '🥁', name: 'Tama', reg: '®', url: 'https://www.tama.com' },
                                    { logo: '🥁', name: 'Ludwig', reg: '®', url: 'https://www.ludwig-drums.com' },
                                    { logo: '🥁', name: 'Gretsch Drums', reg: '®', url: 'https://www.gretschdrums.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🎹 Keyboards & Synths</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🎹', name: 'Yamaha', reg: '®', url: 'https://www.yamaha.com' },
                                    { logo: '🎹', name: 'Roland', reg: '®', url: 'https://www.roland.com' },
                                    { logo: '🎹', name: 'Korg', reg: '®', url: 'https://www.korg.com' },
                                    { logo: '🎹', name: 'Nord', reg: '®', url: 'https://www.nordkeyboards.com' },
                                    { logo: '🎹', name: 'Moog', reg: '®', url: 'https://www.moogmusic.com' },
                                    { logo: '🎹', name: 'Steinway', reg: '®', url: 'https://www.steinway.com' },
                                    { logo: '🎹', name: 'Kawai', reg: '®', url: 'https://www.kawai.com' },
                                    { logo: '🎹', name: 'Casio', reg: '®', url: 'https://www.casio.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🛒 Music Retailers</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🏪', name: 'Guitar Center', reg: '®', url: 'https://www.guitarcenter.com' },
                                    { logo: '🏪', name: 'Sweetwater', reg: '®', url: 'https://www.sweetwater.com' },
                                    { logo: '🏪', name: 'Reverb', reg: '®', url: 'https://www.reverb.com' },
                                    { logo: '🏪', name: "Sam Ash", reg: '®', url: 'https://www.samash.com' },
                                    { logo: '🏪', name: 'Musician\'s Friend', reg: '®', url: 'https://www.musiciansfriend.com' },
                                    { logo: '🏪', name: 'Thomann', reg: '®', url: 'https://www.thomann.de' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>
                    </TrademarkOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default MusicalInstruments;
