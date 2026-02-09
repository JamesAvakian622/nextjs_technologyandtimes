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

const ModalOverlay = styled(motion.div)`position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: #000000; z-index: 1000; display: flex; flex-direction: column; overflow-y: auto; padding: 2rem;`;
const ModalHeader = styled.div`display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; position: sticky; top: 60px; background: rgba(0, 0, 0, 0.95); padding: 1rem; border-radius: 0.5rem; z-index: 10;`;
const ModalTitle = styled.h2`color: white; font-size: 1.5rem;`;
const CloseButton = styled.button`background: ${({ theme }) => theme.colors.primary}; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; &:hover { opacity: 0.8; }`;
const ModalSection = styled.div`margin-bottom: 2rem;`;
const ModalSectionTitle = styled.h3`color: white; font-size: 1.25rem; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid ${({ theme }) => theme.colors.primary};`;
const ModalGrid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1.5rem;`;

const BrandCard = styled.a`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.25rem;
    text-align: center;
    transition: all 0.3s;
    cursor: pointer;
    text-decoration: none;
    display: block;
    &:hover { transform: scale(1.03); box-shadow: 0 8px 32px rgba(0,0,0,0.3); }
`;

const BrandEmoji = styled.div`font-size: 2rem; margin-bottom: 0.5rem;`;
const BrandName = styled.h4`color: ${({ theme }) => theme.colors.text}; font-size: 0.9rem; margin-bottom: 0.25rem;`;
const BrandYear = styled.span`color: ${({ theme }) => theme.colors.primary}; font-size: 0.75rem; font-weight: 600;`;

const Automobiles = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isTrademarksOpen, setIsTrademarksOpen] = useState(false);
    const [isManufacturersOpen, setIsManufacturersOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', title: 'Bugatti Luxury Sports Car', description: 'Sleek European modern sports car' },
        { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', title: 'Porsche German Sports Car', description: 'High-performance vehicle' },
        { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800', title: 'Yellow Sports Car', description: 'Bold colored performance vehicle' },
        { url: 'https://images.pexels.com/photos/19067358/pexels-photo-19067358.jpeg', title: 'Corvette Sports Car', description: 'Classic American sports car' },
        { url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800', title: 'Camaro Averican Performance Car', description: 'High-performance automobile' },
        { url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800', title: 'Blue BMW', description: 'German luxury sedan' },
        { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800', title: 'Mustang Sports Car', description: 'Classic Ford vintage automobile' },
        { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', title: 'Mercedes-Benz Luxary car', description: 'Modern vehicle' },
        { url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800', title: 'Mc Laren Supercar', description: 'Exotic supercar' },
        { url: 'https://images.pexels.com/photos/14648071/pexels-photo-14648071.jpeg', title: 'Tesla Luxary car', description: 'Modern American EV vehicle' },

        { url: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800', title: 'Mercedes-Benz Car', description: 'German luxury sports car' },
        { url: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800', title: 'Classic Automobile', description: 'Early automotive craftsmanship' },
        { url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800', title: 'Classic Italian Ferrari', description: 'Golden era styling' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200', title: 'Classic Era', description: 'Vintage automobiles from early days' },
        { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200', title: 'Modern Performance', description: 'Sports cars combine power with luxury' },
        { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200', title: 'Sports Car Design', description: 'Bold colors and aerodynamic shapes' },
        { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200', title: 'GT Performance', description: 'German luxury cars ' },
        { url: 'https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg', title: 'Tesla Performance', description: 'American EVs transforming the industry' },
        { url: 'https://images.pexels.com/photos/34193458/pexels-photo-34193458.jpeg', title: 'Volkswagen EV vehicle', description: 'EVs transforming the industry' },

    ];

    const timelineEvents = [
        { year: '1885', title: 'First Automobile', description: 'Karl Benz created the first true automobile.' },
        { year: '1903', title: 'Ford Motor Company', description: 'Henry Ford established Ford Motor Company.' },
        { year: '1908', title: 'Model T Ford', description: 'Henry Ford introduced the Model T.' },
        { year: '1908', title: 'General Motors Founded', description: 'William Durant founded GM.' },
        { year: '1925', title: 'Chrysler Corporation', description: 'Walter Chrysler founded Chrysler.' },
        { year: '1950s', title: 'American Muscle Era', description: 'Powerful V8 engines introduced.' },
        { year: '1960s', title: 'Muscle Car Wars', description: 'Mustang, Camaro, Charger compete.' },
        { year: '1997', title: 'Toyota Prius', description: 'First mass-produced hybrid.' },
        { year: '2012', title: 'Tesla Model S', description: 'Luxury all-electric sedan.' },
        { year: '2020s', title: 'Electric Transition', description: 'Major automakers invest in EVs.' }
    ];

    return (
        <PageContainer>
            <SEO title="Automobiles" description="Explore automobile evolution from first cars to electric supercars" keywords="automobile history, cars, sports cars, electric vehicles" />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚗 The Evolution of Automobiles</Title>
                <Subtitle>From horseless carriages to electric hypercars, explore the history of automotive innovation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsTrademarksOpen(true)}>™️ Trademark Logos</ActionButton>
                <ActionButton onClick={() => setIsManufacturersOpen(true)}>🏭 All Manufacturers</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Benz Patent-Motorwagen" year="1885" description="World's first true automobile with internal combustion engine." inventor="Karl Benz" />
                <TechnologyCard title="Ford Motor Company" year="1903-Present" description="Revolutionized manufacturing with assembly line. Mustang, F-150." inventor="Henry Ford" />
                <TechnologyCard title="General Motors" year="1908-Present" description="World's largest automaker for decades. Corvette, Camaro, Silverado." inventor="William Durant" />
                <TechnologyCard title="Stellantis (Chrysler)" year="1925-Present" description="Chrysler-Fiat-PSA merger. Jeep, Ram, Dodge Charger." inventor="Walter Chrysler" />
                <TechnologyCard title="Chevrolet Corvette" year="1953-Present" description="America's sports car icon. 70 years of performance evolution." inventor="Chevrolet / GM" />
                <TechnologyCard title="Ford Mustang" year="1964-Present" description="Legendary pony car. 60 years defining American muscle." inventor="Ford" />
                <TechnologyCard title="Toyota" year="1937-Present" description="World's largest automaker. Pioneered hybrid with Prius." inventor="Kiichiro Toyoda" />
                <TechnologyCard title="Honda" year="1948-Present" description="Reliability and innovation. Civic, Accord, CR-V, NSX." inventor="Soichiro Honda" />
                <TechnologyCard title="Tesla" year="2003-Present" description="Electric vehicle revolution. Model S, Model 3, Cybertruck." inventor="Elon Musk" />
            </Grid>

            <YouTubeEmbed videoId="LGJbxUVYpBk" title="The Unthinkable Has Arrived | Corvette ZR1" />
            <Timeline events={timelineEvents} title="Automobile Evolution Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Automobiles" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Automobiles" images={carouselImages} />

            {/* Trademarks Modal */}
            <AnimatePresence>
                {isTrademarksOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>™️ Automobile Trademark Logos</ModalTitle>
                            <CloseButton onClick={() => setIsTrademarksOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <ModalSection>
                            <ModalSectionTitle>🇺🇸 American Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🔵', name: 'Ford', year: '1903', url: 'https://www.ford.com' },
                                    { emoji: '🔷', name: 'Chevrolet', year: '1911', url: 'https://www.chevrolet.com' },
                                    { emoji: '⬛', name: 'GMC', year: '1911', url: 'https://www.gmc.com' },
                                    { emoji: '💎', name: 'Cadillac', year: '1902', url: 'https://www.cadillac.com' },
                                    { emoji: '🛡️', name: 'Buick', year: '1903', url: 'https://www.buick.com' },
                                    { emoji: '🔴', name: 'Dodge', year: '1900', url: 'https://www.dodge.com' },
                                    { emoji: '🦌', name: 'Ram', year: '2010', url: 'https://www.ramtrucks.com' },
                                    { emoji: '🏔️', name: 'Jeep', year: '1943', url: 'https://www.jeep.com' },
                                    { emoji: '🦅', name: 'Chrysler', year: '1925', url: 'https://www.chrysler.com' },
                                    { emoji: '⚡', name: 'Tesla', year: '2003', url: 'https://www.tesla.com' },
                                    { emoji: '🔶', name: 'Rivian', year: '2009', url: 'https://www.rivian.com' },
                                    { emoji: '🔘', name: 'Lucid', year: '2007', url: 'https://www.lucidmotors.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇩🇪 German Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🔵', name: 'BMW', year: '1916', url: 'https://www.bmw.com' },
                                    { emoji: '⭐', name: 'Mercedes-Benz', year: '1926', url: 'https://www.mercedes-benz.com' },
                                    { emoji: '🔴', name: 'Audi', year: '1909', url: 'https://www.audi.com' },
                                    { emoji: '🟡', name: 'Porsche', year: '1931', url: 'https://www.porsche.com' },
                                    { emoji: '🔷', name: 'Volkswagen', year: '1937', url: 'https://www.volkswagen.com' },
                                    { emoji: '🩸', name: 'Maybach', year: '1909', url: 'https://www.mercedes-benz.com/maybach' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇮🇹 Italian Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🐎', name: 'Ferrari', year: '1939', url: 'https://www.ferrari.com' },
                                    { emoji: '🐂', name: 'Lamborghini', year: '1963', url: 'https://www.lamborghini.com' },
                                    { emoji: '🔱', name: 'Maserati', year: '1914', url: 'https://www.maserati.com' },
                                    { emoji: '🔴', name: 'Alfa Romeo', year: '1910', url: 'https://www.alfaromeo.com' },
                                    { emoji: '🔵', name: 'Fiat', year: '1899', url: 'https://www.fiat.com' },
                                    { emoji: '🏎️', name: 'Pagani', year: '1992', url: 'https://www.pagani.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇬🇧 British Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '👑', name: 'Rolls-Royce', year: '1904', url: 'https://www.rolls-roycemotorcars.com' },
                                    { emoji: '🦅', name: 'Bentley', year: '1919', url: 'https://www.bentleymotors.com' },
                                    { emoji: '🦋', name: 'Aston Martin', year: '1913', url: 'https://www.astonmartin.com' },
                                    { emoji: '🚗', name: 'Jaguar', year: '1922', url: 'https://www.jaguar.com' },
                                    { emoji: '🏔️', name: 'Land Rover', year: '1948', url: 'https://www.landrover.com' },
                                    { emoji: '🟢', name: 'Mini', year: '1959', url: 'https://www.mini.com' },
                                    { emoji: '🏎️', name: 'McLaren', year: '1963', url: 'https://www.mclaren.com' },
                                    { emoji: '🌀', name: 'Lotus', year: '1952', url: 'https://www.lotuscars.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇯🇵 Japanese Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🔴', name: 'Toyota', year: '1937', url: 'https://www.toyota.com' },
                                    { emoji: '🔵', name: 'Honda', year: '1948', url: 'https://www.honda.com' },
                                    { emoji: '🔷', name: 'Nissan', year: '1933', url: 'https://www.nissanusa.com' },
                                    { emoji: '🔹', name: 'Mazda', year: '1920', url: 'https://www.mazda.com' },
                                    { emoji: '⭐', name: 'Subaru', year: '1953', url: 'https://www.subaru.com' },
                                    { emoji: '🔶', name: 'Mitsubishi', year: '1970', url: 'https://www.mitsubishicars.com' },
                                    { emoji: '👑', name: 'Lexus', year: '1989', url: 'https://www.lexus.com' },
                                    { emoji: '♾️', name: 'Infiniti', year: '1989', url: 'https://www.infiniti.com' },
                                    { emoji: '🔸', name: 'Acura', year: '1986', url: 'https://www.acura.com' },
                                    { emoji: '🏎️', name: 'Suzuki', year: '1909', url: 'https://www.globalsuzuki.com/automobile' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🇰🇷 Korean Brands</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🔷', name: 'Hyundai', year: '1967', url: 'https://www.hyundai.com' },
                                    { emoji: '🔴', name: 'Kia', year: '1944', url: 'https://www.kia.com' },
                                    { emoji: '👑', name: 'Genesis', year: '2015', url: 'https://www.genesis.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>

            {/* All Manufacturers Modal */}
            <AnimatePresence>
                {isManufacturersOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>🏭 All Car Manufacturers - From the Beginning</ModalTitle>
                            <CloseButton onClick={() => setIsManufacturersOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any manufacturer to visit their website</p>

                        <ModalSection>
                            <ModalSectionTitle>🕰️ Pioneers (1880s-1910s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🚗', name: 'Benz', year: '1883', url: 'https://www.mercedes-benz.com' },
                                    { emoji: '🔵', name: 'Daimler', year: '1890', url: 'https://www.mercedes-benz.com' },
                                    { emoji: '🔴', name: 'Fiat', year: '1899', url: 'https://www.fiat.com' },
                                    { emoji: '🏎️', name: 'Oldsmobile', year: '1897', url: 'https://www.gm.com' },
                                    { emoji: '💎', name: 'Cadillac', year: '1902', url: 'https://www.cadillac.com' },
                                    { emoji: '🔵', name: 'Ford', year: '1903', url: 'https://www.ford.com' },
                                    { emoji: '🛡️', name: 'Buick', year: '1903', url: 'https://www.buick.com' },
                                    { emoji: '👑', name: 'Rolls-Royce', year: '1904', url: 'https://www.rolls-roycemotorcars.com' },
                                    { emoji: '🔷', name: 'Chevrolet', year: '1911', url: 'https://www.chevrolet.com' },
                                    { emoji: '🔘', name: 'Audi', year: '1909', url: 'https://www.audi.com' },
                                    { emoji: '🔴', name: 'Alfa Romeo', year: '1910', url: 'https://www.alfaromeo.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🏭 Golden Era (1920s-1950s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🦅', name: 'Bentley', year: '1919', url: 'https://www.bentleymotors.com' },
                                    { emoji: '🔹', name: 'Mazda', year: '1920', url: 'https://www.mazda.com' },
                                    { emoji: '🦅', name: 'Chrysler', year: '1925', url: 'https://www.chrysler.com' },
                                    { emoji: '⭐', name: 'Mercedes-Benz', year: '1926', url: 'https://www.mercedes-benz.com' },
                                    { emoji: '🟡', name: 'Porsche', year: '1931', url: 'https://www.porsche.com' },
                                    { emoji: '🔷', name: 'Nissan', year: '1933', url: 'https://www.nissanusa.com' },
                                    { emoji: '🔷', name: 'Volkswagen', year: '1937', url: 'https://www.volkswagen.com' },
                                    { emoji: '🔴', name: 'Toyota', year: '1937', url: 'https://www.toyota.com' },
                                    { emoji: '🐎', name: 'Ferrari', year: '1939', url: 'https://www.ferrari.com' },
                                    { emoji: '🔵', name: 'Honda', year: '1948', url: 'https://www.honda.com' },
                                    { emoji: '🏔️', name: 'Land Rover', year: '1948', url: 'https://www.landrover.com' },
                                    { emoji: '🌀', name: 'Lotus', year: '1952', url: 'https://www.lotuscars.com' },
                                    { emoji: '⭐', name: 'Subaru', year: '1953', url: 'https://www.subaru.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🚀 Modern Era (1960s-1990s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🟢', name: 'Mini', year: '1959', url: 'https://www.mini.com' },
                                    { emoji: '🐂', name: 'Lamborghini', year: '1963', url: 'https://www.lamborghini.com' },
                                    { emoji: '🏎️', name: 'McLaren', year: '1963', url: 'https://www.mclaren.com' },
                                    { emoji: '🔷', name: 'Hyundai', year: '1967', url: 'https://www.hyundai.com' },
                                    { emoji: '🔸', name: 'Acura', year: '1986', url: 'https://www.acura.com' },
                                    { emoji: '👑', name: 'Lexus', year: '1989', url: 'https://www.lexus.com' },
                                    { emoji: '♾️', name: 'Infiniti', year: '1989', url: 'https://www.infiniti.com' },
                                    { emoji: '🏎️', name: 'Pagani', year: '1992', url: 'https://www.pagani.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>⚡ Electric & Modern (2000s-Today)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '⚡', name: 'Tesla', year: '2003', url: 'https://www.tesla.com' },
                                    { emoji: '🔶', name: 'Rivian', year: '2009', url: 'https://www.rivian.com' },
                                    { emoji: '🦌', name: 'Ram', year: '2010', url: 'https://www.ramtrucks.com' },
                                    { emoji: '👑', name: 'Genesis', year: '2015', url: 'https://www.genesis.com' },
                                    { emoji: '🔘', name: 'Lucid', year: '2007', url: 'https://www.lucidmotors.com' },
                                    { emoji: '🔵', name: 'Polestar', year: '2017', url: 'https://www.polestar.com' },
                                    { emoji: '🟢', name: 'VinFast', year: '2017', url: 'https://www.vinfast.com' },
                                    { emoji: '🔷', name: 'BYD', year: '2003', url: 'https://www.byd.com' }
                                ].map((brand) => (
                                    <BrandCard key={brand.name} href={brand.url} target="_blank" rel="noopener noreferrer">
                                        <BrandEmoji>{brand.emoji}</BrandEmoji>
                                        <BrandName>{brand.name}</BrandName>
                                        <BrandYear>Est. {brand.year}</BrandYear>
                                    </BrandCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Automobiles;
