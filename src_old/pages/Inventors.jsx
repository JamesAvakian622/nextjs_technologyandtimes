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

const Inventors = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Inventors & Scientists',
        description: 'Explore the brilliant minds who changed the world',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Person', name: 'Thomas Edison' },
            { '@type': 'Person', name: 'Nikola Tesla' },
            { '@type': 'Person', name: 'Albert Einstein' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800', title: 'Laboratory', description: 'Science lab' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800', title: 'Research', description: 'Scientific research' },
        { url: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=800', title: 'Microscope', description: 'Lab equipment' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Technology', description: 'Innovation' },
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800', title: 'Physics', description: 'Scientific discovery' },
        { url: 'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?w=800', title: 'Chemistry', description: 'Experiments' },
        { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', title: 'Learning', description: 'Education' },
        { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800', title: 'Robotics', description: 'Modern invention' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200', title: 'Renaissance', description: '1400s - Da Vinci, Galileo era' },
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=1200', title: 'Newton', description: '1687 - Laws of physics' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200', title: 'Electricity', description: '1800s - Edison, Tesla' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200', title: 'Relativity', description: '1905 - Einstein transforms physics' },
        { url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200', title: 'Modern Era', description: 'Present - AI and innovation' }
    ];

    const timelineEvents = [
        { year: '1452', title: 'Leonardo da Vinci', description: 'Renaissance polymath, artist, inventor born in Italy.' },
        { year: '1543', title: 'Copernicus', description: 'Heliocentric model - Earth orbits the Sun.' },
        { year: '1609', title: 'Galileo Telescope', description: 'Observes Jupiter\'s moons, confirms heliocentrism.' },
        { year: '1643', title: 'Isaac Newton Born', description: 'Laws of motion, gravity, calculus.' },
        { year: '1706', title: 'Benjamin Franklin', description: 'Lightning rod, bifocals, Franklin stove.' },
        { year: '1752', title: 'Electricity', description: 'Franklin\'s kite experiment proves lightning is electrical.' },
        { year: '1769', title: 'Steam Engine', description: 'James Watt improves the steam engine.' },
        { year: '1831', title: 'Electromagnetic Induction', description: 'Faraday discovers electricity generation.' },
        { year: '1847', title: 'Edison & Bell Born', description: 'Thomas Edison and Alexander Graham Bell born.' },
        { year: '1856', title: 'Nikola Tesla Born', description: 'Serbian-American inventor, 300+ patents.' },
        { year: '1859', title: 'Darwin Evolution', description: 'On the Origin of Species published.' },
        { year: '1869', title: 'Periodic Table', description: 'Mendeleev organizes chemical elements.' },
        { year: '1876', title: 'Telephone', description: 'Alexander Graham Bell patents the telephone.' },
        { year: '1877', title: 'Phonograph', description: 'Edison invents device to record sound.' },
        { year: '1879', title: 'Light Bulb', description: 'Edison perfects incandescent light bulb.' },
        { year: '1885', title: 'Automobile', description: 'Karl Benz patents the gasoline car.' },
        { year: '1886', title: 'Westinghouse Electric', description: 'George Westinghouse champions AC power.' },
        { year: '1888', title: 'AC Power System', description: 'Tesla\'s alternating current demonstrated.' },
        { year: '1891', title: 'Tesla Coil', description: 'High-voltage electricity transformer.' },
        { year: '1892', title: 'General Electric', description: 'Edison\'s companies merge to form GE.' },
        { year: '1895', title: 'X-Rays', description: 'Wilhelm Röntgen discovers X-ray imaging.' },
        { year: '1898', title: 'Marie Curie', description: 'Discovers radioactivity, polonium, radium.' },
        { year: '1901', title: 'Marconi Radio', description: 'First transatlantic radio transmission.' },
        { year: '1903', title: 'Wright Brothers Flight', description: 'First powered airplane at Kitty Hawk.' },
        { year: '1905', title: 'Einstein Relativity', description: 'E=mc², special relativity, photoelectric effect.' },
        { year: '1908', title: 'Ford Model T', description: 'Assembly line production begins.' },
        { year: '1913', title: 'Bohr Atomic Model', description: 'Niels Bohr describes atomic structure.' },
        { year: '1928', title: 'Penicillin', description: 'Alexander Fleming discovers first antibiotic.' },
        { year: '1938', title: 'Nuclear Fission', description: 'Hahn & Strassmann split the atom.' },
        { year: '1945', title: 'Nuclear Age', description: 'First atomic bomb; nuclear power follows.' },
        { year: '1947', title: 'Transistor', description: 'Bell Labs invents the transistor.' },
        { year: '1953', title: 'DNA Structure', description: 'Watson & Crick describe DNA double helix.' },
        { year: '1957', title: 'Sputnik', description: 'First artificial satellite launched.' },
        { year: '1969', title: 'Moon Landing', description: 'Apollo 11, Neil Armstrong walks on Moon.' },
        { year: '1971', title: 'Microprocessor', description: 'Intel 4004 - computer on a chip.' },
        { year: '1989', title: 'World Wide Web', description: 'Tim Berners-Lee invents the Web.' },
        { year: '2012', title: 'Higgs Boson', description: 'CERN confirms God Particle.' },
        { year: '2022', title: 'ChatGPT', description: 'AI language models go mainstream.' }
    ];

    return (
        <PageContainer>
            <SEO title="Inventors & Scientists" description="Explore brilliant minds who changed the world" keywords="inventors, scientists, Edison, Tesla, Einstein, Newton" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Inventors & Scientists</Title>
                <Subtitle>Brilliant minds who transformed civilization through innovation, discovery, and pursuit of knowledge.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Leonardo da Vinci" year="1452-1519" description="Renaissance polymath, artist, inventor." inventor="Italian" />
                <TechnologyCard title="Isaac Newton" year="1643-1727" description="Laws of motion, gravity, calculus." inventor="English" />
                <TechnologyCard title="Benjamin Franklin" year="1706-1790" description="Electricity experiments, lightning rod, bifocals, Franklin stove." inventor="American" />
                <TechnologyCard title="Thomas Edison" year="1847-1931" description="1,093 patents: light bulb, phonograph, motion picture camera, power stations." inventor="American" />
                <TechnologyCard title="Edison's Electric Light" year="1879" description="Practical incandescent light bulb that burned for 1,200 hours." inventor="Thomas Edison" />
                <TechnologyCard title="Edison Phonograph" year="1877" description="First device to record and replay sound using tin foil cylinders." inventor="Thomas Edison" />
                <TechnologyCard title="Edison Motion Pictures" year="1891" description="Kinetoscope and movie camera launched the film industry." inventor="Thomas Edison" />
                <TechnologyCard title="General Electric" year="1892" description="Founded by Edison's companies, now global electrical giant." inventor="Edison/Morgan" />
                <TechnologyCard title="Nikola Tesla" year="1856-1943" description="AC electricity, Tesla coil, radio, 300+ patents." inventor="Serbian-American" />
                <TechnologyCard title="Westinghouse Electric" year="1886" description="George Westinghouse championed Tesla's AC power system." inventor="George Westinghouse" />
                <TechnologyCard title="AC Power System" year="1888" description="Tesla's alternating current powers the modern electrical grid." inventor="Nikola Tesla" />
                <TechnologyCard title="Tesla Coil" year="1891" description="Resonant transformer circuit producing high-voltage electricity." inventor="Nikola Tesla" />
                <TechnologyCard title="Marie Curie" year="1867-1934" description="Radioactivity, discovered polonium and radium, 2 Nobel Prizes." inventor="Polish-French" />
                <TechnologyCard title="Albert Einstein" year="1879-1955" description="Relativity, E=mc², photoelectric effect, Nobel Prize 1921." inventor="German-American" />
                <TechnologyCard title="Alexander Graham Bell" year="1847-1922" description="Telephone, Bell Telephone Company (became AT&T)." inventor="Scottish-American" />
                <TechnologyCard title="Guglielmo Marconi" year="1874-1937" description="Radio telegraphy, transatlantic radio, Nobel Prize 1909." inventor="Italian" />
                <TechnologyCard title="Wright Brothers" year="1903" description="First powered airplane flight at Kitty Hawk." inventor="American" />
                <TechnologyCard title="Henry Ford" year="1863-1947" description="Assembly line, Model T, Ford Motor Company." inventor="American" />
            </Grid>
            <YouTubeEmbed videoId="I_YyACPCvQg" title="Inventors" />
            <Timeline events={timelineEvents} title="Inventors Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Inventors" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Inventors" images={carouselImages} />
        </PageContainer>
    );
};

export default Inventors;
