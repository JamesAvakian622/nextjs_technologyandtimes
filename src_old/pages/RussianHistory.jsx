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

const RussianHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Russian History',
        description: 'Explore the history of Russia from the Rurik dynasty to modern times',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Country', name: 'Russia' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800', title: 'Kremlin', description: 'Moscow Kremlin' },
        { url: 'https://images.unsplash.com/photo-1547448415-e9f5b28e570d?w=800', title: 'St Basils', description: 'Iconic cathedral' },
        { url: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=800', title: 'St Petersburg', description: 'Winter Palace' },
        { url: 'https://images.unsplash.com/photo-1551978429-80c5ea79b1c6?w=800', title: 'Moscow', description: 'Red Square' },
        { url: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?w=800', title: 'Church', description: 'Orthodox temple' },
        { url: 'https://images.unsplash.com/photo-1561631918-0e0d6af260af?w=800', title: 'Architecture', description: 'Russian building' },
        { url: 'https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=800', title: 'Winter', description: 'Russian winter' },
        { url: 'https://images.unsplash.com/photo-1512495039889-52a3b799c9bc?w=800', title: 'Volga', description: 'Volga River' },
        { url: 'https://images.unsplash.com/photo-1548181457-ed0c3d809dc9?w=800', title: 'Cathedral', description: 'Christ the Savior' },
        { url: 'https://images.unsplash.com/photo-1520106211767-6c4e40f8e689?w=800', title: 'Palace', description: 'Peterhof Palace' },
        { url: 'https://images.unsplash.com/photo-1516714819001-8ee7a13b71d7?w=800', title: 'Siberia', description: 'Vast wilderness' },
        { url: 'https://images.unsplash.com/photo-1541447270888-83e8494f9c18?w=800', title: 'Ballet', description: 'Russian culture' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=1200', title: 'Rurik Dynasty', description: '862 CE - First Russian state' },
        { url: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?w=1200', title: 'Orthodox Christianity', description: '988 CE - Vladimir converts Russia' },
        { url: 'https://images.unsplash.com/photo-1547448415-e9f5b28e570d?w=1200', title: 'Ivan the Terrible', description: '1547 - First Tsar crowned' },
        { url: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=1200', title: 'Peter the Great', description: '1682 - Modernization begins' },
        { url: 'https://images.unsplash.com/photo-1520106211767-6c4e40f8e689?w=1200', title: 'Catherine the Great', description: '1762 - Empire expands' },
        { url: 'https://images.unsplash.com/photo-1548181457-ed0c3d809dc9?w=1200', title: 'Imperial Russia', description: '1800s - Cultural golden age' },
        { url: 'https://images.unsplash.com/photo-1551978429-80c5ea79b1c6?w=1200', title: 'Soviet Era', description: '1917-1991 - Communist rule' },
        { url: 'https://images.unsplash.com/photo-1561631918-0e0d6af260af?w=1200', title: 'Modern Russia', description: '1991+ - Russian Federation' }
    ];

    const timelineEvents = [
        { year: '862', title: 'Rurik', description: 'First Russian state founded.' },
        { year: '988', title: 'Christianity', description: 'Vladimir converts to Orthodox.' },
        { year: '1240', title: 'Mongol Invasion', description: 'Golden Horde conquers.' },
        { year: '1547', title: 'First Tsar', description: 'Ivan IV crowned.' },
        { year: '1703', title: 'St Petersburg', description: 'Peter builds new capital.' },
        { year: '1812', title: 'Napoleon Defeated', description: 'French invasion fails.' },
        { year: '1917', title: 'Revolution', description: 'Tsar overthrown, Soviets rise.' },
        { year: '1941', title: 'WWII Eastern Front', description: '27 million Soviet deaths.' },
        { year: '1957', title: 'Sputnik', description: 'First satellite launched.' },
        { year: '1991', title: 'USSR Dissolves', description: 'Cold War ends.' },
        { year: '2014', title: 'Crimea', description: 'Ukraine conflict begins.' }
    ];

    return (
        <PageContainer>
            <SEO title="Russian History" description="Explore Russian history" keywords="Russia, Soviet, Kremlin, Tsar, Moscow, St Petersburg" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Russian History</Title>
                <Subtitle>From the Rurik dynasty to the Russian Federation, explore 1,160 years of Russian civilization.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Kievan Rus" year="882-1240" description="First major East Slavic state, Orthodox Christianity adopted." inventor="Rurik Dynasty" />
                <TechnologyCard title="Mongol Yoke" year="1240-1480" description="Golden Horde dominates Russia for 240 years." inventor="Mongol Empire" />
                <TechnologyCard title="Ivan the Terrible" year="1547-1584" description="First Tsar, expanded territory, oprichniki terror." inventor="Ivan IV" />
                <TechnologyCard title="Time of Troubles" year="1598-1613" description="Famine, civil war, Polish invasion, dynasty change." inventor="Romanov Dynasty" />
                <TechnologyCard title="Peter the Great" year="1682-1725" description="Modernized Russia, built St Petersburg, defeated Sweden." inventor="Peter I" />
                <TechnologyCard title="Catherine the Great" year="1762-1796" description="Expanded empire, Enlightenment reforms, Crimea annexed." inventor="Catherine II" />
                <TechnologyCard title="Napoleonic Wars" year="1812" description="Napoleon's Grande Armée destroyed in Russian winter." inventor="Alexander I" />
                <TechnologyCard title="Crimean War" year="1853-1856" description="Russia vs Britain/France/Ottoman, modernization needed." inventor="Nicholas I" />
                <TechnologyCard title="Russo-Japanese War" year="1904-1905" description="Shocking defeat, revolution of 1905 follows." inventor="Nicholas II" />
                <TechnologyCard title="World War I" year="1914-1917" description="Millions die, leads to collapse of Tsarist regime." inventor="Nicholas II" />
                <TechnologyCard title="Russian Revolution" year="1917" description="Romanovs overthrown, Bolsheviks seize power under Lenin." inventor="Lenin" />
                <TechnologyCard title="Russian Civil War" year="1917-1922" description="Reds vs Whites, Bolsheviks win, USSR formed." inventor="Trotsky" />
                <TechnologyCard title="Stalin Era" year="1924-1953" description="Industrialization, collectivization, Great Purge, 20M+ deaths." inventor="Stalin" />
                <TechnologyCard title="World War II" year="1941-1945" description="Great Patriotic War, 27 million dead, Berlin captured." inventor="Stalin/Zhukov" />
                <TechnologyCard title="Cold War" year="1947-1991" description="Nuclear standoff with USA, space race, proxy wars." inventor="USSR" />
                <TechnologyCard title="Sputnik & Space Race" year="1957-1961" description="First satellite, first human in space (Gagarin)." inventor="Korolev" />
                <TechnologyCard title="USSR Collapse" year="1991" description="Gorbachev reforms lead to dissolution, 15 republics independent." inventor="Gorbachev/Yeltsin" />
                <TechnologyCard title="Modern Russia" year="1991-Present" description="Russian Federation under Yeltsin then Putin, superpower revival." inventor="Putin" />
                <TechnologyCard title="Crimea Annexation" year="2014" description="Russia annexes Crimea from Ukraine, sanctions imposed." inventor="Putin" />
                <TechnologyCard title="Ukraine Conflict" year="2022-Present" description="Full-scale invasion, largest European war since WWII." inventor="Russia/Ukraine" />
            </Grid>
            <YouTubeEmbed videoId="gcM9TaPkn_c" title="Russian History" />
            <Timeline events={timelineEvents} title="Russian History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Russian History" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Russian History" images={carouselImages} />
        </PageContainer>
    );
};

export default RussianHistory;
