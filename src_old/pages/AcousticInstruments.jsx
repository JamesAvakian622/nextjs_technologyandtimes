import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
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

const AcousticInstruments = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=800', title: 'Acoustic Guitar', description: 'Classical acoustic guitar' },
        { url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800', title: 'Violin', description: 'Classical violin' },
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800', title: 'Grand Piano', description: 'Concert grand piano' },
        { url: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800', title: 'Drum Kit', description: 'Acoustic drum set' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', title: 'Saxophone', description: 'Alto saxophone' },
        { url: 'https://images.unsplash.com/photo-1558098329-a11cff621064?w=800', title: 'Upright Bass', description: 'Double bass' },
        { url: 'https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=800', title: 'Flute', description: 'Concert flute' },
        { url: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?w=800', title: 'Cello', description: 'Violoncello' },
        { url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800', title: 'Harp', description: 'Concert harp' },
        { url: 'https://images.unsplash.com/photo-1524230659092-07f99a75c013?w=800', title: 'French Horn', description: 'Brass instrument' },
        { url: 'https://images.unsplash.com/photo-1558383813-daddacf05323?w=800', title: 'Clarinet', description: 'Woodwind instrument' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Orchestra', description: 'Classical performance' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200', title: 'Piano Origins', description: '1700 - Bartolomeo Cristofori invents the pianoforte' },
        { url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200', title: 'Violin Family', description: '1550s - Andrea Amati creates the modern violin' },
        { url: 'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=1200', title: 'Acoustic Guitar', description: '1850s - C.F. Martin perfects the steel-string acoustic' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200', title: 'Saxophone', description: '1846 - Adolphe Sax patents his new instrument' },
        { url: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1200', title: 'Modern Drums', description: '1930s - Gene Krupa popularizes the drum solo' },
        { url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200', title: 'Harp', description: 'Ancient origins, refined through centuries' },
        { url: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?w=1200', title: 'String Quartet', description: 'Classical chamber music tradition' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200', title: 'Orchestra Today', description: 'Acoustic instruments in the modern era' }
    ];

    const timelineEvents = [
        { year: '3000 BC', title: 'Harp & Cymbals', description: 'Ancient stringed instruments in Mesopotamia and Egypt.' },
        { year: '1500 BC', title: 'Trumpets', description: 'Metal horns used in ancient Egypt and Greece.' },
        { year: '1550s', title: 'Violin Family', description: 'Andrea Amati creates the modern violin in Cremona.' },
        { year: '1623', title: 'Zildjian', description: 'Cymbal making starts in Constantinople.' },
        { year: '1644', title: 'Stradivarius', description: 'Antonio Stradivari begins crafting legendary violins.' },
        { year: '1700', title: 'Piano', description: 'Cristofori invents the pianoforte in Florence.' },
        { year: '1833', title: 'C.F. Martin', description: 'Martin Guitars founded in America.' },
        { year: '1846', title: 'Saxophone', description: 'Adolphe Sax patents his new instrument.' },
        { year: '1853', title: 'Steinway & Sons', description: 'World\'s finest piano maker founded in NYC.' },
        { year: '1885', title: 'Selmer', description: 'Henri Selmer begins making reeds and woodwinds.' },
        { year: '1887', title: 'Yamaha', description: 'Torakusu Yamaha begins reed organ production.' },
        { year: '1902', title: 'Gibson', description: 'Gibson Mandolin-Guitar Mfg. Co. formed.' },
        { year: '1906', title: 'Paiste', description: 'Michail Toomas Paiste founds cymbal company in Russia.' },
        { year: '1921', title: 'Vibraphone', description: 'Herman Winterhoff creates vibrating bars.' },
        { year: '1946', title: 'Fender', description: 'Leo Fender launches electric instrument company.' },
        { year: 'Present', title: 'Acoustic Renaissance', description: 'Unplugged performances remain popular.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Acoustic Instruments"
                description="History of acoustic musical instruments - piano, violin, guitar, saxophone, and classical instruments"
                keywords="acoustic instruments, piano, violin, guitar, cello, saxophone, drums, classical music, orchestra"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🎻 Acoustic & Orchestral Instruments</Title>
                <Subtitle>From ancient harps to modern concert halls, explore the timeless beauty of acoustic and orchestral musical instruments.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                {/* STRING INSTRUMENTS */}
                <TechnologyCard title="Piano" year="1700" description="Keyboard with hammered strings, foundation of Western classical music." inventor="Bartolomeo Cristofori" />
                <TechnologyCard title="Violin" year="1550s" description="Four-stringed bowed instrument, heart of the orchestra." inventor="Andrea Amati" />
                <TechnologyCard title="Viola" year="1550s" description="Mid-range string instrument, larger than violin with deeper tone." inventor="Italian Luthiers" />
                <TechnologyCard title="Cello" year="1660s" description="Deep-voiced bowed string instrument for classical and modern music." inventor="Italian Luthiers" />
                <TechnologyCard title="Double Bass" year="1600s" description="Largest bowed string instrument, foundation of orchestras and jazz." inventor="European Luthiers" />
                <TechnologyCard title="Harp" year="3000 BC" description="Ancient stringed instrument with celestial, ethereal sound." inventor="Mesopotamia/Egypt" />
                <TechnologyCard title="Acoustic Guitar" year="1850s" description="Steel-string acoustic guitar, essential for folk, country, and rock." inventor="C.F. Martin" />
                <TechnologyCard title="Classical Guitar" year="1800s" description="Nylon-string guitar for classical and flamenco music." inventor="Antonio Torres" />

                {/* WOODWIND INSTRUMENTS */}
                <TechnologyCard title="Flute" year="Ancient" description="Oldest melody instrument, from bone flutes to concert flutes." inventor="Various Cultures" />
                <TechnologyCard title="Piccolo" year="1700s" description="Small, high-pitched flute an octave above the standard flute." inventor="European Makers" />
                <TechnologyCard title="Oboe" year="1600s" description="Double-reed woodwind with a distinctive, penetrating tone." inventor="French Makers" />
                <TechnologyCard title="English Horn" year="1700s" description="Alto oboe with a warmer, more mellow tone than oboe." inventor="European Makers" />
                <TechnologyCard title="Bassoon" year="1600s" description="Double-reed bass woodwind with a rich, dark tone." inventor="European Makers" />
                <TechnologyCard title="Contrabassoon" year="1700s" description="Largest woodwind, sounds an octave below the bassoon." inventor="European Makers" />

                {/* REED INSTRUMENTS */}
                <TechnologyCard title="Clarinet" year="1750s" description="Single-reed woodwind with rich tone, classical and jazz essential." inventor="Johann Denner" />
                <TechnologyCard title="Bass Clarinet" year="1800s" description="Larger clarinet with deep, rich bass tones." inventor="Adolphe Sax" />
                <TechnologyCard title="Saxophone" year="1846" description="Single-reed brass/woodwind hybrid that defined jazz." inventor="Adolphe Sax" />
                <TechnologyCard title="Alto Saxophone" year="1846" description="Most popular sax size, used in jazz, classical, and pop." inventor="Adolphe Sax" />
                <TechnologyCard title="Tenor Saxophone" year="1846" description="Rich-toned saxophone, iconic in jazz and rock." inventor="Adolphe Sax" />
                <TechnologyCard title="Harmonica" year="1821" description="Free-reed mouth organ, essential for blues and folk." inventor="Christian Buschmann" />
                <TechnologyCard title="Accordion" year="1822" description="Bellows-driven free-reed instrument for folk music worldwide." inventor="Cyrill Demian" />

                {/* BRASS INSTRUMENTS */}
                <TechnologyCard title="Trumpet" year="1500 BC" description="Brilliant brass instrument for orchestras, jazz, and popular music." inventor="Ancient Civilizations" />
                <TechnologyCard title="French Horn" year="1700s" description="Mellow brass instrument with a wide tonal range." inventor="German Makers" />
                <TechnologyCard title="Trombone" year="1400s" description="Brass instrument with a slide for continuous pitch changes." inventor="Burgundian Makers" />
                <TechnologyCard title="Tuba" year="1835" description="Largest brass instrument providing bass foundation." inventor="Wilhelm Wieprecht" />
                <TechnologyCard title="Euphonium" year="1843" description="Tenor-voiced brass instrument with a rich, warm sound." inventor="Sommer of Weimar" />
                <TechnologyCard title="Cornet" year="1820s" description="Small brass instrument similar to trumpet, softer tone." inventor="Jean Hilaire Asté" />

                {/* PERCUSSION INSTRUMENTS */}
                <TechnologyCard title="Timpani" year="1400s" description="Tunable orchestral drums providing harmonic bass." inventor="Ottoman Origin" />
                <TechnologyCard title="Snare Drum" year="1300s" description="High-pitched drum with metal wires for sharp sound." inventor="Medieval Europe" />
                <TechnologyCard title="Bass Drum" year="1400s" description="Large drum providing deep, booming foundation." inventor="Turkish/Ottoman" />
                <TechnologyCard title="Cymbals" year="Ancient" description="Metallic percussion for crashes, rides, and hi-hats." inventor="Ancient Turkey" />
                <TechnologyCard title="Xylophone" year="Ancient" description="Wooden bars producing bright, percussive melodies." inventor="Southeast Asia/Africa" />
                <TechnologyCard title="Marimba" year="1500s" description="Large wooden-bar percussion with resonators." inventor="Central America/Africa" />
                <TechnologyCard title="Vibraphone" year="1921" description="Metal bars with motor-driven resonators for vibrato." inventor="Herman Winterhoff" />
                <TechnologyCard title="Glockenspiel" year="1700s" description="Metal bars producing bright, bell-like tones." inventor="German Makers" />
                <TechnologyCard title="Triangle" year="1500s" description="Simple bent metal rod providing high-pitched accents." inventor="European Makers" />
                <TechnologyCard title="Tambourine" year="Ancient" description="Hand percussion with metal jingles, found worldwide." inventor="Various Cultures" />

                {/* 🎹 Famous Manufacturers */}
                <TechnologyCard title="Steinway & Sons" year="1853" description="Premier German-American piano manufacturer." inventor="Heinrich Steinweg" />
                <TechnologyCard title="Yamaha" year="1887" description="Japanese conglomerate. World's largest musical instrument maker." inventor="Torakusu Yamaha" />
                <TechnologyCard title="Selmer Paris" year="1885" description="French high-end woodwind and brass instruments. Iconic saxophones." inventor="Henri Selmer" />
                <TechnologyCard title="Gibson" year="1902" description="American guitar icon. Les Paul, SG ranges." inventor="Orville Gibson" />
                <TechnologyCard title="Fender" year="1946" description="Pioneered mass-produced electric guitars and basses." inventor="Leo Fender" />
                <TechnologyCard title="C.F. Martin & Co." year="1833" description="Oldest American guitar maker. Invented dreadnought guitar." inventor="Christian Frederick Martin" />
                <TechnologyCard title="Stradivarius" year="1644-1737" description="Legendary Italian violin maker. Instruments worth millions." inventor="Antonio Stradivari" />
                <TechnologyCard title="Zildjian" year="1623" description="World's oldest family business. Turkish-American cymbal maker." inventor="Avedis Zildjian" />
                <TechnologyCard title="Paiste" year="1906" description="Swiss-based cymbal maker known for bright, articulate sound." inventor="Michail Toomas Paiste" />
            </Grid>
            <YouTubeEmbed videoId="HPbPg7JT0bM" title="Acoustic & Orchestral Instruments" />
            <Timeline events={timelineEvents} title="Acoustic Instruments Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Acoustic Instruments" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Acoustic Instruments" images={carouselImages} />
        </PageContainer>
    );
};

export default AcousticInstruments;
