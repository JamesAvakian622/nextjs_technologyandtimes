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
    font-size: 1.75rem;
    color: ${({ theme }) => theme.colors.text};
    margin: 3rem 0 1.5rem;
    text-align: center;
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
`;

const ModalOverlay = styled(motion.div)`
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

const ModalHeader = styled.div`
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

const ModalTitle = styled.h2`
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

const ModalSection = styled.div`
    margin-bottom: 2rem;
`;

const ModalSectionTitle = styled.h3`
    color: white;
    font-size: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`;

const ModalGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
`;

const ModalCard = styled.a`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    transition: all 0.3s;
    cursor: pointer;
    text-decoration: none;
    display: block;
    &:hover {
        transform: scale(1.03);
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
`;

const CardEmoji = styled.div`
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
`;

const CardName = styled.h4`
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.95rem;
    margin-bottom: 0.25rem;
`;

const CardYear = styled.span`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 600;
`;

const Jewelry = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isStoresOpen, setIsStoresOpen] = useState(false);
    const [isTypesOpen, setIsTypesOpen] = useState(false);
    const [isGemsOpen, setIsGemsOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Jewelry & Gems',
        description: 'Explore the history of jewelry from ancient adornments to modern luxury',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Thing', name: 'Diamonds' },
            { '@type': 'Thing', name: 'Gold Jewelry' },
            { '@type': 'Brand', name: 'Tiffany & Co' },
            { '@type': 'Brand', name: 'Cartier' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800', title: 'Diamond Ring', description: 'Precious gemstone' },
        { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800', title: 'Gold Necklace', description: 'Elegant gold chain' },
        { url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800', title: 'Pearl Jewelry', description: 'Classic pearls' },
        { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800', title: 'Gemstones', description: 'Precious stones' },
        { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800', title: 'Bracelet', description: 'Diamond bracelet' },
        { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800', title: 'Earrings', description: 'Drop earrings' },
        { url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800', title: 'Watch', description: 'Luxury timepiece' },
        { url: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800', title: 'Jewelry Box', description: 'Collection display' },
        { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800', title: 'Ruby', description: 'Red gemstone' },
        { url: 'https://images.unsplash.com/photo-1583482183021-50d04a6e0c55?w=800', title: 'Emerald', description: 'Green gemstone' },
        { url: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800', title: 'Sapphire', description: 'Blue gemstone' },
        { url: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800', title: 'Crown Jewels', description: 'Royal treasures' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200', title: 'Ancient Origins', description: '100,000 BCE - Shell beads and bones' },
        { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200', title: 'Egyptian Gold', description: '3000 BCE - Elaborate jewelry crafted' },
        { url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1200', title: 'Pearl Era', description: 'Natural pearls prized worldwide' },
        { url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200', title: 'Diamond Tradition', description: '1477 - First engagement ring' },
        { url: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=1200', title: 'Crown Jewels', description: 'Royal treasures accumulated' },
        { url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200', title: 'Tiffany Era', description: '1886 - Revolutionary setting' },
        { url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200', title: 'Luxury Watches', description: 'Rolex, Patek Philippe, Cartier' },
        { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200', title: 'Modern Luxury', description: 'Present - Jewelry as investment' }
    ];

    const timelineEvents = [
        { year: '100,000 BCE', title: 'First Adornments', description: 'Shell beads and carved bones used as jewelry.' },
        { year: '3000 BCE', title: 'Egyptian Gold', description: 'Elaborate gold jewelry crafted in Egypt.' },
        { year: '1477', title: 'Diamond Ring', description: 'First diamond engagement ring given.' },
        { year: '1837', title: 'Tiffany & Co.', description: 'Charles Tiffany opens in NYC.' },
        { year: '1847', title: 'Cartier Founded', description: 'Louis-François Cartier opens Paris shop.' },
        { year: '1858', title: 'Boucheron Founded', description: 'Frédéric Boucheron opens Parisian house.' },
        { year: '1884', title: 'Bulgari Founded', description: 'Italian luxury brand established in Rome.' },
        { year: '1886', title: 'Tiffany Setting', description: 'Revolutionary 6-prong diamond setting.' },
        { year: '1888', title: 'De Beers Founded', description: 'Diamond mining and marketing begins.' },
        { year: '1895', title: 'Swarovski Founded', description: 'Crystal jewelry and accessories.' },
        { year: '1906', title: 'Van Cleef & Arpels', description: 'Founded in Paris, known for mystery settings.' },
        { year: '1915', title: 'Helzberg Diamonds', description: 'American jewelry retailer founded.' },
        { year: '1916', title: 'Kay Jewelers', description: 'Major U.S. mall jeweler founded.' },
        { year: '1924', title: 'Zales Founded', description: 'Major U.S. chain launched.' },
        { year: '1930s', title: 'Costume Jewelry', description: 'Coco Chanel democratizes adornment.' },
        { year: '1932', title: 'Harry Winston', description: 'King of Diamonds opens in NYC.' },
        { year: '1980', title: 'David Yurman', description: 'Cable bracelet design debuts.' },
        { year: '1982', title: 'Pandora Founded', description: 'Charm bracelets become global phenomenon.' },
        { year: '1999', title: 'Blue Nile', description: 'First major online diamond retailer.' },
        { year: '2000s+', title: 'Online Revolution', description: 'James Allen, Brilliant Earth transform buying.' },
        { year: '2020s', title: 'Lab Diamonds', description: 'Sustainable lab-grown gemstones rise.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Jewelry & Gems"
                description="Explore the history of jewelry from ancient adornments to modern luxury"
                keywords="jewelry, gems, diamonds, gold, silver, precious stones, luxury, Tiffany, Cartier, engagement rings"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💎 Jewelry & Gems</Title>
                <Subtitle>From ancient talismans to modern luxury, jewelry has adorned humanity for over 100,000 years.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsTypesOpen(true)}>💍 Types of Jewelry</ActionButton>
                <ActionButton onClick={() => setIsGemsOpen(true)}>💎 Types of Gemstones</ActionButton>
                <ActionButton onClick={() => setIsStoresOpen(true)}>🏪 Where to Buy</ActionButton>
            </ButtonGroup>

            <SectionTitle>📜 History & Milestones</SectionTitle>
            <Grid>
                <TechnologyCard title="Ancient Origins" year="100,000 BCE" description="Shell beads, carved bones, gold ornaments used as adornment and status." inventor="Ancient Humans" />
                <TechnologyCard title="Egyptian Gold" year="3000 BCE" description="Elaborate gold jewelry with turquoise, lapis lazuli. Tutankhamun's treasures." inventor="Ancient Egypt" />
                <TechnologyCard title="Precious Metals" year="Ancient Times" description="Gold, silver, platinum metalworking refined across civilizations." inventor="Ancient Craftsmen" />
                <TechnologyCard title="Diamond Engagement" year="1477" description="Archduke Maximilian gives Mary of Burgundy first diamond engagement ring." inventor="Archduke Maximilian" />
                <TechnologyCard title="Victorian Jewelry" year="1837-1901" description="Mourning jewelry, cameos, lockets. Queen Victoria's influence." inventor="Victorian Era" />
                <TechnologyCard title="Art Nouveau" year="1890-1910" description="Organic forms, enamel work. René Lalique pioneered style." inventor="René Lalique" />
                <TechnologyCard title="Art Deco" year="1920s-30s" description="Geometric patterns, bold colors. Cartier, Van Cleef masterpieces." inventor="Cartier" />
                <TechnologyCard title="Mid-Century Modern" year="1950s-60s" description="Minimalist designs, bold gold pieces. Post-war prosperity." inventor="Various Houses" />
                <TechnologyCard title="Lab-Grown Diamonds" year="2020s" description="Sustainable, ethical diamonds. Brilliant Earth, Lightbox lead market." inventor="Various Labs" />
            </Grid>

            <SectionTitle>🏛️ Legendary Jewelry Houses</SectionTitle>
            <Grid>
                <TechnologyCard title="Tiffany & Co." year="1837" description="American luxury. Blue box, Tiffany Setting. Breakfast at Tiffany's. LVMH owned." inventor="Charles Tiffany" />
                <TechnologyCard title="Cartier" year="1847" description="French luxury, 'Jeweler of Kings.' Panther motif, Love bracelet. Richemont owned." inventor="Louis-François Cartier" />
                <TechnologyCard title="Bulgari" year="1884" description="Italian luxury. Bold colored gemstones, Serpenti collection. LVMH owned." inventor="Sotirio Bulgari" />
                <TechnologyCard title="Van Cleef & Arpels" year="1906" description="French high jewelry. Mystery Setting, Alhambra collection. Richemont owned." inventor="Alfred Van Cleef" />
                <TechnologyCard title="Harry Winston" year="1932" description="'King of Diamonds.' Hope Diamond donor. Hollywood red carpet jeweler." inventor="Harry Winston" />
                <TechnologyCard title="Chopard" year="1860" description="Swiss luxury jeweler and watchmaker. Happy Diamonds. Palme d'Or creator." inventor="Louis-Ulysse Chopard" />
                <TechnologyCard title="David Yurman" year="1980" description="American designer. Signature Cable bracelet. Sculptural designs." inventor="David Yurman" />
                <TechnologyCard title="Pandora" year="1982" description="Danish company. Charm bracelets worldwide. Customizable collections." inventor="Per Enevoldsen" />
            </Grid>

            <SectionTitle>🛍️ Major Jewelry Retailers</SectionTitle>
            <Grid>
                <TechnologyCard title="Kay Jewelers" year="1916" description="Largest U.S. jewelry retailer. 'Every Kiss Begins with Kay.' Mall presence." inventor="Sol & Edmund Kaufmann" />
                <TechnologyCard title="Zales" year="1924" description="American chain. 'The Diamond Store.' Accessible fine jewelry." inventor="Morris Zale" />
                <TechnologyCard title="Helzberg Diamonds" year="1915" description="American chain. 'I Am Loved' campaign. Engagement ring specialist." inventor="Morris Helzberg" />
                <TechnologyCard title="Jared" year="1993" description="Signet Jewelers brand. 'Galleria of Jewelry.' Premium selection." inventor="Signet" />
                <TechnologyCard title="Blue Nile" year="1999" description="Pioneer online diamond retailer. Build-your-own engagement ring." inventor="Mark Vadon" />
                <TechnologyCard title="James Allen" year="2006" description="Online retailer. 360° diamond viewing technology. Signet owned." inventor="Michele Sigler" />
                <TechnologyCard title="Brilliant Earth" year="2005" description="Ethical diamonds, lab-grown. Sustainability focus. IPO 2021." inventor="Beth Gerstein" />
                <TechnologyCard title="Mejuri" year="2015" description="Modern DTC fine jewelry. Everyday luxury. Toronto-based." inventor="Noura Sakkijha" />
            </Grid>

            <YouTubeEmbed videoId="1UYYLYpyFMs" title="The History of Jewelry" />
            <Timeline events={timelineEvents} title="Jewelry History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Jewelry & Gems" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Jewelry & Gems" images={carouselImages} />

            {/* Types of Jewelry Modal */}
            <AnimatePresence>
                {isTypesOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>💍 Types of Jewelry</ModalTitle>
                            <CloseButton onClick={() => setIsTypesOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>

                        <ModalSection>
                            <ModalSectionTitle>📿 By Item Type</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💍', name: 'Rings', desc: 'Engagement, wedding, fashion' },
                                    { emoji: '📿', name: 'Necklaces', desc: 'Chains, pendants, chokers' },
                                    { emoji: '⌚', name: 'Bracelets', desc: 'Bangles, cuffs, chains' },
                                    { emoji: '💎', name: 'Earrings', desc: 'Studs, hoops, drops' },
                                    { emoji: '🔮', name: 'Pendants', desc: 'Lockets, charms, medallions' },
                                    { emoji: '📍', name: 'Brooches & Pins', desc: 'Decorative fasteners' },
                                    { emoji: '🦶', name: 'Anklets', desc: 'Ankle bracelets' },
                                    { emoji: '👔', name: 'Cufflinks', desc: 'Formal shirt fasteners' },
                                    { emoji: '⏱️', name: 'Watches', desc: 'Luxury timepieces' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🥇 By Material</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🥇', name: 'Gold', desc: 'Yellow, white, rose' },
                                    { emoji: '🥈', name: 'Silver', desc: 'Sterling, fine silver' },
                                    { emoji: '⚪', name: 'Platinum', desc: 'Rare, durable metal' },
                                    { emoji: '⬜', name: 'Titanium', desc: 'Lightweight, strong' },
                                    { emoji: '🔘', name: 'Stainless Steel', desc: 'Durable, affordable' },
                                    { emoji: '🟤', name: 'Brass / Bronze', desc: 'Vintage look' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>✨ By Style</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💎', name: 'Fine Jewelry', desc: 'Precious metals + gems' },
                                    { emoji: '✨', name: 'Fashion Jewelry', desc: 'Trendy, non-precious' },
                                    { emoji: '💒', name: 'Bridal Jewelry', desc: 'Engagement, wedding' },
                                    { emoji: '🏛️', name: 'Vintage / Antique', desc: 'Historical pieces' },
                                    { emoji: '🎨', name: 'Handmade / Artisan', desc: 'Unique craftsmanship' },
                                    { emoji: '👑', name: 'Luxury / Designer', desc: 'High-end brands' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>

            {/* Types of Gemstones Modal */}
            <AnimatePresence>
                {isGemsOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>💎 Types of Gemstones</ModalTitle>
                            <CloseButton onClick={() => setIsGemsOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>

                        <ModalSection>
                            <ModalSectionTitle>👑 Precious Gemstones</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💎', name: 'Diamond', desc: 'Hardest natural gemstone' },
                                    { emoji: '❤️', name: 'Ruby', desc: 'Red corundum' },
                                    { emoji: '💙', name: 'Sapphire', desc: 'Blue corundum' },
                                    { emoji: '💚', name: 'Emerald', desc: 'Green beryl' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>💜 Semi-Precious Gemstones</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💜', name: 'Amethyst', desc: 'Purple quartz' },
                                    { emoji: '🩵', name: 'Aquamarine', desc: 'Blue-green beryl' },
                                    { emoji: '🧡', name: 'Citrine', desc: 'Yellow quartz' },
                                    { emoji: '🔴', name: 'Garnet', desc: 'Red silicate' },
                                    { emoji: '🌈', name: 'Opal', desc: 'Play of color' },
                                    { emoji: '⚪', name: 'Pearl', desc: 'Organic gem' },
                                    { emoji: '💚', name: 'Peridot', desc: 'Olive green' },
                                    { emoji: '🩷', name: 'Topaz', desc: 'Various colors' },
                                    { emoji: '🩵', name: 'Turquoise', desc: 'Blue-green mineral' },
                                    { emoji: '🟢', name: 'Jade', desc: 'Green nephrite/jadeite' },
                                    { emoji: '⚫', name: 'Onyx', desc: 'Black chalcedony' },
                                    { emoji: '💜', name: 'Tanzanite', desc: 'Blue-violet zoisite' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🦪 Organic Gemstones</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '⚪', name: 'Pearl', desc: 'From mollusks' },
                                    { emoji: '🟠', name: 'Amber', desc: 'Fossilized tree resin' },
                                    { emoji: '🔴', name: 'Coral', desc: 'Marine organism' },
                                    { emoji: '⚫', name: 'Jet', desc: 'Fossilized wood' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🔬 Lab-Created Gemstones</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💎', name: 'Lab-Grown Diamond', desc: 'Chemically identical' },
                                    { emoji: '💙', name: 'Lab Sapphire', desc: 'Synthetic corundum' },
                                    { emoji: '✨', name: 'Moissanite', desc: 'Silicon carbide' },
                                    { emoji: '🔷', name: 'Cubic Zirconia', desc: 'Diamond simulant' }
                                ].map((item) => (
                                    <ModalCard key={item.name} as="div">
                                        <CardEmoji>{item.emoji}</CardEmoji>
                                        <CardName>{item.name}</CardName>
                                        <CardYear>{item.desc}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>

            {/* Where to Buy Modal */}
            <AnimatePresence>
                {isStoresOpen && (
                    <ModalOverlay initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ModalHeader>
                            <ModalTitle>🏪 Where to Buy Jewelry & Gems</ModalTitle>
                            <CloseButton onClick={() => setIsStoresOpen(false)}>✕ Close</CloseButton>
                        </ModalHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any store to visit their website</p>

                        <ModalSection>
                            <ModalSectionTitle>👑 Luxury Houses (1800s - Early 1900s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '💙', name: 'Tiffany & Co.', year: '1837', url: 'https://www.tiffany.com' },
                                    { emoji: '🐆', name: 'Cartier', year: '1847', url: 'https://www.cartier.com' },
                                    { emoji: '🔷', name: 'Boucheron', year: '1858', url: 'https://www.boucheron.com' },
                                    { emoji: '🟢', name: 'Bulgari', year: '1884', url: 'https://www.bulgari.com' },
                                    { emoji: '💎', name: 'De Beers', year: '1888', url: 'https://www.debeers.com' },
                                    { emoji: '✨', name: 'Swarovski', year: '1895', url: 'https://www.swarovski.com' },
                                    { emoji: '🍀', name: 'Van Cleef & Arpels', year: '1906', url: 'https://www.vancleefarpels.com' }
                                ].map((store) => (
                                    <ModalCard key={store.name} href={store.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{store.emoji}</CardEmoji>
                                        <CardName>{store.name}</CardName>
                                        <CardYear>Est. {store.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>💍 Retail Chains (Mid 1900s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '❤️', name: 'Helzberg Diamonds', year: '1915', url: 'https://www.helzberg.com' },
                                    { emoji: '💋', name: 'Kay Jewelers', year: '1916', url: 'https://www.kay.com' },
                                    { emoji: '💎', name: 'Zales', year: '1924', url: 'https://www.zales.com' },
                                    { emoji: '👑', name: 'Harry Winston', year: '1932', url: 'https://www.harrywinston.com' },
                                    { emoji: '⌚', name: 'Chopard', year: '1860', url: 'https://www.chopard.com' }
                                ].map((store) => (
                                    <ModalCard key={store.name} href={store.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{store.emoji}</CardEmoji>
                                        <CardName>{store.name}</CardName>
                                        <CardYear>Est. {store.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>✨ Modern Retailers (Late 1900s)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🔗', name: 'David Yurman', year: '1980', url: 'https://www.davidyurman.com' },
                                    { emoji: '🔮', name: 'Pandora', year: '1982', url: 'https://www.pandora.net' },
                                    { emoji: '💎', name: 'Jared', year: '1993', url: 'https://www.jared.com' },
                                    { emoji: '🌐', name: 'Blue Nile', year: '1999', url: 'https://www.bluenile.com' }
                                ].map((store) => (
                                    <ModalCard key={store.name} href={store.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{store.emoji}</CardEmoji>
                                        <CardName>{store.name}</CardName>
                                        <CardYear>Est. {store.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>

                        <ModalSection>
                            <ModalSectionTitle>🌍 Online & Modern (2000s - Today)</ModalSectionTitle>
                            <ModalGrid>
                                {[
                                    { emoji: '🌿', name: 'Brilliant Earth', year: '2005', url: 'https://www.brilliantearth.com' },
                                    { emoji: '🔍', name: 'James Allen', year: '2006', url: 'https://www.jamesallen.com' },
                                    { emoji: '🌸', name: 'Kendra Scott', year: '2002', url: 'https://www.kendrascott.com' },
                                    { emoji: '✨', name: 'Mejuri', year: '2015', url: 'https://www.mejuri.com' },
                                    { emoji: '🎨', name: 'Etsy', year: '2005', url: 'https://www.etsy.com/c/jewelry' },
                                    { emoji: '💍', name: 'Ritani', year: '1999', url: 'https://www.ritani.com' },
                                    { emoji: '💎', name: 'With Clarity', year: '2014', url: 'https://www.withclarity.com' },
                                    { emoji: '🔬', name: 'Lightbox (by De Beers)', year: '2018', url: 'https://lightboxjewelry.com' }
                                ].map((store) => (
                                    <ModalCard key={store.name} href={store.url} target="_blank" rel="noopener noreferrer">
                                        <CardEmoji>{store.emoji}</CardEmoji>
                                        <CardName>{store.name}</CardName>
                                        <CardYear>Est. {store.year}</CardYear>
                                    </ModalCard>
                                ))}
                            </ModalGrid>
                        </ModalSection>
                    </ModalOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Jewelry;
