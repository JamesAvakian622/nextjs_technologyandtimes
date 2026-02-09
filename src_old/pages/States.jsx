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

const States = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'U.S. States',
        description: 'Explore the 50 states and their history',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'State', name: 'California' },
            { '@type': 'State', name: 'Texas' },
            { '@type': 'State', name: 'New York' },
            { '@type': 'State', name: 'Florida' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800', title: 'New York', description: 'NYC skyline' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'California', description: 'Golden Gate Bridge' },
        { url: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=800', title: 'Texas', description: 'Lone Star State' },
        { url: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=800', title: 'Florida', description: 'Miami Beach' },
        { url: 'https://images.unsplash.com/photo-1422464804701-7d8356b3a42f?w=800', title: 'Nevada', description: 'Las Vegas strip' },
        { url: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800', title: 'Hawaii', description: 'Tropical paradise' },
        { url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800', title: 'Colorado', description: 'Rocky Mountains' },
        { url: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?w=800', title: 'Illinois', description: 'Chicago skyline' },
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800', title: 'Alaska', description: 'Northern wilderness' },
        { url: 'https://images.unsplash.com/photo-1547554016-9b6e9f0cf85f?w=800', title: 'Arizona', description: 'Grand Canyon' },
        { url: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800', title: 'Oregon', description: 'Pacific Northwest' },
        { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800', title: 'DC', description: 'Washington Capitol' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200', title: 'Original 13', description: '1776 - Thirteen colonies declare independence' },
        { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200', title: 'Constitution', description: '1787 - Federal government established' },
        { url: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=1200', title: 'Louisiana Purchase', description: '1803 - Territory doubles nation size' },
        { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200', title: 'California Gold Rush', description: '1850 - 31st state joins' },
        { url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200', title: 'Western Expansion', description: '1860s-1890s - Territories become states' },
        { url: 'https://images.unsplash.com/photo-1547554016-9b6e9f0cf85f?w=1200', title: 'Continental 48', description: '1912 - Arizona and New Mexico complete' },
        { url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200', title: 'Alaska', description: '1959 - 49th state joins' },
        { url: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=1200', title: 'Hawaii', description: '1959 - 50th state completes union' }
    ];

    const timelineEvents = [
        { year: '1607', title: 'Virginia', description: 'First permanent English colony at Jamestown.' },
        { year: '1620', title: 'Massachusetts', description: 'Pilgrims land at Plymouth Rock.' },
        { year: '1776', title: '13 Colonies', description: 'Declaration of Independence signed.' },
        { year: '1787', title: 'Constitution', description: 'Federal system established.' },
        { year: '1803', title: 'Louisiana', description: 'Purchase doubles nation size.' },
        { year: '1850', title: 'California', description: '31st state joins after Gold Rush.' },
        { year: '1912', title: 'Arizona/NM', description: '48 continental states complete.' },
        { year: '1959', title: 'Hawaii/Alaska', description: '50 states complete.' }
    ];

    return (
        <PageContainer>
            <SEO title="U.S. States" description="Explore the 50 states and their history" keywords="states, United States, California, Texas, New York, Florida, 13 colonies" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>U.S. States</Title>
                <Subtitle>From the original 13 colonies to 50 states united, each state brings unique culture and history.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Original 13 Colonies" year="1607-1733" description="Virginia (1607), Massachusetts (1620), New Hampshire (1623), Maryland (1634), Connecticut (1636), Rhode Island (1636), Delaware (1638), North Carolina (1653), South Carolina (1663), New York (1664), New Jersey (1664), Pennsylvania (1681), Georgia (1733)." inventor="British Crown" />
                <TechnologyCard title="California" year="1850" description="Most populous state. Tech hub, Hollywood." inventor="31st State" />
                <TechnologyCard title="Texas" year="1845" description="Second largest. Energy, agriculture." inventor="28th State" />
                <TechnologyCard title="New York" year="1788" description="Financial capital, cultural center." inventor="11th State" />
                <TechnologyCard title="Florida" year="1845" description="Tourism, retirement, space center." inventor="27th State" />
                <TechnologyCard title="Pennsylvania" year="1787" description="Declaration and Constitution signed." inventor="2nd State" />
                <TechnologyCard title="Alaska" year="1959" description="Largest state by area." inventor="49th State" />
            </Grid>
            <YouTubeEmbed videoId="VeuN69KKl0E" title="States" />
            <Timeline events={timelineEvents} title="States History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="U.S. States" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="U.S. States" images={carouselImages} />
        </PageContainer>
    );
};

export default States;
