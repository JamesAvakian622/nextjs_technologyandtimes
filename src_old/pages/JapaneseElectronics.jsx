import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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
    font-size: 1.5rem;
    margin: 2rem 0 1rem;
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

const CompanyGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
`;

const CompanyCard = styled(Link)`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem;
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    text-decoration: none;
    transition: all 0.3s;
    box-shadow: ${({ theme }) => theme.shadows.sm};
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: ${({ theme }) => theme.shadows.lg};
    }
`;

const CompanyName = styled.h3`
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
`;

const CompanyYear = styled.span`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
`;

const CompanyDesc = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-align: center;
    margin-top: 0.5rem;
`;

const JapaneseElectronics = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800', title: 'PlayStation', description: 'Sony gaming' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Train', description: 'Hitachi rail' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Components', description: 'Electronic parts' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800', title: 'Semiconductors', description: 'Chip fabrication' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', title: 'Data Center', description: 'IT infrastructure' },
        { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800', title: 'Fiber Optic', description: 'Sumitomo cables' },
        { url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800', title: 'Industrial', description: 'Manufacturing' },
        { url: 'https://images.unsplash.com/photo-1640552435388-a54879e72b28?w=800', title: 'Supercomputer', description: 'Fujitsu Fugaku' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200', title: 'Electronics Powerhouse', description: 'Japan leads global electronics since 1900s' },
        { url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1200', title: 'Consumer Electronics', description: 'Sony, Panasonic dominate entertainment' },
        { url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200', title: 'Semiconductor Equipment', description: 'Tokyo Electron leads chip manufacturing' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'IT Services', description: 'Fujitsu, NEC power enterprise computing' }
    ];

    const timelineEvents = [
        { year: '1897', title: 'Sumitomo Electric', description: 'Copper wire works founded.' },
        { year: '1899', title: 'NEC', description: 'Nippon Electric Company established.' },
        { year: '1910', title: 'Hitachi', description: 'Industrial giant founded in Ibaraki.' },
        { year: '1912', title: 'Sharp', description: 'Ever-Sharp pencil maker founded.' },
        { year: '1918', title: 'Panasonic', description: 'Matsushita Electric founded in Osaka.' },
        { year: '1935', title: 'Fujitsu & TDK', description: 'Computing and components leaders founded.' },
        { year: '1939', title: 'Toshiba', description: 'Tokyo Shibaura Electric formed.' },
        { year: '1944', title: 'Murata', description: 'Ceramic components maker founded in Kyoto.' },
        { year: '1946', title: 'Sony', description: 'Tokyo Telecommunications Engineering founded.' },
        { year: '1963', title: 'Tokyo Electron', description: 'Semiconductor equipment pioneer founded.' },
        { year: '1979', title: 'Walkman Era', description: 'Sony launches portable music revolution.' },
        { year: '1994', title: 'PlayStation', description: 'Sony enters gaming, dominates industry.' },
        { year: '2020', title: 'Fugaku', description: 'Fujitsu\'s world\'s fastest supercomputer.' },
        { year: 'Present', title: 'Global Leaders', description: 'Japan remains electronics powerhouse.' }
    ];

    const consumerGiants = [
        { name: 'Sony', year: '1946', path: '/category/sony', desc: 'PlayStation, Walkman, imaging' },
        { name: 'Matsushita / Panasonic', year: '1918', path: '/category/matsushita', desc: 'Home appliances, batteries' },
        { name: 'Hitachi', year: '1910', path: '/category/hitachi', desc: 'Rail, IT, energy, industrial' },
        { name: 'Toshiba', year: '1939', path: '/category/toshiba', desc: 'Semiconductors, infrastructure' },
        { name: 'Mitsubishi Electric', year: '1921', path: '/category/mitsubishi', desc: 'Industrial systems, HVAC' },
        { name: 'Fujitsu', year: '1935', path: '/category/fujitsu', desc: 'Supercomputers, IT services' },
        { name: 'NEC', year: '1899', path: '/category/nec', desc: 'Telecom, IT, biometrics' }
    ];

    const componentLeaders = [
        { name: 'Murata Manufacturing', year: '1944', path: '/category/murata', desc: 'Capacitors, sensors, RF modules' },
        { name: 'Tokyo Electron', year: '1963', path: '/category/tokyo-electron', desc: 'Semiconductor equipment' },
        { name: 'Sumitomo Electric', year: '1897', path: '/category/sumitomo-electric', desc: 'Optical fiber, wire harnesses' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Japanese Electronics"
                description="Explore Japan's electronics giants - Sony, Panasonic, Hitachi, Toshiba, Fujitsu, NEC, Murata, Tokyo Electron, and more"
                keywords="Japanese electronics, Sony, Panasonic, Hitachi, Toshiba, Fujitsu, NEC, Murata, semiconductor"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>🇯🇵 Japanese Electronics</Title>
                <Subtitle>Japan's electronics industry exceeds $300 billion, leading in semiconductors, consumer tech, robotics, and advanced manufacturing.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>🏆 Consumer & Industrial Giants</SectionTitle>
            <CompanyGrid>
                {consumerGiants.map((company) => (
                    <CompanyCard key={company.name} to={company.path}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyYear>Founded {company.year}</CompanyYear>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🧩 Electronic Component & Semiconductor Leaders</SectionTitle>
            <CompanyGrid>
                {componentLeaders.map((company) => (
                    <CompanyCard key={company.name} to={company.path}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyYear>Founded {company.year}</CompanyYear>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>📊 Quick Overview</SectionTitle>
            <Grid>
                <TechnologyCard title="Consumer Electronics" year="1946+" description="Sony, Panasonic, Sharp dominate entertainment and appliances." inventor="Various" />
                <TechnologyCard title="Industrial Systems" year="1910+" description="Hitachi, Mitsubishi, Toshiba power infrastructure worldwide." inventor="Various" />
                <TechnologyCard title="Electronic Components" year="1944+" description="Murata, TDK lead in capacitors, sensors, and modules." inventor="Various" />
                <TechnologyCard title="Semiconductor Equipment" year="1963+" description="Tokyo Electron is a top-5 global chip equipment maker." inventor="TEL" />
                <TechnologyCard title="IT & Computing" year="1954+" description="Fujitsu, NEC lead in supercomputers and enterprise IT." inventor="Various" />
                <TechnologyCard title="Materials & Wiring" year="1897+" description="Sumitomo Electric leads in fiber optics and cables." inventor="Sumitomo" />
            </Grid>

            <YouTubeEmbed videoId="BUvQEH8NoiY" title="Japanese Electronics" />
            <Timeline events={timelineEvents} title="Japanese Electronics Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Japanese Electronics" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Japanese Electronics" images={carouselImages} />
        </PageContainer>
    );
};

export default JapaneseElectronics;
