'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import TechnologyCard from '@/components/TechnologyCard';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import Timeline from '@/components/Timeline';
import PhotoAlbum from '@/components/PhotoAlbum';
import ImageCarousel from '@/components/ImageCarousel';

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
  background: ${({ theme }) => theme.colors.surface};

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

const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', title: 'Bugatti Luxury Sports Car', description: 'Sleek European modern sports car' },
    { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', title: 'Porsche German Sports Car', description: 'High-performance vehicle' },
    { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800', title: 'Yellow Sports Car', description: 'Bold colored performance vehicle' },
    { url: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800', title: 'Camaro American Performance Car', description: 'High-performance automobile' },
    { url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800', title: 'Blue BMW', description: 'German luxury sedan' },
    { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800', title: 'Mustang Sports Car', description: 'Classic Ford vintage automobile' },
    { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', title: 'Mercedes-Benz Luxury car', description: 'Modern vehicle' },
];

const carouselImages = [
    { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200', title: 'Classic Era', description: 'Vintage automobiles from early days' },
    { url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200', title: 'Modern Performance', description: 'Sports cars combine power with luxury' },
    { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200', title: 'Sports Car Design', description: 'Bold colors and aerodynamic shapes' },
    { url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200', title: 'GT Performance', description: 'German luxury cars' },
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

const americanBrands = [
    { emoji: '🔵', name: 'Ford', year: '1903', url: 'https://www.ford.com' },
    { emoji: '🔷', name: 'Chevrolet', year: '1911', url: 'https://www.chevrolet.com' },
    { emoji: '💎', name: 'Cadillac', year: '1902', url: 'https://www.cadillac.com' },
    { emoji: '🔴', name: 'Dodge', year: '1900', url: 'https://www.dodge.com' },
    { emoji: '🏔️', name: 'Jeep', year: '1943', url: 'https://www.jeep.com' },
    { emoji: '⚡', name: 'Tesla', year: '2003', url: 'https://www.tesla.com' },
];

const germanBrands = [
    { emoji: '🔵', name: 'BMW', year: '1916', url: 'https://www.bmw.com' },
    { emoji: '⭐', name: 'Mercedes-Benz', year: '1926', url: 'https://www.mercedes-benz.com' },
    { emoji: '🔴', name: 'Audi', year: '1909', url: 'https://www.audi.com' },
    { emoji: '🟡', name: 'Porsche', year: '1931', url: 'https://www.porsche.com' },
    { emoji: '🔷', name: 'Volkswagen', year: '1937', url: 'https://www.volkswagen.com' },
];

const japaneseBrands = [
    { emoji: '🔴', name: 'Toyota', year: '1937', url: 'https://www.toyota.com' },
    { emoji: '🔵', name: 'Honda', year: '1948', url: 'https://www.honda.com' },
    { emoji: '🔷', name: 'Nissan', year: '1933', url: 'https://www.nissanusa.com' },
    { emoji: '👑', name: 'Lexus', year: '1989', url: 'https://www.lexus.com' },
];

export default function AutomobilesPage() {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isBrandsOpen, setIsBrandsOpen] = useState(false);

    return (
        <PageContainer>
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🚗 The Evolution of Automobiles</Title>
                <Subtitle>From horseless carriages to electric hypercars, explore the history of automotive innovation.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsBrandsOpen(true)}>🏭 All Manufacturers</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Benz Patent-Motorwagen" year="1885" description="World's first true automobile with internal combustion engine." inventor="Karl Benz" />
                <TechnologyCard title="Ford Motor Company" year="1903-Present" description="Revolutionized manufacturing with assembly line. Mustang, F-150." inventor="Henry Ford" />
                <TechnologyCard title="General Motors" year="1908-Present" description="World's largest automaker for decades. Corvette, Camaro, Silverado." inventor="William Durant" />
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

            <AnimatePresence>
                {isBrandsOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>🏭 Automobile Manufacturers</ModalTitle>
                            <CloseButton onClick={() => setIsBrandsOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <ModalSection>
                            <ModalSectionTitle>🇺🇸 American Brands</ModalSectionTitle>
                            <ModalGrid>
                                {americanBrands.map((brand) => (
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
                                {germanBrands.map((brand) => (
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
                                {japaneseBrands.map((brand) => (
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
}
