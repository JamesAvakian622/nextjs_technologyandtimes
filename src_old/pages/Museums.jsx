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

const Museums = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Museums & Cultural Institutions',
        description: 'Explore the history of museums from ancient collections to modern interactive experiences',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Museum', name: 'The Louvre' },
            { '@type': 'Museum', name: 'British Museum' },
            { '@type': 'Museum', name: 'Smithsonian Institution' },
            { '@type': 'Museum', name: 'Metropolitan Museum of Art' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=800', title: 'Art Gallery', description: 'Exhibition hall' },
        { url: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=800', title: 'The Louvre', description: 'Paris museum' },
        { url: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800', title: 'Museum Interior', description: 'Grand architecture' },
        { url: 'https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=800', title: 'Natural History', description: 'Dinosaur exhibit' },
        { url: 'https://images.unsplash.com/photo-1575223970966-76ae61ee7838?w=800', title: 'Sculpture Gallery', description: 'Classical art' },
        { url: 'https://images.unsplash.com/photo-1605714903851-5e089a2b3426?w=800', title: 'Modern Art', description: 'Contemporary exhibit' },
        { url: 'https://images.unsplash.com/photo-1565060169194-19fabf965741?w=800', title: 'Science Museum', description: 'Interactive displays' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'History Museum', description: 'Historical artifacts' },
        { url: 'https://images.unsplash.com/photo-1541908515666-d33e9e7a2fc3?w=800', title: 'Vatican', description: 'Sistine Chapel' },
        { url: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=800', title: 'MoMA', description: 'New York museum' },
        { url: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800', title: 'Egyptian', description: 'Ancient artifacts' },
        { url: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=800', title: 'Space Museum', description: 'Aviation exhibits' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1575223970966-76ae61ee7838?w=1200', title: 'Ancient Collections', description: '1683 - Ashmolean Museum opens' },
        { url: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=1200', title: 'British Museum', description: '1753 - Founded for public education' },
        { url: 'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=1200', title: 'The Louvre', description: '1793 - Opens as public museum' },
        { url: 'https://images.unsplash.com/photo-1574958269340-fa927503f3dd?w=1200', title: 'Smithsonian', description: '1846 - World\'s largest museum complex' },
        { url: 'https://images.unsplash.com/photo-1554907984-15263bfd63bd?w=1200', title: 'Metropolitan Museum', description: '1870 - NYC\'s premier art museum' },
        { url: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?w=1200', title: 'MoMA', description: '1929 - First modern art museum' },
        { url: 'https://images.unsplash.com/photo-1565060169194-19fabf965741?w=1200', title: 'Science Museums', description: '1900s - Interactive exhibits emerge' },
        { url: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=1200', title: 'Digital Age', description: 'Present - Virtual tours available' }
    ];

    const timelineEvents = [
        { year: '1683', title: 'Ashmolean Museum', description: 'First public museum opens at Oxford University.' },
        { year: '1753', title: 'British Museum', description: 'Founded in London for public education.' },
        { year: '1793', title: 'The Louvre', description: 'Opens as public museum in Paris.' },
        { year: '1846', title: 'Smithsonian', description: 'U.S. institution for knowledge established.' },
        { year: '1870', title: 'Metropolitan Museum', description: 'NYC art museum founded.' },
        { year: '1929', title: 'MoMA', description: 'First modern art museum opens.' },
        { year: '2020s', title: 'Virtual Tours', description: 'Digital access to world museums.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Museums & Cultural Institutions"
                description="Explore the history of museums from ancient collections to modern interactive experiences"
                keywords="museums, art galleries, Louvre, Smithsonian, British Museum, cultural history"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Museums & Cultural Institutions</Title>
                <Subtitle>From ancient royal collections to modern interactive experiences, museums preserve and share humanity's cultural heritage.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="The Louvre" year="1793" description="World's largest art museum in Paris. Home to Mona Lisa." inventor="French Republic" />
                <TechnologyCard title="British Museum" year="1753" description="World history and culture in London. Free admission." inventor="Sir Hans Sloane" />
                <TechnologyCard title="Smithsonian" year="1846" description="World's largest museum complex. 19 museums in DC." inventor="James Smithson" />
                <TechnologyCard title="Metropolitan Museum" year="1870" description="NYC's premier art museum. 2 million works." inventor="Various founders" />
                <TechnologyCard title="Natural History" year="1869" description="Science and nature exhibits worldwide." inventor="Various institutions" />
                <TechnologyCard title="MoMA" year="1929" description="First museum dedicated to modern art." inventor="Lillie P. Bliss, others" />
                <TechnologyCard title="Science Museums" year="1900s+" description="Interactive exhibits on science and technology." inventor="Various" />
                <TechnologyCard title="Virtual Museums" year="2020s" description="Online access and virtual reality tours." inventor="Digital platforms" />
            </Grid>

            <YouTubeEmbed videoId="N33pGhAL4eY" title="The History of Museums" />
            <Timeline events={timelineEvents} title="Museum History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Museums" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Museums" images={carouselImages} />
        </PageContainer>
    );
};

export default Museums;
