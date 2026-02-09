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

const TrademarkOverlay = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #000000;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 2rem;
`;

const TrademarkHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    position: sticky;
    top: 60px;
    background: rgba(0, 0, 0, 0.95);
    padding: 1rem;
    border-radius: 0.5rem;
    z-index: 10;
`;

const TrademarkTitle = styled.h2`
    color: white;
    font-size: 1.5rem;
`;

const CloseButton = styled.button`
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    &:hover { opacity: 0.8; }
`;

const TrademarkSection = styled.div`
    margin-bottom: 2rem;
`;

const TrademarkSectionTitle = styled.h3`
    color: white;
    font-size: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`;

const TrademarkGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
`;

const TrademarkCard = styled.a`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    text-decoration: none;
    transition: all 0.3s;
    cursor: pointer;
    display: block;
    &:hover {
        transform: scale(1.05);
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
`;

const TrademarkLogo = styled.div`
    font-size: 3rem;
    margin-bottom: 0.75rem;
`;

const TrademarkName = styled.h4`
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    margin-bottom: 0.25rem;
`;

const TrademarkTM = styled.span`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 600;
`;

const Food = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isTrademarksOpen, setIsTrademarksOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Food & Agriculture Technology',
        description: 'Explore food technology from farming to fast food, including organic and sustainable agriculture',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Thing', name: 'Agriculture' },
            { '@type': 'Thing', name: 'Fast Food' },
            { '@type': 'Thing', name: 'Organic Farming' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800', title: 'Farm Field', description: 'Agricultural farmland' },
        { url: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800', title: 'Fast Food', description: 'Quick service meal' },
        { url: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800', title: 'Fresh Produce', description: 'Farmers market' },
        { url: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800', title: 'Modern Farming', description: 'Agricultural tech' },
        { url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800', title: 'Greenhouse', description: 'Indoor farming' },
        { url: 'https://images.unsplash.com/photo-1416453072034-c8dbfa2856b5?w=800', title: 'Organic', description: 'Organic produce' },
        { url: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800', title: 'Dairy', description: 'Milk production' },
        { url: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800', title: 'Meat', description: 'Food processing' },
        { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800', title: 'Gourmet Food', description: 'Fine dining' },
        { url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800', title: 'Healthy Meal', description: 'Nutritious food' },
        { url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800', title: 'Restaurant', description: 'Dining experience' },
        { url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800', title: 'Baking', description: 'Fresh bread' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200', title: 'Agricultural Revolution', description: '1800s - Canning and pasteurization preserve food' },
        { url: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1200', title: 'Dairy Industry', description: '1856 - Pasteurization makes milk safe' },
        { url: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=1200', title: 'Mechanized Farming', description: '1950s - Tractors increase crop yields' },
        { url: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=1200', title: 'Fast Food Era', description: "1940s+ - McDonald's standardizes service" },
        { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200', title: 'Global Cuisine', description: 'World flavors become accessible' },
        { url: 'https://images.unsplash.com/photo-1416453072034-c8dbfa2856b5?w=1200', title: 'Organic Movement', description: '1990s - Sustainable farming rises' },
        { url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=1200', title: 'Vertical Farming', description: '2010s - Indoor agriculture grows' },
        { url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200', title: 'Future Food', description: 'Present - Lab-grown meat and plant-based' }
    ];

    const timelineEvents = [
        { year: '1810', title: 'Canning', description: 'Nicolas Appert develops food preservation.' },
        { year: '1856', title: 'Pasteurization', description: 'Louis Pasteur kills bacteria in milk.' },
        { year: '1866', title: 'Nestlé & General Mills', description: 'Two food giants founded same year.' },
        { year: '1892', title: 'Coca-Cola Company', description: 'Asa Candler incorporates Coca-Cola.' },
        { year: '1906', title: "Kellogg's", description: 'W.K. Kellogg founds cereal company.' },
        { year: '1909', title: 'Ajinomoto', description: 'Japanese company invents MSG.' },
        { year: '1911', title: 'Mars, Inc.', description: 'Frank Mars starts candy company.' },
        { year: '1919', title: 'Danone & Conagra', description: 'French dairy and US foods founded.' },
        { year: '1920s', title: 'Frozen Foods', description: 'Birdseye pioneers flash-freezing.' },
        { year: '1929', title: 'Unilever', description: 'UK/Dutch merger creates food giant.' },
        { year: '1940', title: 'Fast Food Era', description: "McDonald's standardizes service." },
        { year: '1948', title: 'Instant Noodles', description: 'Nissin invents Cup Noodles.' },
        { year: '1965', title: 'PepsiCo', description: 'Pepsi and Frito-Lay merge.' },
        { year: '1967', title: 'Countertop Microwave', description: 'Amana introduces Radarange for home use.' },
        { year: '1990s', title: 'Organic Movement', description: 'Organic farming gains popularity.' },
        { year: '2020s', title: 'Plant-Based Era', description: 'Beyond Meat, Impossible Foods rise.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Food & Agriculture Technology"
                description="Explore food technology from farming to fast food and sustainable agriculture"
                keywords="food technology, agriculture, fast food, organic farming, vertical farming"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Food & Agriculture Technology</Title>
                <Subtitle>From traditional farming to lab-grown meat and vertical farms, food production has evolved to feed billions.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsTrademarksOpen(true)}>™️ View Trademarks</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Fast Food" year="1940-Present" description="Standardized preparation and franchising." inventor="McDonald's" />
                <TechnologyCard title="Meat Production" year="1900s+" description="Factory farming to lab-grown alternatives." inventor="Various" />
                <TechnologyCard title="Dairy Industry" year="1856+" description="Pasteurization and industrial processing." inventor="Louis Pasteur" />
                <TechnologyCard title="Frozen Foods" year="1920s" description="Flash-freezing preserves food quality." inventor="Clarence Birdseye" />
                <TechnologyCard title="Organic Farming" year="1990s+" description="Chemical-free, sustainable agriculture." inventor="Organic movement" />
                <TechnologyCard title="Vertical Farming" year="2010s+" description="Indoor agriculture with LEDs and hydroponics." inventor="Agtech companies" />
                <TechnologyCard title="Lab-Grown Meat" year="2013+" description="Cultured meat from animal cells." inventor="Biotech companies" />
                <TechnologyCard title="Plant-Based" year="2010s+" description="Meat alternatives from plants." inventor="Beyond Meat, Impossible" />
                <TechnologyCard title="Nestlé" year="1866" description="World's largest food company. $94B revenue. Beverages, dairy, pet food." inventor="Henri Nestlé" />
                <TechnologyCard title="PepsiCo" year="1965" description="Pepsi, Lay's, Quaker, Gatorade. $79B revenue." inventor="Donald Kendall" />
                <TechnologyCard title="Coca-Cola" year="1892" description="World's #1 beverage company. Coke, Sprite, Minute Maid." inventor="Asa Candler" />
                <TechnologyCard title="Kraft Heinz" year="2015" description="Heinz, Kraft, Oscar Mayer. $26B revenue." inventor="H.J. Heinz / Kraft" />
                <TechnologyCard title="General Mills" year="1866" description="Cheerios, Betty Crocker, Häagen-Dazs, Pillsbury." inventor="Cadwallader Washburn" />
                <TechnologyCard title="Mondelez" year="2012" description="Oreo, Cadbury, Toblerone, Ritz. $34B revenue." inventor="Kraft spin-off" />
                <TechnologyCard title="Mars, Inc." year="1911" description="M&Ms, Snickers, Pedigree, Wrigley's. Private, $45B revenue." inventor="Frank Mars" />
                <TechnologyCard title="Conagra" year="1919" description="Frozen foods, snacks. Birds Eye, Reddi-wip, Slim Jim." inventor="Alva Kinney" />
                <TechnologyCard title="Kellogg's" year="1906" description="Cereals & snacks. Corn Flakes, Frosted Flakes, Pringles." inventor="W.K. Kellogg" />
                <TechnologyCard title="Tyson Foods" year="1935" description="Largest meat producer. Chicken, beef, pork." inventor="John W. Tyson" />
                <TechnologyCard title="Unilever" year="1929" description="Ben & Jerry's, Magnum, Hellmann's. $60B revenue." inventor="Lever/Margarine Unie" />
                <TechnologyCard title="Danone" year="1919" description="Dairy, water, baby food. Activia, Evian." inventor="Isaac Carasso" />
                <TechnologyCard title="Ajinomoto" year="1909" description="MSG inventor. Seasonings, frozen foods, amino acids." inventor="Kikunae Ikeda" />
                <TechnologyCard title="Nissin Foods" year="1948" description="Instant noodles inventor. Cup Noodles, Top Ramen." inventor="Momofuku Ando" />
                <TechnologyCard title="Frigidaire" year="1916" description="American refrigerator pioneer, now makes ovens and ranges." inventor="Guardian Frigerator Co." />
                <TechnologyCard title="Amana" year="1934" description="Introduced first countertop microwave oven (1967)." inventor="George Foerstner" />
                <TechnologyCard title="Magic Chef" year="1929" description="American gas range manufacturer, merged with Maytag." inventor="American Stove Co." />
                <TechnologyCard title="Sharp" year="1912" description="Japanese electronics, pioneered microwave technology." inventor="Tokuji Hayakawa" />
                <TechnologyCard title="Panasonic" year="1918" description="Japanese electronics giant, leading microwave and oven maker." inventor="Konosuke Matsushita" />
            </Grid>

            <YouTubeEmbed videoId="lJ51c2t6Nls" title="Is lab-grown meat the future of food? | DW Documentary" />
            <Timeline events={timelineEvents} title="Food Technology Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Food & Agriculture" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Food & Agriculture" images={carouselImages} />

            {/* Trademarks Modal */}
            <AnimatePresence>
                {isTrademarksOpen && (
                    <TrademarkOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <TrademarkHeader>
                            <TrademarkTitle>™️ Food & Agriculture Trademarks</TrademarkTitle>
                            <CloseButton onClick={() => setIsTrademarksOpen(false)}>✕ Close</CloseButton>
                        </TrademarkHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🍔 Fast Food Chains</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🍔', name: "McDonald's", reg: '®', url: 'https://www.mcdonalds.com' },
                                    { logo: '👑', name: 'Burger King', reg: '®', url: 'https://www.bk.com' },
                                    { logo: '🌮', name: 'Taco Bell', reg: '®', url: 'https://www.tacobell.com' },
                                    { logo: '🐔', name: 'KFC', reg: '®', url: 'https://www.kfc.com' },
                                    { logo: '🥪', name: 'Subway', reg: '®', url: 'https://www.subway.com' },
                                    { logo: '🍕', name: "Domino's", reg: '®', url: 'https://www.dominos.com' },
                                    { logo: '🧇', name: 'Chick-fil-A', reg: '®', url: 'https://www.chick-fil-a.com' },
                                    { logo: '🍦', name: "Wendy's", reg: '®', url: 'https://www.wendys.com' },
                                    { logo: '☕', name: 'Starbucks', reg: '®', url: 'https://www.starbucks.com' },
                                    { logo: '🍩', name: "Dunkin'", reg: '®', url: 'https://www.dunkindonuts.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🥤 Beverage Companies</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🥤', name: 'Coca-Cola', reg: '®', url: 'https://www.coca-cola.com' },
                                    { logo: '🥤', name: 'PepsiCo', reg: '®', url: 'https://www.pepsico.com' },
                                    { logo: '🐂', name: 'Red Bull', reg: '®', url: 'https://www.redbull.com' },
                                    { logo: '💧', name: 'Nestlé Waters', reg: '®', url: 'https://www.nestle.com' },
                                    { logo: '⚡', name: 'Monster Energy', reg: '®', url: 'https://www.monsterenergy.com' },
                                    { logo: '🧃', name: 'Tropicana', reg: '®', url: 'https://www.tropicana.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🍫 Snacks & Confectionery</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🍫', name: 'Mars', reg: '®', url: 'https://www.mars.com' },
                                    { logo: '🍪', name: 'Mondelez', reg: '®', url: 'https://www.mondelezinternational.com' },
                                    { logo: '🥔', name: "Lay's", reg: '®', url: 'https://www.lays.com' },
                                    { logo: '🌰', name: 'Ferrero', reg: '®', url: 'https://www.ferrero.com' },
                                    { logo: '🍬', name: 'Hershey', reg: '®', url: 'https://www.thehersheycompany.com' },
                                    { logo: '🥜', name: "Kellogg's", reg: '®', url: 'https://www.kelloggs.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🏭 Major Food Corporations</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🏭', name: 'Nestlé', reg: '®', url: 'https://www.nestle.com' },
                                    { logo: '🏭', name: 'Unilever', reg: '®', url: 'https://www.unilever.com' },
                                    { logo: '🏭', name: 'General Mills', reg: '®', url: 'https://www.generalmills.com' },
                                    { logo: '🏭', name: 'Kraft Heinz', reg: '®', url: 'https://www.kraftheinzcompany.com' },
                                    { logo: '🏭', name: 'Danone', reg: '®', url: 'https://www.danone.com' },
                                    { logo: '🏭', name: 'Conagra', reg: '®', url: 'https://www.conagrabrands.com' },
                                    { logo: '🥩', name: 'Tyson Foods', reg: '®', url: 'https://www.tysonfoods.com' },
                                    { logo: '🐄', name: 'JBS', reg: '®', url: 'https://www.jbs.com.br' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🌱 Plant-Based & Organic</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🌱', name: 'Beyond Meat', reg: '®', url: 'https://www.beyondmeat.com' },
                                    { logo: '🌱', name: 'Impossible Foods', reg: '®', url: 'https://www.impossiblefoods.com' },
                                    { logo: '🥛', name: 'Oatly', reg: '®', url: 'https://www.oatly.com' },
                                    { logo: '🥬', name: 'Whole Foods', reg: '®', url: 'https://www.wholefoodsmarket.com' },
                                    { logo: '🌾', name: "Amy's Kitchen", reg: '®', url: 'https://www.amys.com' },
                                    { logo: '🥗', name: "Annie's", reg: '®', url: 'https://www.annies.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🍜 Asian Food Brands</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🍜', name: 'Nissin', reg: '®', url: 'https://www.nissin.com' },
                                    { logo: '🧂', name: 'Ajinomoto', reg: '®', url: 'https://www.ajinomoto.com' },
                                    { logo: '🍶', name: 'Kikkoman', reg: '®', url: 'https://www.kikkoman.com' },
                                    { logo: '🍱', name: 'Maruchan', reg: '®', url: 'https://www.maruchan.com' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} Registered Trademark</TrademarkTM>
                                    </TrademarkCard>
                                ))}
                            </TrademarkGrid>
                        </TrademarkSection>
                    </TrademarkOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Food;
