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

const Sony = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Sony Corporation',
        description: 'Explore Sony\'s history of innovation',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Organization', name: 'Sony' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800', title: 'PlayStation', description: 'Gaming console' },
        { url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800', title: 'Controller', description: 'Game controller' },
        { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Trinitron_KV-1320UB_front.jpg/960px-Trinitron_KV-1320UB_front.jpg', title: 'TV', description: 'Sony television' },
        { url: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTCzVMhA_ZIVq7Ud7fOF4Av1eBE_q7ghZCY_MZLHmrz2hMYLIhn-jzd-khcBliTzj0sV94mDzk', title: 'Audio', description: 'Sony sound system' },
        { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', title: 'Camera', description: 'Sony camera' },
        { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', title: 'Headphones', description: 'Sony audio' },
        { url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', title: 'Xperia', description: 'Sony phone' },
        { url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800', title: 'Electronics', description: 'Tech products' }
    ];

    const carouselImages = [
        { url: 'https://www.sony.com/en/SonyInfo/CorporateInfo/History/capsule/c9cbgj000000bho8-img/qfhh7c00000kqcov.jpg', title: 'Founded', description: '1946 - Tokyo Telecommunications' },

        { url: 'https://www.sony.com/en/SonyInfo/CorporateInfo/History/common/images/2/TV5-303.jpg', title: 'First transistor television', description: '1962 - Tokyo Telecommunications' },


        { url: 'https://www.sony.com/en/SonyInfo/CorporateInfo/History/common/images/5/TPS-L2_Mg_Mg_19790622_PIA0001005537.jpg', title: 'Walkman', description: '1979 - Portable music revolution' },
        { url: 'https://www.sony.com/en/SonyInfo/CorporateInfo/History/common/images/5/D-E01_2_Mg_Mg_19990601_PHO0000009994.jpg', title: 'CD Walkman', description: '1979 - Portable music revolution' },
        { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Trinitron_KV-1320UB_front.jpg/960px-Trinitron_KV-1320UB_front.jpg', title: 'Trinittron television', description: '1968 - Three-in-one electron gun and aperature grille' },
        { url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=1200', title: 'PlayStation', description: '1994 - Gaming domination' },
        { url: 'https://www.sony.com/en/SonyInfo/CorporateInfo/History/common/images/2/KD-84X9000_Main_OneColor_20120927_PIA0001006470.jpg', title: 'Bravia', description: '2012s - HD television' },
        { url: 'https://www.sony.com/en/SonyInfo/design/gallery/img/109_PS5_01.jpg', title: 'PlayStation 5', description: 'Present - Next-gen gaming' }
    ];

    const timelineEvents = [
        { year: '1946', title: 'Founded', description: 'Tokyo Telecommunications.' },
        { year: '1958', title: 'Sony Name', description: 'Renamed Sony Corporation.' },
        { year: '1979', title: 'Walkman', description: 'Portable music revolution.' },
        { year: '1994', title: 'PlayStation', description: 'Gaming industry leader.' },
        { year: 'Present', title: 'Entertainment', description: 'Gaming, music, movies.' }
    ];

    return (
        <PageContainer>
            <SEO title="Sony Corporation" description="Explore Sony's innovation history" keywords="Sony, PlayStation, Walkman, electronics" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Sony Corporation</Title>
                <Subtitle>From the Walkman to PlayStation, Sony has shaped entertainment and electronics for over 75 years.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Walkman" year="1979" description="Portable music revolution." inventor="Sony" />
                <TechnologyCard title="PlayStation" year="1994" description="Gaming domination." inventor="Ken Kutaragi" />
                <TechnologyCard title="Trinitron" year="1968" description="Revolutionary TV technology." inventor="Sony" />
                <TechnologyCard title="CD Player" year="1982" description="Digital audio pioneer." inventor="Sony/Philips" />
                <TechnologyCard title="Blu-ray" year="2006" description="HD disc format." inventor="Sony" />
            </Grid>
            <YouTubeEmbed videoId="XG6qvLnm5bs" title="History of Sony" />
            <Timeline events={timelineEvents} title="Sony Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Sony" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Sony" images={carouselImages} />
        </PageContainer>
    );
};

export default Sony;
