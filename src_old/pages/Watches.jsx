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

const SectionTitle = styled.h2`
    font-size: 1.75rem;
    color: ${({ theme }) => theme.colors.text};
    margin: 3rem 0 1.5rem;
    text-align: center;
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`;

const ModalOverlay = styled(motion.div)`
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

const ModalHeader = styled.div`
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

const ModalTitle = styled.h2`color: white; font-size: 1.5rem;`;
const CloseButton = styled.button`background: ${({ theme }) => theme.colors.primary}; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; &:hover { opacity: 0.8; }`;
const ModalSection = styled.div`margin-bottom: 2rem;`;
const ModalSectionTitle = styled.h3`color: white; font-size: 1.25rem; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid ${({ theme }) => theme.colors.primary};`;
const ModalGrid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.5rem;`;

const ModalCard = styled.a`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    transition: all 0.3s;
    cursor: pointer;
    text-decoration: none;
    display: block;
    &:hover { transform: scale(1.03); box-shadow: 0 8px 32px rgba(0,0,0,0.3); }
`;

const CardEmoji = styled.div`font-size: 2.5rem; margin-bottom: 0.5rem;`;
const CardName = styled.h4`color: ${({ theme }) => theme.colors.text}; font-size: 0.95rem; margin-bottom: 0.25rem;`;
const CardYear = styled.span`color: ${({ theme }) => theme.colors.primary}; font-size: 0.8rem; font-weight: 600;`;

const Watches = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isMensOpen, setIsMensOpen] = useState(false);
    const [isWomensOpen, setIsWomensOpen] = useState(false);
    const [isBrandsOpen, setIsBrandsOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800', title: 'Luxury Watch', description: 'Fine timepiece' },
        { url: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800', title: 'Rolex', description: 'Oyster Perpetual' },
        { url: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800', title: 'Chronograph', description: 'Sports timing' },
        { url: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800', title: 'Dress Watch', description: 'Elegant design' },
        { url: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800', title: 'Dive Watch', description: 'Water resistant' },
        { url: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800', title: 'Vintage Watch', description: 'Classic styling' },
        { url: 'https://images.unsplash.com/photo-1594576722512-582bcd46fba3?w=800', title: 'Smart Watch', description: 'Modern technology' },
        { url: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800', title: 'Ladies Watch', description: 'Women\'s timepiece' },
        { url: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800', title: 'Gold Watch', description: 'Precious metal' },
        { url: 'https://images.unsplash.com/photo-1509941943102-10c232fc06e0?w=800', title: 'Skeleton Watch', description: 'Movement visible' },
        { url: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800', title: 'Pilot Watch', description: 'Aviation style' },
        { url: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800', title: 'Racing Watch', description: 'Motorsport timing' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=1200', title: 'First Watches', description: '1500s - Portable clocks become wristwear' },
        { url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200', title: 'Cartier Santos', description: '1904 - First modern wristwatch' },
        { url: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200', title: 'Rolex Oyster', description: '1926 - First waterproof watch' },
        { url: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=1200', title: 'Chronograph Era', description: '1920s - Sports timing develops' },
        { url: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=1200', title: 'Dive Watches', description: '1953 - Rolex Submariner debuts' },
        { url: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=1200', title: 'Quartz Revolution', description: '1969 - Seiko Astron changes industry' },
        { url: 'https://images.pexels.com/photos/4070966/pexels-photo-4070966.jpeg', title: 'Smartwatch Era', description: '2015 - Apple Watch launches' },
        { url: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=1200', title: 'Modern Luxury', description: 'Present - Watches as investments' }
    ];

    const timelineEvents = [
        { year: '1510', title: 'First Watches', description: 'Peter Henlein creates first portable timepieces in Nuremberg.' },
        { year: '1755', title: 'Vacheron Constantin', description: 'Oldest watchmaker still in operation founded.' },
        { year: '1775', title: 'Breguet Founded', description: 'Abraham-Louis Breguet, father of modern watchmaking.' },
        { year: '1833', title: 'Jaeger-LeCoultre', description: 'Antoine LeCoultre founds historic manufacture.' },
        { year: '1839', title: 'Patek Philippe', description: 'Founded in Geneva, ultimate luxury brand.' },
        { year: '1848', title: 'Omega Founded', description: 'Louis Brandt creates La Generale Watch Co.' },
        { year: '1860', title: 'TAG Heuer', description: 'Edouard Heuer founds chronograph specialist.' },
        { year: '1875', title: 'Audemars Piguet', description: 'Founded in Le Brassus, Switzerland.' },
        { year: '1884', title: 'Breitling', description: 'Founded as chronograph and aviation watch specialist.' },
        { year: '1905', title: 'Rolex Founded', description: 'Hans Wilsdorf founds Rolex in London.' },
        { year: '1904', title: 'Cartier Santos', description: 'First modern wristwatch for aviator Alberto Santos-Dumont.' },
        { year: '1913', title: 'First Chronograph', description: 'Breitling creates first wrist chronograph.' },
        { year: '1926', title: 'Rolex Oyster', description: 'First waterproof wristwatch patented.' },
        { year: '1931', title: 'Rolex Perpetual', description: 'First self-winding mechanism.' },
        { year: '1953', title: 'Rolex Submariner', description: 'Iconic dive watch with 100m depth rating.' },
        { year: '1957', title: 'Omega Speedmaster', description: 'Later becomes the "Moonwatch."' },
        { year: '1960', title: 'Deepest Dive', description: 'Rolex Deep Sea Special reaches Mariana Trench (10,916m).' },
        { year: '1969', title: 'Quartz Revolution', description: 'Seiko Astron first quartz wristwatch.' },
        { year: '1972', title: 'Audemars Royal Oak', description: 'First luxury steel sports watch.' },
        { year: '2012', title: 'Rolex Deepsea Challenge', description: 'James Cameron dives to 10,898m with Rolex.' },
        { year: '2015', title: 'Apple Watch', description: 'Smartwatch era begins.' },
        { year: 'Present', title: 'Watch Renaissance', description: 'Mechanical watches valued as art and investments.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Watches & Timepieces"
                description="Explore the history of watches from the first portable clocks to modern luxury timepieces"
                keywords="watches, Rolex, Cartier, Omega, Patek Philippe, chronograph, dive watch, luxury watches"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⌚ Watches & Timepieces</Title>
                <Subtitle>From the first portable clocks to luxury wristwatches, explore 500 years of horological innovation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsMensOpen(true)}>👔 Men's Watches</ActionButton>
                <ActionButton onClick={() => setIsWomensOpen(true)}>👗 Women's Jewelry</ActionButton>
                <ActionButton onClick={() => setIsBrandsOpen(true)}>🏛️ Watch Manufacturers</ActionButton>
            </ButtonGroup>

            <SectionTitle>📜 Watch History Milestones</SectionTitle>
            <Grid>
                <TechnologyCard title="First Portable Watches" year="1510" description="Peter Henlein creates 'Nuremberg Eggs' - first portable timepieces." inventor="Peter Henlein" />
                <TechnologyCard title="Cartier Santos" year="1904" description="First modern wristwatch designed for aviator Alberto Santos-Dumont." inventor="Louis Cartier" />
                <TechnologyCard title="Rolex Founded" year="1905" description="Hans Wilsdorf founds Rolex in London. Moves to Geneva 1919." inventor="Hans Wilsdorf" />
                <TechnologyCard title="First Wrist Chronograph" year="1913" description="Breitling creates first wristwatch with stopwatch function." inventor="Breitling" />
                <TechnologyCard title="Rolex Oyster" year="1926" description="First waterproof wristwatch. Mercedes Gleitze swims English Channel wearing one." inventor="Rolex" />
                <TechnologyCard title="Self-Winding Watch" year="1931" description="Rolex Perpetual - first successful automatic winding mechanism." inventor="Rolex" />
                <TechnologyCard title="Rolex Submariner" year="1953" description="Legendary dive watch. 100m water resistance. Still iconic today." inventor="Rolex" />
                <TechnologyCard title="Omega Speedmaster" year="1957" description="First watch on the Moon (1969). NASA-certified for space missions." inventor="Omega" />
                <TechnologyCard title="Deepest Watch Dive" year="1960" description="Rolex Deep Sea Special reaches 10,916m in Mariana Trench with Piccard & Walsh." inventor="Rolex" />
                <TechnologyCard title="Quartz Revolution" year="1969" description="Seiko Astron - first quartz wristwatch. Disrupts Swiss industry." inventor="Seiko" />
                <TechnologyCard title="Royal Oak" year="1972" description="Audemars Piguet creates first luxury steel sports watch. Designed by Gérald Genta." inventor="Audemars Piguet" />
                <TechnologyCard title="Apple Watch" year="2015" description="Smartwatch era begins. Now world's best-selling watch brand." inventor="Apple" />
            </Grid>

            <SectionTitle>👑 Luxury Watch Brands</SectionTitle>
            <Grid>
                <TechnologyCard title="Patek Philippe" year="1839" description="Ultimate luxury. Most expensive watches at auction. Nautilus, Calatrava." inventor="Geneva, Switzerland" />
                <TechnologyCard title="Rolex" year="1905" description="Most recognized luxury brand. Submariner, Daytona, Datejust, GMT-Master." inventor="Geneva, Switzerland" />
                <TechnologyCard title="Audemars Piguet" year="1875" description="Royal Oak iconic. High complications. Le Brassus manufacture." inventor="Le Brassus, Switzerland" />
                <TechnologyCard title="Vacheron Constantin" year="1755" description="Oldest watchmaker. Ultra-thin movements. Overseas, Patrimony." inventor="Geneva, Switzerland" />
                <TechnologyCard title="Omega" year="1848" description="Moonwatch, James Bond. Seamaster, Speedmaster, Constellation." inventor="Biel, Switzerland" />
                <TechnologyCard title="Cartier" year="1847" description="Jeweler-watchmaker. Santos, Tank, Ballon Bleu." inventor="Paris, France" />
                <TechnologyCard title="TAG Heuer" year="1860" description="Chronograph pioneer. Monaco, Carrera, Aquaracer." inventor="La Chaux-de-Fonds" />
                <TechnologyCard title="Breitling" year="1884" description="Aviation watches. Navitimer, Chronomat. All COSC certified." inventor="Grenchen, Switzerland" />
            </Grid>

            <YouTubeEmbed videoId="FB4nNTRjHs4" title="History of Watches" />
            <Timeline events={timelineEvents} title="Watch History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Watches & Timepieces" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Watches & Timepieces" images={carouselImages} />

            {/* Men's Watches Modal */}
            <AnimatePresence>
                {isMensOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>👔 Men's Watches</ModalTitle>
                            <CloseButton onClick={() => setIsMensOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any brand to visit their website</p>

                        <ModalSection>
                            <ModalSectionTitle>👑 Luxury Watches ($10,000+)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '👑', name: 'Patek Philippe', url: 'https://www.patek.com' },
                                    { emoji: '⌚', name: 'Rolex', url: 'https://www.rolex.com' },
                                    { emoji: '🔷', name: 'Audemars Piguet', url: 'https://www.audemarspiguet.com' },
                                    { emoji: '⭐', name: 'Vacheron Constantin', url: 'https://www.vacheron-constantin.com' },
                                    { emoji: '💎', name: 'A. Lange & Söhne', url: 'https://www.alange-soehne.com' },
                                    { emoji: '🏔️', name: 'Jaeger-LeCoultre', url: 'https://www.jaeger-lecoultre.com' },
                                    { emoji: '🕐', name: 'Breguet', url: 'https://www.breguet.com' },
                                    { emoji: '🌙', name: 'Blancpain', url: 'https://www.blancpain.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Luxury</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🔥 Premium Watches ($2,000-$10,000)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🌊', name: 'Omega', url: 'https://www.omegawatches.com' },
                                    { emoji: '🐆', name: 'Cartier', url: 'https://www.cartier.com' },
                                    { emoji: '🏎️', name: 'TAG Heuer', url: 'https://www.tagheuer.com' },
                                    { emoji: '✈️', name: 'Breitling', url: 'https://www.breitling.com' },
                                    { emoji: '🏔️', name: 'IWC', url: 'https://www.iwc.com' },
                                    { emoji: '🌹', name: 'Tudor', url: 'https://www.tudorwatch.com' },
                                    { emoji: '🔔', name: 'Bell & Ross', url: 'https://www.bellross.com' },
                                    { emoji: '🦅', name: 'Longines', url: 'https://www.longines.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Premium</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>⚡ Affordable Watches (Under $2,000)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🌊', name: 'Seiko', url: 'https://www.seikowatches.com' },
                                    { emoji: '🇯🇵', name: 'Citizen', url: 'https://www.citizenwatch.com' },
                                    { emoji: '🏔️', name: 'Tissot', url: 'https://www.tissotwatches.com' },
                                    { emoji: '🔵', name: 'Hamilton', url: 'https://www.hamiltonwatch.com' },
                                    { emoji: '🎯', name: 'Oris', url: 'https://www.oris.ch' },
                                    { emoji: '⭐', name: 'Casio G-Shock', url: 'https://www.g-shock.com' },
                                    { emoji: '🔴', name: 'Orient', url: 'https://www.orient-watch.com' },
                                    { emoji: '🪖', name: 'Timex', url: 'https://www.timex.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Affordable</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>

            {/* Women's Jewelry Modal */}
            <AnimatePresence>
                {isWomensOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>👗 Women's Watches & Jewelry</ModalTitle>
                            <CloseButton onClick={() => setIsWomensOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any brand to visit their website</p>

                        <ModalSection>
                            <ModalSectionTitle>⌚ Women's Watch Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🐆', name: 'Cartier', url: 'https://www.cartier.com' },
                                    { emoji: '💙', name: 'Tiffany & Co.', url: 'https://www.tiffany.com' },
                                    { emoji: '🌸', name: 'Chanel', url: 'https://www.chanel.com/watches' },
                                    { emoji: '💎', name: 'Chopard', url: 'https://www.chopard.com' },
                                    { emoji: '⌚', name: 'Rolex Lady', url: 'https://www.rolex.com' },
                                    { emoji: '🌊', name: 'Omega', url: 'https://www.omegawatches.com' },
                                    { emoji: '🌹', name: 'Bulgari', url: 'https://www.bulgari.com' },
                                    { emoji: '🔮', name: 'Hermès', url: 'https://www.hermes.com/watches' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Watches</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>📿 Necklaces & Chains</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💙', name: 'Tiffany & Co.', url: 'https://www.tiffany.com' },
                                    { emoji: '🐆', name: 'Cartier', url: 'https://www.cartier.com' },
                                    { emoji: '🟢', name: 'Bulgari', url: 'https://www.bulgari.com' },
                                    { emoji: '🍀', name: 'Van Cleef & Arpels', url: 'https://www.vancleefarpels.com' },
                                    { emoji: '💎', name: 'Harry Winston', url: 'https://www.harrywinston.com' },
                                    { emoji: '🔮', name: 'Pandora', url: 'https://www.pandora.net' },
                                    { emoji: '🌸', name: 'Kendra Scott', url: 'https://www.kendrascott.com' },
                                    { emoji: '✨', name: 'Mejuri', url: 'https://www.mejuri.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Necklaces</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>💎 Earrings</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💎', name: 'Tiffany & Co.', url: 'https://www.tiffany.com' },
                                    { emoji: '👑', name: 'Cartier', url: 'https://www.cartier.com' },
                                    { emoji: '🌹', name: 'Bulgari', url: 'https://www.bulgari.com' },
                                    { emoji: '✨', name: 'Swarovski', url: 'https://www.swarovski.com' },
                                    { emoji: '🔗', name: 'David Yurman', url: 'https://www.davidyurman.com' },
                                    { emoji: '💜', name: 'Mikimoto', url: 'https://www.mikimoto.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Earrings</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>⌚ Bracelets & Arm Wear</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🐆', name: 'Cartier Love', url: 'https://www.cartier.com' },
                                    { emoji: '🔗', name: 'David Yurman', url: 'https://www.davidyurman.com' },
                                    { emoji: '🔮', name: 'Pandora', url: 'https://www.pandora.net' },
                                    { emoji: '🍀', name: 'Van Cleef & Arpels', url: 'https://www.vancleefarpels.com' },
                                    { emoji: '💙', name: 'Tiffany & Co.', url: 'https://www.tiffany.com' },
                                    { emoji: '✨', name: 'Alex and Ani', url: 'https://www.alexandani.com' },
                                    { emoji: '🌿', name: 'John Hardy', url: 'https://www.johnhardy.com' },
                                    { emoji: '💎', name: 'Ippolita', url: 'https://www.ippolita.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Bracelets</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>

            {/* Watch Manufacturers Modal */}
            <AnimatePresence>
                {isBrandsOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>🏛️ Watch Manufacturers by Country</ModalTitle>
                            <CloseButton onClick={() => setIsBrandsOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any brand to visit their website</p>

                        <ModalSection>
                            <ModalSectionTitle>🇨🇭 Swiss Watch Manufacturers</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '👑', name: 'Patek Philippe', year: '1839', url: 'https://www.patek.com' },
                                    { emoji: '⌚', name: 'Rolex', year: '1905', url: 'https://www.rolex.com' },
                                    { emoji: '🔷', name: 'Audemars Piguet', year: '1875', url: 'https://www.audemarspiguet.com' },
                                    { emoji: '⭐', name: 'Vacheron Constantin', year: '1755', url: 'https://www.vacheron-constantin.com' },
                                    { emoji: '🌊', name: 'Omega', year: '1848', url: 'https://www.omegawatches.com' },
                                    { emoji: '🏔️', name: 'IWC', year: '1868', url: 'https://www.iwc.com' },
                                    { emoji: '✈️', name: 'Breitling', year: '1884', url: 'https://www.breitling.com' },
                                    { emoji: '🏎️', name: 'TAG Heuer', year: '1860', url: 'https://www.tagheuer.com' },
                                    { emoji: '🌙', name: 'Blancpain', year: '1735', url: 'https://www.blancpain.com' },
                                    { emoji: '🏔️', name: 'Jaeger-LeCoultre', year: '1833', url: 'https://www.jaeger-lecoultre.com' },
                                    { emoji: '🔔', name: 'Zenith', year: '1865', url: 'https://www.zenith-watches.com' },
                                    { emoji: '🦅', name: 'Longines', year: '1832', url: 'https://www.longines.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Est. {brand.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇩🇪 German Watch Manufacturers</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💎', name: 'A. Lange & Söhne', year: '1845', url: 'https://www.alange-soehne.com' },
                                    { emoji: '🔵', name: 'Glashütte Original', year: '1845', url: 'https://www.glashuette-original.com' },
                                    { emoji: '⚪', name: 'Nomos', year: '1990', url: 'https://www.nomos-glashuette.com' },
                                    { emoji: '🔶', name: 'Junghans', year: '1861', url: 'https://www.junghans.de' },
                                    { emoji: '✈️', name: 'Sinn', year: '1961', url: 'https://www.sinn.de' },
                                    { emoji: '🌊', name: 'Tutima', year: '1927', url: 'https://www.tutima.de' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Est. {brand.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇯🇵 Japanese Watch Manufacturers</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🌊', name: 'Seiko', year: '1881', url: 'https://www.seikowatches.com' },
                                    { emoji: '🇯🇵', name: 'Citizen', year: '1918', url: 'https://www.citizenwatch.com' },
                                    { emoji: '⭐', name: 'Casio', year: '1946', url: 'https://www.casio.com' },
                                    { emoji: '⚡', name: 'G-Shock', year: '1983', url: 'https://www.g-shock.com' },
                                    { emoji: '🔴', name: 'Orient', year: '1950', url: 'https://www.orient-watch.com' },
                                    { emoji: '👑', name: 'Grand Seiko', year: '1960', url: 'https://www.grand-seiko.com' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Est. {brand.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇫🇷 🇮🇹 🇬🇧 🇺🇸 Other Countries</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🐆', name: 'Cartier (France)', year: '1847', url: 'https://www.cartier.com' },
                                    { emoji: '🌸', name: 'Chanel (France)', year: '1987', url: 'https://www.chanel.com' },
                                    { emoji: '🔔', name: 'Bell & Ross (France)', year: '1992', url: 'https://www.bellross.com' },
                                    { emoji: '🇮🇹', name: 'Panerai (Italy)', year: '1860', url: 'https://www.panerai.com' },
                                    { emoji: '🌹', name: 'Bulgari (Italy)', year: '1884', url: 'https://www.bulgari.com' },
                                    { emoji: '🇬🇧', name: 'Bremont (UK)', year: '2002', url: 'https://www.bremont.com' },
                                    { emoji: '🇺🇸', name: 'Hamilton (USA)', year: '1892', url: 'https://www.hamiltonwatch.com' },
                                    { emoji: '🪖', name: 'Timex (USA)', year: '1854', url: 'https://www.timex.com' },
                                    { emoji: '🍎', name: 'Apple Watch (USA)', year: '2015', url: 'https://www.apple.com/watch' }
                                ].map((brand) => (
                                    <ModalCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{brand.emoji}</CardEmoji>
                                        <CardName>{brand.name}</CardName>
                                        <CardYear>Est. {brand.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Watches;
