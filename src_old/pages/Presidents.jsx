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

const Presidents = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'U.S. Presidents',
        description: 'Explore the history of American presidents from Washington to present',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Person', name: 'George Washington' },
            { '@type': 'Person', name: 'Abraham Lincoln' },
            { '@type': 'Person', name: 'Franklin D. Roosevelt' },
            { '@type': 'Person', name: 'John F. Kennedy' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=800', title: 'White House', description: 'Presidential residence' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Capitol Building', description: 'Washington D.C.' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=800', title: 'Lincoln Memorial', description: 'National monument' },
        { url: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800', title: 'Mount Rushmore', description: 'Presidential monument' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'American Flag', description: 'National symbol' },
        { url: 'https://images.unsplash.com/photo-1590133306826-64c39cb80164?w=800', title: 'Oval Office', description: 'Presidential office' },
        { url: 'https://images.unsplash.com/photo-1546975490-a79abdd54533?w=800', title: 'Washington Monument', description: 'D.C. landmark' },
        { url: 'https://images.unsplash.com/photo-1604138726463-c5c1c9393b1e?w=800', title: 'Jefferson Memorial', description: 'Tribute to Jefferson' },
        { url: 'https://images.unsplash.com/photo-1524354217168-1541065257e8?w=800', title: 'Independence Hall', description: 'Historic building' },
        { url: 'https://images.unsplash.com/photo-1582727657635-c771002bdada?w=800', title: 'Declaration', description: 'Founding document' },
        { url: 'https://images.unsplash.com/photo-1579975096649-e773152b1d6e?w=800', title: 'Bald Eagle', description: 'National bird' },
        { url: 'https://images.unsplash.com/photo-1616628188859-06c0b34e8e70?w=800', title: 'Air Force One', description: 'Presidential aircraft' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589133462837-7756f8f5379e?w=1200', title: 'Founding Era', description: '1789 - George Washington becomes first president' },
        { url: 'https://images.unsplash.com/photo-1617581629397-a72507c3de9e?w=1200', title: 'Lincoln\'s Legacy', description: '1861 - Lincoln preserves the Union' },
        { url: 'https://images.unsplash.com/photo-1604138726463-c5c1c9393b1e?w=1200', title: 'Jefferson Era', description: 'Louisiana Purchase doubles nation' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=1200', title: 'New Deal', description: '1933 - FDR leads through Depression' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'Cold War', description: 'Truman, Eisenhower, Kennedy lead' },
        { url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=1200', title: 'Modern Era', description: '1960s - JFK and civil rights' },
        { url: 'https://images.unsplash.com/photo-1582727657635-c771002bdada?w=1200', title: 'Constitutional Power', description: 'Presidential authority evolves' },
        { url: 'https://images.unsplash.com/photo-1616628188859-06c0b34e8e70?w=1200', title: 'Present Day', description: '2020s - 46 presidents and counting' }
    ];

    const timelineEvents = [
        { year: '1789', title: 'Washington', description: 'First president, sets precedents.' },
        { year: '1861', title: 'Lincoln', description: 'Preserves Union, ends slavery.' },
        { year: '1918', title: 'Wilson', description: 'Ends WWI, League of Nations.' },
        { year: '1945', title: 'Truman', description: 'Ends WWII, Korean War begins.' },
        { year: '1953', title: 'Eisenhower', description: 'Korean War armistice signed.' },
        { year: '1961', title: 'Kennedy', description: 'Space race, civil rights.' },
        { year: '1973', title: 'Nixon', description: 'Ends Vietnam War, opens China.' },
        { year: '1981', title: 'Reagan', description: 'Conservative revolution, Cold War.' },
        { year: '1991', title: 'H.W. Bush', description: 'Gulf War victory, Cold War ends.' },
        { year: '2009', title: 'Obama', description: 'First African American president.' },
        { year: '2017', title: 'Trump', description: 'Abraham Accords, defeats ISIS.' },
        { year: '2021', title: 'Biden', description: 'Ends Afghanistan War.' }
    ];

    return (
        <PageContainer>
            <SEO title="U.S. Presidents" description="Explore the history of American presidents" keywords="presidents, White House, American history, Washington, Lincoln" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>U.S. Presidents</Title>
                <Subtitle>From George Washington to the present, 46 presidents have shaped American history and the world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="George Washington" year="1789-1797" description="First president, set precedents for office." inventor="Founding Father" />
                <TechnologyCard title="Thomas Jefferson" year="1801-1809" description="Louisiana Purchase, Declaration author." inventor="Democratic-Republican" />
                <TechnologyCard title="James Madison" year="1809-1817" description="War of 1812, Father of Constitution." inventor="Democratic-Republican" />
                <TechnologyCard title="Abraham Lincoln" year="1861-1865" description="Preserved Union, ended Civil War, Emancipation Proclamation." inventor="Republican" />
                <TechnologyCard title="Woodrow Wilson" year="1913-1921" description="Led nation through WWI, proposed League of Nations." inventor="Democrat" />
                <TechnologyCard title="Franklin D. Roosevelt" year="1933-1945" description="New Deal, led nation through WWII, longest-serving president." inventor="Democrat" />
                <TechnologyCard title="Harry S. Truman" year="1945-1953" description="Ended WWII (atomic bombs), began Korean War, NATO founder." inventor="Democrat" />
                <TechnologyCard title="Dwight D. Eisenhower" year="1953-1961" description="WWII Supreme Commander, ended Korean War with armistice." inventor="Republican" />
                <TechnologyCard title="John F. Kennedy" year="1961-1963" description="Cuban Missile Crisis, space race, civil rights advocate." inventor="Democrat" />
                <TechnologyCard title="Lyndon B. Johnson" year="1963-1969" description="Civil Rights Act, Vietnam War escalation, Great Society." inventor="Democrat" />
                <TechnologyCard title="Richard Nixon" year="1969-1974" description="Ended Vietnam War, opened relations with China, Watergate." inventor="Republican" />
                <TechnologyCard title="Gerald Ford" year="1974-1977" description="Pardoned Nixon, evacuated Saigon, healed nation." inventor="Republican" />
                <TechnologyCard title="Jimmy Carter" year="1977-1981" description="Camp David Accords (Israel-Egypt peace), Iran hostage crisis." inventor="Democrat" />
                <TechnologyCard title="Ronald Reagan" year="1981-1989" description="Conservative revolution, helped end Cold War, Reaganomics." inventor="Republican" />
                <TechnologyCard title="George H.W. Bush" year="1989-1993" description="Gulf War victory, Berlin Wall falls, Cold War ends." inventor="Republican" />
                <TechnologyCard title="Bill Clinton" year="1993-2001" description="Balanced budget, Dayton Accords (Bosnia peace), Kosovo." inventor="Democrat" />
                <TechnologyCard title="George W. Bush" year="2001-2009" description="War on Terror after 9/11, Iraq and Afghanistan wars." inventor="Republican" />
                <TechnologyCard title="Barack Obama" year="2009-2017" description="First African American president, ACA, killed Bin Laden." inventor="Democrat" />
                <TechnologyCard title="Donald Trump" year="2017-2021" description="Abraham Accords (Israel-Arab peace), defeated ISIS caliphate." inventor="Republican" />
                <TechnologyCard title="Joe Biden" year="2021-2025" description="Ended Afghanistan War, Ukraine support, infrastructure bill." inventor="Democrat" />
            </Grid>
            <YouTubeEmbed videoId="fMw52bQZzKw" title="Presidents" />
            <Timeline events={timelineEvents} title="Presidential History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="U.S. Presidents" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="U.S. Presidents" images={carouselImages} />
        </PageContainer>
    );
};

export default Presidents;
