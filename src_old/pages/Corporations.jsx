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
const SectionTitle = styled.h2`font-size: 1.75rem; margin: 2rem 0 1.5rem; color: ${({ theme }) => theme.colors.text}; text-align: center;`;

const Corporations = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Corporations: Oldest & Richest Giants',
        description: 'Explore the oldest and richest corporations in America and internationally',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Corporation', name: 'Dutch East India Company' },
            { '@type': 'Corporation', name: 'Apple Inc.' },
            { '@type': 'Corporation', name: 'Saudi Aramco' },
            { '@type': 'Corporation', name: 'Berkshire Hathaway' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800', title: 'Corporate Skyline', description: 'Modern corporate headquarters' },
        { url: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=800', title: 'Office Tower', description: 'Glass and steel architecture' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800', title: 'Tech Campus', description: 'Silicon Valley campus' },
        { url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800', title: 'Factory', description: 'Industrial manufacturing' },
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', title: 'Stock Exchange', description: 'Wall Street trading' },
        { url: 'https://images.unsplash.com/photo-1577415124269-fc1140354f35?w=800', title: 'Oil Refinery', description: 'Energy sector giant' },
        { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800', title: 'Tech Office', description: 'Modern workspace' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Executive', description: 'Corporate leadership' },
        { url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800', title: 'Banking', description: 'Financial services' },
        { url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800', title: 'Market Charts', description: 'Stock performance' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Boardroom', description: 'Corporate strategy' },
        { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800', title: 'Data Center', description: 'Tech infrastructure' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1577415124269-fc1140354f35?w=1200', title: 'Trading Era', description: '1602 - Dutch East India Company, first megacorporation' },
        { url: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=1200', title: 'Colonial Business', description: '1613 - Shirley Plantation, oldest American business' },
        { url: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200', title: 'Banking Era', description: '1784 - Bank of New York established by Hamilton' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', title: 'Industrial Revolution', description: '1850s - Corporations transform the economy' },
        { url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200', title: 'Oil Giants Rise', description: '1933 - Saudi Aramco founded, now world\'s richest' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1200', title: 'Tech Revolution', description: '1976 - Apple founded in a garage' },
        { url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200', title: 'Trillion Dollar Club', description: '2018 - Apple reaches $1 trillion valuation' },
        { url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200', title: 'AI Era', description: '2024 - Tech giants dominate with AI investments' }
    ];
    const timelineEvents = [
        { year: '578', title: 'Kongō Gumi (Japan)', description: 'World\'s oldest company, construction, operated 1,400+ years until 2006.' },
        { year: '1288', title: 'Stora Enso (Sweden)', description: 'Oldest continuously operating company. Started as copper mining.' },
        { year: '1602', title: 'Dutch East India Company', description: 'First megacorporation with stock, worth $7.9 trillion inflation-adjusted.' },
        { year: '1613', title: 'Shirley Plantation (USA)', description: 'Oldest American business still operating in Virginia.' },
        { year: '1636', title: 'Harvard University', description: 'Oldest corporation in the Americas, massive endowment.' },
        { year: '1784', title: 'Bank of New York', description: 'Oldest bank still operating. Founded by Alexander Hamilton.' },
        { year: '1801', title: 'DuPont', description: 'Chemical giant, 220+ years of operations.' },
        { year: '1837', title: 'Procter & Gamble', description: 'Consumer goods pioneer. Tide, Pampers, Gillette.' },
        { year: '1850s', title: 'Cornelius Vanderbilt', description: 'Railroads and shipping titan during the major expansion era.' },
        { year: '1863', title: 'John D. Rockefeller', description: 'Founded Standard Oil, became the world\'s first billionaire.' },
        { year: '1870s', title: 'Andrew Carnegie', description: 'Built the U.S. Steel empire, pioneer of modern philanthropy.' },
        { year: '1870s', title: 'Thomas Edison', description: 'Commercialized electric light and founded General Electric.' },
        { year: '1899', title: 'NEC (Japan)', description: 'First major Japanese electronics company. IT and semiconductors.' },
        { year: '1903', title: 'Henry Ford', description: 'Founded Ford Motor Co., pioneered the assembly line.' },
        { year: '1905', title: 'Madam C.J. Walker', description: 'First Black female self-made millionaire, built beauty empire.' },
        { year: '1910', title: 'Hitachi (Japan)', description: 'Japanese conglomerate founded. Electronics, rail, nuclear.' },
        { year: '1917', title: 'Nikon (Japan)', description: 'Optical engineering pioneer. Cameras and lenses.' },
        { year: '1918', title: 'Panasonic (Japan)', description: 'Matsushita Electric founded. Consumer electronics pioneer.' },
        { year: '1923', title: 'Walt Disney', description: 'Founded Disney Studios, transformed global entertainment.' },
        { year: '1927', title: 'JVC (Japan)', description: 'Victor Company of Japan. Later invented VHS format.' },
        { year: '1933', title: 'Saudi Aramco', description: 'Founded as CASOC. Now world\'s most valuable company at $2+ trillion.' },
        { year: '1937', title: 'Canon & Toyota', description: 'Canon cameras and Toyota automobiles founded in Japan.' },
        { year: '1946', title: 'Sony (Japan)', description: 'Tokyo Tsushin Kogyo founded, became Sony. Walkman, PlayStation.' },
        { year: '1950s', title: 'Warren Buffett', description: 'Began legendary investing career, built Berkshire Hathaway.' },
        { year: '1962', title: 'Sam Walton', description: 'Founded Walmart, revolutionized global retail.' },
        { year: '1975', title: 'Microsoft', description: 'Bill Gates & Paul Allen. Now worth $3+ trillion.' },
        { year: '1976', title: 'Apple Inc.', description: 'Steve Jobs, Wozniak. First to hit $1T, now $3+ trillion.' },
        { year: '1994', title: 'Amazon', description: 'Jeff Bezos. From bookstore to $1.5+ trillion e-commerce giant.' },
        { year: '2004', title: 'Mark Zuckerberg', description: 'Founded Facebook, leader in social media and metaverse.' },
        { year: '2024', title: 'Trillion Dollar Era', description: '7 companies worth over $1 trillion: Apple, Microsoft, NVIDIA, Amazon, Alphabet, Saudi Aramco, Meta.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Corporations: Oldest & Richest Giants"
                description="Explore the oldest and richest corporations in America and internationally - from ancient businesses to modern trillion-dollar tech giants"
                keywords="corporations, oldest companies, richest companies, Apple, Microsoft, Saudi Aramco, Dutch East India Company, business history"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Corporations: Oldest & Richest Giants</Title>
                <Subtitle>From ancient Japanese construction companies to modern trillion-dollar tech empires — discover the most enduring and wealthiest corporations in history.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>💎 Major Business Leaders (1850–Present)</SectionTitle>
            <Grid>
                <TechnologyCard title="Cornelius Vanderbilt" year="1850s" description="Railroads and shipping titan who shaped the Gilded Age." inventor="Railroads" videoURL="https://www.youtube.com/watch?v=H9GvS9F-0-Y" />
                <TechnologyCard title="John D. Rockefeller" year="1863" description="Founder of Standard Oil, revolutionary of the energy industry." inventor="Oil" videoURL="https://www.youtube.com/watch?v=Yf0S7m9uE7A" />
                <TechnologyCard title="Andrew Carnegie" year="1870s" description="Steel magnate and pioneer of large-scale philanthropy." inventor="Steel" videoURL="https://www.youtube.com/watch?v=jWJbX7D_VGo" />
                <TechnologyCard title="Thomas Edison" year="1870s" description="Inventor and founder of General Electric, lighting the world." inventor="Technology" videoURL="https://www.youtube.com/watch?v=ZaxE_M_STT8" />
                <TechnologyCard title="Madam C.J. Walker" year="1905" description="First Black female self-made millionaire, beauty empire pioneer." inventor="Beauty" videoURL="https://www.youtube.com/watch?v=Z6M2rC61shY" />
                <TechnologyCard title="Henry Ford" year="1903" description="Founder of Ford Motor Co., mass production visionary." inventor="Automotive" videoURL="https://www.youtube.com/watch?v=vV_e9S08O3Y" />
                <TechnologyCard title="Walt Disney" year="1923" description="Visionary behind Disney Studios and modern entertainment." inventor="Entertainment" videoURL="https://www.youtube.com/watch?v=p79f8BfM7S8" />
                <TechnologyCard title="Warren Buffett" year="1950s" description="Legendary investor and chairman of Berkshire Hathaway." inventor="Investing" videoURL="https://www.youtube.com/watch?v=2vY3X8_-9kU" />
                <TechnologyCard title="Bill Gates" year="1975" description="Co-founder of Microsoft, leader of the software revolution." inventor="Software" videoURL="https://www.youtube.com/watch?v=Kz6vAt5e8N4" />
                <TechnologyCard title="Steve Jobs" year="1976" description="Co-founder of Apple, revolutionary of personal computing." inventor="Technology" videoURL="https://www.youtube.com/watch?v=UF8uR6Z6KLc" />
                <TechnologyCard title="Jeff Bezos" year="1994" description="Founder of Amazon, pioneer of modern e-commerce." inventor="E-commerce" videoURL="https://www.youtube.com/watch?v=rvv7Z9SQUB4" />
                <TechnologyCard title="Elon Musk" year="2002" description="SpaceX founder and Tesla CEO, pushing limits of tech." inventor="Tech & Space" videoURL="https://www.youtube.com/watch?v=ycPr5-27vSI" />
                <TechnologyCard title="Mark Zuckerberg" year="2004" description="Founder of Meta (Facebook), social media pioneer." inventor="Social Media" videoURL="https://www.youtube.com/watch?v=F_S9Iu2YwI8" />
                <TechnologyCard title="Jensen Huang" year="1993" description="Founder of NVIDIA, leader of the AI hardware boom." inventor="AI Hardware" videoURL="https://www.youtube.com/watch?v=_S7_f6gA93G" />
            </Grid>

            <SectionTitle>🇺🇸 Oldest American Corporations</SectionTitle>
            <Grid>
                <TechnologyCard title="Shirley Plantation" year="1613" description="Virginia plantation, oldest American business still operating after 400+ years." inventor="Colonial Virginia" />
                <TechnologyCard title="Harvard University" year="1636" description="Oldest corporation in the Americas. $50+ billion endowment." inventor="Massachusetts Colony" />
                <TechnologyCard title="Pennsylvania Hospital" year="1752" description="First hospital in America. Founded by Benjamin Franklin." inventor="Benjamin Franklin" />
                <TechnologyCard title="Bank of New York Mellon" year="1784" description="Oldest bank in continuous operation. Founded by Alexander Hamilton." inventor="Alexander Hamilton" />
                <TechnologyCard title="Cigna Insurance" year="1792" description="Oldest insurance company, originally Insurance Company of North America." inventor="Philadelphia Merchants" />
                <TechnologyCard title="DuPont" year="1801" description="Chemical and materials science pioneer. 220+ years of innovation." inventor="E.I. du Pont" />
            </Grid>

            <SectionTitle>💰 Richest American Corporations (2024)</SectionTitle>
            <Grid>
                <TechnologyCard title="Apple Inc." year="$3+ Trillion" description="iPhone, Mac, iPad, Services. First to hit $3 trillion market cap." inventor="Steve Jobs" />
                <TechnologyCard title="Microsoft" year="$3+ Trillion" description="Windows, Azure cloud, Office 365, AI with OpenAI partnership." inventor="Bill Gates" />
                <TechnologyCard title="NVIDIA" year="$2+ Trillion" description="AI chip leader. Powers ChatGPT, self-driving cars, gaming." inventor="Jensen Huang" />
                <TechnologyCard title="Amazon" year="$1.8+ Trillion" description="E-commerce king, AWS cloud leader, Prime ecosystem." inventor="Jeff Bezos" />
                <TechnologyCard title="Alphabet (Google)" year="$1.8+ Trillion" description="Search, YouTube, Android, Cloud, AI with Gemini." inventor="Larry Page & Sergey Brin" />
                <TechnologyCard title="Berkshire Hathaway" year="$900+ Billion" description="Warren Buffett's conglomerate. Insurance, rail, energy, stocks." inventor="Warren Buffett" />
            </Grid>

            <SectionTitle>🌍 Oldest International Corporations</SectionTitle>
            <Grid>
                <TechnologyCard title="Kongō Gumi (Japan)" year="578 AD" description="World's oldest company. Temple construction for 1,428 years until 2006." inventor="Shigemitsu Kongō" />
                <TechnologyCard title="Stora Enso (Sweden)" year="1288" description="Oldest continuously operating company. Started as copper mining." inventor="Swedish Mining" />
                <TechnologyCard title="Cambridge University Press" year="1534" description="Oldest publishing house still operating. Printing for 490 years." inventor="Royal Charter" />
                <TechnologyCard title="Beretta (Italy)" year="1526" description="Oldest active firearms manufacturer. Family-owned for 500 years." inventor="Bartolomeo Beretta" />
                <TechnologyCard title="Dutch East India Company" year="1602" description="First megacorporation. Worth $7.9 trillion adjusted. Pioneered stock trading." inventor="Dutch Republic" />
                <TechnologyCard title="Hoshi Ryokan (Japan)" year="718 AD" description="World's oldest hotel. 1,300+ years of continuous family operation." inventor="Garyo Hoshi" />
            </Grid>

            <SectionTitle>🌐 Richest International Corporations (2024)</SectionTitle>
            <Grid>
                <TechnologyCard title="Saudi Aramco" year="$2+ Trillion" description="World's most valuable company. Controls largest oil reserves." inventor="Saudi Arabia / CASOC" />
                <TechnologyCard title="LVMH (France)" year="$400+ Billion" description="Luxury goods empire. Louis Vuitton, Moët, Hennessy, Dior." inventor="Bernard Arnault" />
                <TechnologyCard title="Taiwan Semiconductor" year="$700+ Billion" description="Makes 90% of world's advanced chips. Powers Apple, NVIDIA." inventor="Morris Chang" />
                <TechnologyCard title="Toyota (Japan)" year="$300+ Billion" description="World's largest automaker by volume. Hybrid pioneer." inventor="Kiichiro Toyoda" />
                <TechnologyCard title="Samsung (Korea)" year="$350+ Billion" description="Electronics, chips, displays, phones. Korea's largest conglomerate." inventor="Lee Byung-chul" />
                <TechnologyCard title="Nestlé (Switzerland)" year="$300+ Billion" description="World's largest food company. 2,000+ brands globally." inventor="Henri Nestlé" />
            </Grid>

            <SectionTitle>🇯🇵 Japanese Electronics Giants</SectionTitle>
            <Grid>
                <TechnologyCard title="Sony" year="1946" description="PlayStation, Walkman, cameras, music, movies. Electronics & entertainment icon." inventor="Masaru Ibuka & Akio Morita" />
                <TechnologyCard title="Panasonic (Matsushita)" year="1918" description="Consumer electronics, batteries, appliances. Founded as National brand." inventor="Konosuke Matsushita" />
                <TechnologyCard title="Toshiba" year="1939" description="Semiconductors, laptops, nuclear power. Landmark flash memory pioneer." inventor="Merged companies" />
                <TechnologyCard title="Hitachi" year="1910" description="Conglomerate: electronics, rail, nuclear, construction equipment." inventor="Namihei Odaira" />
                <TechnologyCard title="Sharp" year="1912" description="LCD pioneer, solar panels, appliances. Ever-Sharp pencil inventor." inventor="Tokuji Hayakawa" />
                <TechnologyCard title="JVC (Victor Japan)" year="1927" description="VHS format creator, audio equipment, broadcasting equipment." inventor="Victor Company of Japan" />
                <TechnologyCard title="Pioneer" year="1938" description="Audio/video equipment, car electronics, DJ equipment pioneer." inventor="Nozomu Matsumoto" />
                <TechnologyCard title="NEC" year="1899" description="IT services, semiconductors, telecommunications equipment." inventor="Kunihiko Iwadare" />
                <TechnologyCard title="Fujitsu" year="1935" description="IT services, computers, supercomputers, semiconductors." inventor="Fuji Electric spin-off" />
                <TechnologyCard title="Canon" year="1937" description="Cameras, printers, medical equipment. Imaging technology leader." inventor="Precision Optical Industry" />
                <TechnologyCard title="Nikon" year="1917" description="Cameras, lenses, semiconductors. Optical precision engineering." inventor="Merger of optical firms" />
                <TechnologyCard title="Mitsubishi Electric" year="1921" description="Electronics, HVAC, factory automation, space systems." inventor="Mitsubishi Shipbuilding" />
            </Grid>

            <YouTubeEmbed videoId="rStL7niR7gs" title="The Rise of Trillion Dollar Companies" />
            <Timeline events={timelineEvents} title="Corporate Giants Through History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="World's Greatest Corporations" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Corporate History" images={carouselImages} />
        </PageContainer>
    );
};

export default Corporations;
