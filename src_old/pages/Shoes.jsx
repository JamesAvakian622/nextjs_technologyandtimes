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
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
`;

const CompanyCard = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    transition: all 0.3s;
    box-shadow: ${({ theme }) => theme.shadows.sm};
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: ${({ theme }) => theme.shadows.lg};
    }
`;

const CompanyName = styled.h3`
    font-size: 1.2rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
`;

const CompanyMeta = styled.div`
    display: flex;
    gap: 1rem;
    margin-bottom: 0.5rem;
    flex-wrap: wrap;
`;

const CompanyYear = styled.span`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
`;

const CompanyCountry = styled.span`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.secondary};
    font-weight: 500;
`;

const CompanyDesc = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-top: 0.5rem;
`;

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

const Shoes = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isTrademarksOpen, setIsTrademarksOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Shoes & Footwear',
        description: 'Discover the history of footwear from ancient sandals to modern sneakers',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Thing', name: 'Athletic Shoes' },
            { '@type': 'Thing', name: 'Sneaker Culture' },
            { '@type': 'Brand', name: 'Nike' },
            { '@type': 'Brand', name: 'Adidas' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', title: 'Sneakers', description: 'Modern athletic footwear' },
        { url: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800', title: 'Running Shoes', description: 'Sports performance shoes' },
        { url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800', title: 'Colorful Sneakers', description: 'Fashion forward footwear' },
        { url: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800', title: 'High Heels', description: 'Elegant dress shoes' },
        { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800', title: 'Boots', description: 'Leather footwear' },
        { url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800', title: 'Canvas Shoes', description: 'Classic casual style' },
        { url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800', title: 'Sandals', description: 'Summer footwear' },
        { url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800', title: 'Sport Shoes', description: 'Athletic performance' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200', title: 'Ancient Sandals', description: '3500 BCE - Egyptians craft elaborate sandals' },
        { url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200', title: 'Medieval Boots', description: '1800s - Left and right shoes introduced' },
        { url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200', title: 'Converse Era', description: '1917 - Basketball shoes become cultural icon' },
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200', title: 'Nike Revolution', description: '1971 - Athletic shoe empire founded' },
        { url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200', title: 'Sneaker Culture', description: 'Present - Limited editions worth billions' }
    ];

    const timelineEvents = [
        { year: '1825', title: 'Clarks Founded', description: 'UK leather shoe pioneer begins mass production.' },
        { year: '1894', title: 'Bata Founded', description: 'Czech company becomes first global shoe manufacturer.' },
        { year: '1908', title: 'Converse Founded', description: 'Early mass-produced athletic shoes in USA.' },
        { year: '1948', title: 'Puma Founded', description: 'Rudolf Dassler starts sports shoe company in Germany.' },
        { year: '1949', title: 'Adidas Founded', description: 'Adi Dassler creates iconic three-stripe brand.' },
        { year: '1964', title: 'Nike Founded', description: 'Blue Ribbon Sports (later Nike) revolutionizes athletic footwear.' },
        { year: '1984', title: 'Air Jordan', description: 'Nike partners with Michael Jordan, sneaker culture explodes.' },
        { year: '1992', title: 'Skechers Founded', description: 'USA lifestyle and comfort footwear brand launched.' },
        { year: '2002', title: 'Crocs Founded', description: 'EVA foam clogs become global phenomenon.' },
        { year: 'Present', title: 'Global Market', description: 'Footwear industry worth over $400 billion worldwide.' }
    ];

    const earlyPioneers = [
        { name: 'Clarks', year: '1825', country: 'UK', desc: 'Early mass-producer of leather shoes; global expansion in the 20th century' },
        { name: 'Bata', year: '1894', country: 'Czech Republic', desc: 'One of the first truly global shoe manufacturers with factories worldwide' },
        { name: 'Converse', year: '1908', country: 'USA', desc: 'One of the earliest mass-produced athletic shoes (Chuck Taylor All-Star)' },
        { name: 'Puma', year: '1948', country: 'Germany', desc: 'Founded by Rudolf Dassler; early sports shoe pioneer' },
        { name: 'Adidas', year: '1949', country: 'Germany', desc: 'Early innovator in sports shoes; global sportswear icon' },
        { name: 'Nike', year: '1964', country: 'USA', desc: 'Revolutionized athletic footwear and global branding as Blue Ribbon Sports' }
    ];

    const modernManufacturers = [
        { name: 'Nike, Inc.', year: 'Est. 1964', country: 'USA', desc: 'Athletic footwear and apparel; world\'s largest sportswear company' },
        { name: 'Adidas AG', year: 'Est. 1949', country: 'Germany', desc: 'Sportswear and sneakers; iconic three-stripe brand' },
        { name: 'Puma SE', year: 'Est. 1948', country: 'Germany', desc: 'Sports and lifestyle footwear; global athletic brand' },
        { name: 'Skechers USA', year: 'Est. 1992', country: 'USA', desc: 'Lifestyle and comfort footwear; third-largest athletic footwear brand' },
        { name: 'Under Armour', year: 'Est. 1996', country: 'USA', desc: 'Athletic footwear and performance apparel' },
        { name: 'VF Corporation', year: 'Est. 1899', country: 'USA', desc: 'Vans, Timberland, The North Face footwear brands' },
        { name: 'Crocs Inc.', year: 'Est. 2002', country: 'USA', desc: 'EVA foam clogs and lifestyle shoes' },
        { name: 'Bata Corporation', year: 'Est. 1894', country: 'Global', desc: 'Mass-market footwear with presence in 70+ countries' },
        { name: 'Wolverine Worldwide', year: 'Est. 1883', country: 'USA', desc: 'Merrell, Saucony, Hush Puppies, Sperry brands' },
        { name: 'FILA Holdings', year: 'Est. 1911', country: 'South Korea', desc: 'Sportswear and sneakers with retro appeal' },
        { name: 'Prada / Jimmy Choo', year: 'Luxury', country: 'Italy / UK', desc: 'Luxury and designer footwear' },
        { name: 'Timberland (TBL)', year: 'Est. 1952', country: 'USA', desc: 'Outdoor and work footwear, iconic yellow boots' }
    ];

    const americanBrands = [
        { name: "Levi's", year: 'Est. 1853', country: 'USA', desc: 'Iconic denim and global mass-market manufacturer' },
        { name: 'Ralph Lauren', year: 'Est. 1967', country: 'USA', desc: 'Luxury and lifestyle apparel' },
        { name: 'Calvin Klein', year: 'Est. 1968', country: 'USA', desc: 'Global fashion and underwear brand' },
        { name: 'Tommy Hilfiger', year: 'Est. 1985', country: 'USA', desc: 'Classic American style' },
        { name: 'Nike', year: 'Est. 1964', country: 'USA', desc: "World's largest sportswear brand" },
        { name: 'Under Armour', year: 'Est. 1996', country: 'USA', desc: 'Performance sportswear' },
        { name: 'Carhartt', year: 'Est. 1889', country: 'USA', desc: 'Workwear and rugged apparel' },
        { name: 'Patagonia', year: 'Est. 1973', country: 'USA', desc: 'Outdoor clothing, sustainability-focused' },
        { name: 'Todd Shelton', year: 'Modern', country: 'USA', desc: 'U.S.-made menswear manufacturer' }
    ];

    const frenchBrands = [
        { name: 'Chanel', year: 'Est. 1910', country: 'France', desc: 'Haute couture and luxury fashion house' },
        { name: 'Louis Vuitton', year: 'Est. 1854', country: 'France', desc: 'Luxury fashion and leather goods' },
        { name: 'Dior', year: 'Est. 1946', country: 'France', desc: 'Couture and ready-to-wear' },
        { name: 'Saint Laurent', year: 'Est. 1961', country: 'France', desc: 'High fashion' },
        { name: 'Givenchy', year: 'Est. 1952', country: 'France', desc: 'Luxury fashion house' },
        { name: 'Lacoste', year: 'Est. 1933', country: 'France', desc: 'Sportswear and casualwear' },
        { name: 'Hermès', year: 'Est. 1837', country: 'France', desc: 'High-end apparel and leather goods' },
        { name: 'Balmain', year: 'Est. 1945', country: 'France', desc: 'Luxury fashion house' }
    ];

    const japaneseBrands = [
        { name: 'Uniqlo', year: 'Est. 1984', country: 'Japan', desc: 'Global apparel giant' },
        { name: 'Comme des Garçons', year: 'Est. 1969', country: 'Japan', desc: 'Avant-garde fashion' },
        { name: 'A Bathing Ape (BAPE)', year: 'Est. 1993', country: 'Japan', desc: 'Streetwear icon' },
        { name: 'Undercover', year: 'Est. 1990', country: 'Japan', desc: 'High-end street fashion' },
        { name: 'Issey Miyake', year: 'Est. 1970', country: 'Japan', desc: 'Innovative textiles and design' },
        { name: 'Yohji Yamamoto', year: 'Est. 1972', country: 'Japan', desc: 'Avant-garde fashion' },
        { name: 'Hiroshi Kato', year: 'Modern', country: 'Japan', desc: 'Japanese denim brand manufacturing in the U.S.' },
        { name: 'Visvim', year: 'Est. 2000', country: 'Japan', desc: 'High-end artisanal clothing' }
    ];

    const germanBrands = [
        { name: 'Adidas', year: 'Est. 1949', country: 'Germany', desc: "One of the world's largest sportswear manufacturers" },
        { name: 'Puma', year: 'Est. 1948', country: 'Germany', desc: 'Global sportswear brand' },
        { name: 'Hugo Boss', year: 'Est. 1924', country: 'Germany', desc: 'Luxury and business fashion' },
        { name: 'Jack Wolfskin', year: 'Est. 1981', country: 'Germany', desc: 'Outdoor clothing' },
        { name: 'Escada', year: 'Est. 1978', country: 'Germany', desc: "Luxury women's fashion" },
        { name: 'Bogner', year: 'Est. 1932', country: 'Germany', desc: 'Ski and luxury sportswear' },
        { name: 's.Oliver', year: 'Est. 1969', country: 'Germany', desc: 'Mass-market fashion' },
        { name: 'Tom Tailor', year: 'Est. 1962', country: 'Germany', desc: 'Casualwear brand' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Shoes & Footwear"
                description="Discover the history of footwear from ancient sandals to modern sneakers, featuring major manufacturers like Nike, Adidas, and more"
                keywords="shoes, footwear, sneakers, Nike, Adidas, Puma, Converse, athletic shoes, boots"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>👟 Shoes & Footwear</Title>
                <Subtitle>From ancient sandals to high-tech sneakers, footwear has evolved from protection to performance to fashion statement. Explore the companies that shaped the global footwear industry.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsTrademarksOpen(true)}>™️ View Trademarks</ActionButton>
            </ButtonGroup>

            <SectionTitle>🏁 Early Global Footwear Pioneers</SectionTitle>
            <CompanyGrid>
                {earlyPioneers.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>Founded {company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🌍 Today's Major International Shoe Manufacturers</SectionTitle>
            <CompanyGrid>
                {modernManufacturers.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>{company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🇺🇸 Major American Brands</SectionTitle>
            <CompanyGrid>
                {americanBrands.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>{company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🇫🇷 Famous French Fashion Houses</SectionTitle>
            <CompanyGrid>
                {frenchBrands.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>{company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🇯🇵 Famous Japanese Clothing Brands</SectionTitle>
            <CompanyGrid>
                {japaneseBrands.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>{company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>🇩🇪 Famous German Clothing Brands</SectionTitle>
            <CompanyGrid>
                {germanBrands.map((company) => (
                    <CompanyCard key={company.name}>
                        <CompanyName>{company.name}</CompanyName>
                        <CompanyMeta>
                            <CompanyYear>{company.year}</CompanyYear>
                            <CompanyCountry>📍 {company.country}</CompanyCountry>
                        </CompanyMeta>
                        <CompanyDesc>{company.desc}</CompanyDesc>
                    </CompanyCard>
                ))}
            </CompanyGrid>

            <SectionTitle>📊 Footwear History Overview</SectionTitle>
            <Grid>
                <TechnologyCard title="Ancient Footwear" year="40,000 BCE" description="Animal hide wrappings, woven sandals protected early humans." inventor="Early Humans" />
                <TechnologyCard title="Medieval Shoes" year="Medieval Period" description="Pointed shoes, clogs, leather boots crafted by artisans." inventor="Medieval Craftsmen" />
                <TechnologyCard title="High Heels" year="1600s+" description="From Persian cavalry to elegant fashion statements." inventor="Persian Cavalry" />
                <TechnologyCard title="Athletic Shoes" year="1900s" description="Nike, Adidas, Puma drive sports innovation and performance." inventor="Athletic Brands" />
                <TechnologyCard title="Sneaker Culture" year="1980s+" description="Air Jordans, Yeezys become valuable collectibles." inventor="Nike & Kanye West" />
                <TechnologyCard title="Smart Shoes" year="2020s" description="Fitness tracking, self-lacing, and connected footwear." inventor="Nike, Tech Companies" />
            </Grid>

            <YouTubeEmbed videoId="pGDFV09hAE8" title="The History of Sneakers" />
            <Timeline events={timelineEvents} title="Footwear Industry Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Shoes & Footwear" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Shoes & Footwear" images={carouselImages} />

            {/* Trademarks Modal */}
            <AnimatePresence>
                {isTrademarksOpen && (
                    <TrademarkOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <TrademarkHeader>
                            <TrademarkTitle>™️ Footwear & Fashion Trademarks</TrademarkTitle>
                            <CloseButton onClick={() => setIsTrademarksOpen(false)}>✕ Close</CloseButton>
                        </TrademarkHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <TrademarkSection>
                            <TrademarkSectionTitle>🇺🇸 USA Trademarks</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '✓', name: 'Nike', reg: '®', url: 'https://www.nike.com' },
                                    { logo: '👟', name: 'Converse', reg: '®', url: 'https://www.converse.com' },
                                    { logo: '🏈', name: 'Under Armour', reg: '®', url: 'https://www.underarmour.com' },
                                    { logo: '👖', name: "Levi's", reg: '®', url: 'https://www.levi.com' },
                                    { logo: '🐊', name: 'Crocs', reg: '®', url: 'https://www.crocs.com' },
                                    { logo: '🏇', name: 'Ralph Lauren', reg: '®', url: 'https://www.ralphlauren.com' },
                                    { logo: '🔲', name: 'Calvin Klein', reg: '®', url: 'https://www.calvinklein.com' },
                                    { logo: '🔴🔵', name: 'Tommy Hilfiger', reg: '®', url: 'https://www.tommyhilfiger.com' },
                                    { logo: '🥾', name: 'Timberland', reg: '®', url: 'https://www.timberland.com' },
                                    { logo: '⛰️', name: 'Patagonia', reg: '®', url: 'https://www.patagonia.com' },
                                    { logo: '🛹', name: 'Vans', reg: '®', url: 'https://www.vans.com' },
                                    { logo: '🔨', name: 'Carhartt', reg: '®', url: 'https://www.carhartt.com' }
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
                            <TrademarkSectionTitle>🇬🇧 UK Trademarks</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '👞', name: 'Clarks', reg: '®', url: 'https://www.clarks.com' },
                                    { logo: '🏁', name: 'Dr. Martens', reg: '®', url: 'https://www.drmartens.com' },
                                    { logo: '💎', name: 'Jimmy Choo', reg: '®', url: 'https://www.jimmychoo.com' },
                                    { logo: '🧥', name: 'Burberry', reg: '®', url: 'https://www.burberry.com' },
                                    { logo: '🎩', name: "Church's", reg: '®', url: 'https://www.church-footwear.com' },
                                    { logo: '🦶', name: 'Hunter Boots', reg: '®', url: 'https://www.hunterboots.com' }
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
                            <TrademarkSectionTitle>🇩🇪 Germany Trademarks</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '〰️〰️〰️', name: 'Adidas', reg: '®', url: 'https://www.adidas.com' },
                                    { logo: '🐆', name: 'Puma', reg: '®', url: 'https://www.puma.com' },
                                    { logo: '🎩', name: 'Hugo Boss', reg: '®', url: 'https://www.hugoboss.com' },
                                    { logo: '🐺', name: 'Jack Wolfskin', reg: '®', url: 'https://www.jack-wolfskin.com' },
                                    { logo: '⛷️', name: 'Bogner', reg: '®', url: 'https://www.bogner.com' },
                                    { logo: '👗', name: 'Escada', reg: '®', url: 'https://www.escada.com' }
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
                            <TrademarkSectionTitle>🌏 Asia Trademarks</TrademarkSectionTitle>
                            <TrademarkGrid>
                                {[
                                    { logo: '🔴', name: 'Uniqlo', reg: '®', country: 'Japan', url: 'https://www.uniqlo.com' },
                                    { logo: '❤️', name: 'Comme des Garçons', reg: '®', country: 'Japan', url: 'https://www.comme-des-garcons.com' },
                                    { logo: '🦍', name: 'A Bathing Ape', reg: '®', country: 'Japan', url: 'https://bape.com' },
                                    { logo: '🌸', name: 'Issey Miyake', reg: '®', country: 'Japan', url: 'https://www.isseymiyake.com' },
                                    { logo: '⚫', name: 'Yohji Yamamoto', reg: '®', country: 'Japan', url: 'https://www.yohjiyamamoto.co.jp' },
                                    { logo: '🇫', name: 'FILA', reg: '®', country: 'South Korea', url: 'https://www.fila.com' },
                                    { logo: '👟', name: 'Bata', reg: '®', country: 'Global/Asia', url: 'https://www.bata.com' },
                                    { logo: '🌿', name: 'Visvim', reg: '®', country: 'Japan', url: 'https://www.visvim.tv' }
                                ].map((tm) => (
                                    <TrademarkCard key={tm.name} href={tm.url} target="_blank" rel="noopener noreferrer">
                                        <TrademarkLogo>{tm.logo}</TrademarkLogo>
                                        <TrademarkName>{tm.name}</TrademarkName>
                                        <TrademarkTM>{tm.reg} {tm.country}</TrademarkTM>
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

export default Shoes;
