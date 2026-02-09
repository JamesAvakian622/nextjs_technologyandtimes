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

const Electronics = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Electronics',
        description: 'Explore the history of consumer electronics',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Electronics' }, { '@type': 'Thing', name: 'Technology' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Circuit', description: 'Circuit board' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', title: 'Chips', description: 'Microchips' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Tech', description: 'Modern electronics' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800', title: 'Audio', description: 'Audio equipment' },
        { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Gaming', description: 'Game console' },
        { url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800', title: 'Laptop', description: 'Computer' },
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Phone', description: 'Smartphone' },
        { url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800', title: 'TV', description: 'Television' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Vacuum Tubes', description: '1900s - First electronic devices' },
        { url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200', title: 'Transistors', description: '1947 - Revolution begins' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200', title: 'Integrated Circuits', description: '1958 - Microchips invented' },
        { url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200', title: 'Digital Age', description: '1980s - Personal electronics' },
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200', title: 'Smart Era', description: 'Present - Connected everything' }
    ];

    const timelineEvents = [
        { year: '1921', title: 'RadioShack', description: 'Hobbyist electronics retailer founded.' },
        { year: '1947', title: 'Transistor', description: 'Bell Labs invention.' },
        { year: '1949', title: 'Circuit City', description: 'Wards Company opens, becomes Circuit City.' },
        { year: '1954', title: 'Magnolia Audio', description: 'High-end audio retailer opens in Seattle.' },
        { year: '1958', title: 'IC Chip', description: 'Integrated circuit invented.' },
        { year: '1964', title: 'Pacific Stereo', description: 'Pioneering hi-fi chain launches.' },
        { year: '1966', title: 'Best Buy', description: 'Sound of Music opens, becomes Best Buy.' },
        { year: '1971', title: 'Microprocessor', description: 'Intel 4004.' },
        { year: '1979', title: 'Walkman', description: 'Portable music.' },
        { year: '2000', title: 'Best Buy Acquires Magnolia', description: 'High-end audio becomes store-in-store.' },
        { year: '2012', title: 'Circuit City Closes', description: 'Killed by Best Buy and online sales.' },
        { year: 'Present', title: 'Smart Devices', description: 'IoT everywhere.' }
    ];

    return (
        <PageContainer>
            <SEO title="Electronics" description="Explore consumer electronics history" keywords="electronics, transistor, microchip, technology" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Electronics</Title>
                <Subtitle>From vacuum tubes to smartphones, electronics have revolutionized every aspect of modern life.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Transistor" year="1947" description="Foundation of modern electronics." inventor="Shockley, Bardeen, Brattain" />
                <TechnologyCard title="Integrated Circuit" year="1958" description="Microchips revolutionize computing." inventor="Jack Kilby" />
                <TechnologyCard title="Microprocessor" year="1971" description="Computer on a chip." inventor="Intel" />
                <TechnologyCard title="LED" year="1962" description="Light-emitting diode." inventor="Nick Holonyak" />
                <TechnologyCard title="LCD Display" year="1968" description="Flat panel displays." inventor="RCA" />

                {/* American Electronics Retailers */}
                <TechnologyCard title="Pacific Stereo" year="1964-1986" description="Pioneering hi-fi chain with 110+ stores. Acquired by Federated, later closed." inventor="Jack Kelly" />
                <TechnologyCard title="Circuit City" year="1949-2012" description="Second-largest electronics retailer at peak. Killed by Best Buy and online sales." inventor="Samuel Wurtzel" />
                <TechnologyCard title="Best Buy" year="1966" description="Largest consumer electronics retailer. 1,000+ stores, $46B revenue." inventor="Richard Schulze" />
                <TechnologyCard title="Magnolia Audio Video" year="1954" description="High-end audio/video retailer. Acquired by Best Buy 2000, now store-in-store concept." inventor="Len Tweten" />
                <TechnologyCard title="RadioShack" year="1921-2017" description="Once 7,000+ stores. Pioneered hobbyist electronics before bankruptcy." inventor="Hinckley/Davis" />
                <TechnologyCard title="Fry's Electronics" year="1985-2021" description="Silicon Valley chain with themed stores. Closed during pandemic." inventor="Fry family" />

                {/* 🇯🇵 Japanese Consumer & Industrial Giants */}
                <TechnologyCard title="Sony" year="1946" description="Imaging, sensors, entertainment electronics. PlayStation, Walkman." inventor="Masaru Ibuka" />
                <TechnologyCard title="Panasonic" year="1918" description="Home appliances, batteries, automotive electronics." inventor="Konosuke Matsushita" />
                <TechnologyCard title="Hitachi" year="1910" description="Industrial systems, IT, energy infrastructure." inventor="Namihei Odaira" />
                <TechnologyCard title="Toshiba" year="1939" description="Infrastructure, semiconductors, storage devices." inventor="Tokyo Shibaura" />
                <TechnologyCard title="Sharp" year="1912" description="Displays, appliances, solar technology." inventor="Tokuji Hayakawa" />
                <TechnologyCard title="Fujitsu" year="1935" description="Computing, networking, IT services." inventor="Fuji Electric" />
                <TechnologyCard title="NEC" year="1899" description="Telecom, IT systems, enterprise solutions." inventor="Kunihiko Iwadare" />

                {/* 🧩 Japanese Electronic Component Leaders */}
                <TechnologyCard title="Murata Manufacturing" year="1944" description="Capacitors, sensors, electronic modules. #1 in Japan." inventor="Akira Murata" />
                <TechnologyCard title="TDK" year="1935" description="Passive components, magnets, sensors, recording media." inventor="Kenzo Saito" />
                <TechnologyCard title="Tokyo Electron (TEL)" year="1963" description="World's top semiconductor equipment maker." inventor="Tokuo Kubo" />

                {/* 🏭 Semiconductor & Materials */}
                <TechnologyCard title="SCREEN Holdings" year="1943" description="Wafer cleaning and lithography systems." inventor="Jiro Ishida" />
                <TechnologyCard title="Sumitomo Electric" year="1897" description="Wiring, optical fiber, semiconductors." inventor="Sumitomo Group" />
            </Grid>
            <YouTubeEmbed videoId="xY5Z8Fj_1qc" title="Electronics History" />
            <Timeline events={[
                ...timelineEvents,
                { year: '1897', title: 'Sumitomo Electric', description: 'Japanese wiring and materials giant founded.' },
                { year: '1899', title: 'NEC', description: 'Nippon Electric Company founded.' },
                { year: '1910', title: 'Hitachi', description: 'Industrial giant founded in Ibaraki.' },
                { year: '1918', title: 'Panasonic', description: 'Matsushita Electric founded in Osaka.' },
                { year: '1935', title: 'TDK', description: 'Tokyo Denki Kagaku founded.' },
                { year: '1944', title: 'Murata', description: 'Radio components maker founded in Kyoto.' },
                { year: '1946', title: 'Sony', description: 'Tokyo Telecommunications Engineering founded.' },
                { year: '1963', title: 'Tokyo Electron', description: 'Semiconductor equipment pioneer founded.' }
            ].sort((a, b) => {
                if (a.year === 'Present' || b.year === 'Present') return 0;
                return parseInt(a.year) - parseInt(b.year);
            })} title="Electronics Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Electronics" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Electronics" images={carouselImages} />
        </PageContainer>
    );
};

export default Electronics;
