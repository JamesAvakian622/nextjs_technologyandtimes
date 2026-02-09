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

const Clothing = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Clothing & Fashion',
        description: 'Explore the evolution of clothing from necessity to global fashion industry',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Fashion Industry' },
            { '@type': 'Thing', name: 'Haute Couture' },
            { '@type': 'Thing', name: 'Textiles' },
            { '@type': 'Thing', name: 'Fast Fashion' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800', title: 'Fashion Runway', description: 'Models walking the catwalk' },
        { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800', title: 'Clothing Rack', description: 'Designer clothing collection' },
        { url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800', title: 'Elegant Dress', description: 'High fashion garment' },
        { url: 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=800', title: 'Textile Fabric', description: 'Clothing materials' },
        { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800', title: 'Street Style', description: 'Urban fashion trends' },
        { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800', title: 'Shopping', description: 'Fashion retail experience' },
        { url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800', title: 'Jeans', description: 'Classic denim fashion' },
        { url: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800', title: 'Fabric Patterns', description: 'Textile design' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=1200', title: 'Early Textiles', description: '5000 BCE - Weaving enables sophisticated garments' },
        { url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200', title: 'Industrial Revolution', description: '1850s - Sewing machine transforms production' },
        { url: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1200', title: 'Haute Couture', description: '1920s - Paris becomes fashion capital' },
        { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200', title: 'Street Style', description: '1970s-90s - Casual fashion goes mainstream' },
        { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200', title: 'Fast Fashion', description: 'Present - Rapid production and sustainability movement' }
    ];

    const timelineEvents = [
        { year: '1825', title: 'Clarks', description: 'British shoemaker Clarks founded.' },
        { year: '1837', title: 'Hermès', description: 'French luxury house founded, Birkin bags.' },
        { year: '1853', title: 'Levi\'s', description: 'Levi Strauss founds denim empire.' },
        { year: '1854', title: 'Louis Vuitton', description: 'French luxury trunk maker founded.' },
        { year: '1889', title: 'Carhartt', description: 'American workwear brand founded.' },
        { year: '1894', title: 'Bata', description: 'Global shoe manufacturer founded in Czechia.' },
        { year: '1906', title: 'New Balance', description: 'Arch support specialist founded.' },
        { year: '1908', title: 'Converse', description: 'Rubber shoe company launches All-Stars.' },
        { year: '1910', title: 'Chanel', description: 'Coco Chanel opens first boutique.' },
        { year: '1924', title: 'Hugo Boss', description: 'German fashion house founded.' },
        { year: '1933', title: 'Lacoste', description: 'René Lacoste creates polo shirts.' },
        { year: '1946', title: 'Dior', description: 'Christian Dior\'s New Look revolution.' },
        { year: '1948', title: 'Puma & Adidas', description: 'Dassler brothers split, create rivals.' },
        { year: '1949', title: 'ASICS', description: 'Onitsuka Tiger founded in Japan.' },
        { year: '1964', title: 'Nike', description: 'Blue Ribbon Sports founded, becomes Nike.' },
        { year: '1966', title: 'Vans', description: 'Van Doren Rubber Company opens.' },
        { year: '1967', title: 'Ralph Lauren', description: 'Polo brand launches in New York.' },
        { year: '1973', title: 'Timberland', description: ' Waterproof boot icon launched.' },
        { year: '1984', title: 'Uniqlo', description: 'Japanese fast-fashion giant founded.' },
        { year: '1992', title: 'Skechers', description: 'Lifestyle footwear brand founded.' },
        { year: '1993', title: 'BAPE', description: 'A Bathing Ape streetwear launches.' },
        { year: '2002', title: 'Crocs', description: 'Foam clog shoes introduced.' },
        { year: '2020s', title: 'Sustainability', description: 'Eco-friendly materials, ethical fashion.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Clothing & Fashion"
                description="Explore the evolution of clothing from necessity to global fashion industry"
                keywords="clothing, fashion, apparel, textiles, garments, fashion industry"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Clothing & Fashion</Title>
                <Subtitle>From basic protection to artistic expression, clothing has evolved from necessity to a trillion-dollar global industry.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Textile Innovation" year="5000 BCE-Present" description="Cotton, wool, silk, synthetic fibers transformed fashion." inventor="Various Cultures" />
                <TechnologyCard title="Sewing Machine" year="1850s" description="Industrial production replaces hand-sewing." inventor="Elias Howe, Isaac Singer" />
                <TechnologyCard title="Haute Couture" year="1860s+" description="Paris, Milan, New York become fashion capitals." inventor="Charles Frederick Worth" />
                <TechnologyCard title="Department Stores" year="Late 1800s" description="Macy's, Bloomingdale's democratize fashion." inventor="Retail Pioneers" />
                <TechnologyCard title="Fast Fashion" year="1990s+" description="Rapid production, affordable trendy clothing." inventor="Zara, H&M" />
                <TechnologyCard title="Sustainable Fashion" year="2020s" description="Eco-friendly materials and ethical production." inventor="Various brands" />

                {/* 🧵 Sewing Machine Manufacturers */}
                <TechnologyCard title="Singer" year="1851" description="American sewing machine pioneer. Revolutionized garment production worldwide." inventor="Isaac Singer" />
                <TechnologyCard title="Pfaff" year="1862" description="German precision sewing machines. Industrial and home machines." inventor="Georg Michael Pfaff" />
                <TechnologyCard title="Bernina" year="1893" description="Swiss premium sewing machines. Known for quality and innovation." inventor="Karl Friedrich Gegauf" />
                <TechnologyCard title="Brother" year="1908" description="Japanese sewing machine giant. Also printers and electronics." inventor="Kanekichi Yasui" />
                <TechnologyCard title="Janome" year="1921" description="Japanese manufacturer. World's largest sewing machine maker." inventor="Yosaku Ose" />
                <TechnologyCard title="Juki" year="1938" description="Japanese industrial sewing machines. #1 in industrial market." inventor="Juki Corporation" />

                {/* 🇺🇸 American Brands */}
                <TechnologyCard title="Levi's" year="1853" description="Iconic American denim. Invented blue jeans. Global workwear legend." inventor="Levi Strauss" />
                <TechnologyCard title="Ralph Lauren" year="1967" description="Polo brand, luxury lifestyle apparel. $6B revenue." inventor="Ralph Lauren" />
                <TechnologyCard title="Calvin Klein" year="1968" description="Global fashion, underwear, fragrance empire." inventor="Calvin Klein" />
                <TechnologyCard title="Tommy Hilfiger" year="1985" description="Classic American preppy style. Global brand." inventor="Tommy Hilfiger" />
                <TechnologyCard title="Nike" year="1964" description="World's largest sportswear brand. $50B+ revenue." inventor="Phil Knight & Bill Bowerman" />
                <TechnologyCard title="Under Armour" year="1996" description="Performance sportswear and athletic gear." inventor="Kevin Plank" />
                <TechnologyCard title="Carhartt" year="1889" description="Rugged American workwear. Streetwear crossover." inventor="Hamilton Carhartt" />
                <TechnologyCard title="Patagonia" year="1973" description="Outdoor clothing, sustainability pioneer." inventor="Yvon Chouinard" />

                {/* 🇫🇷 French Brands */}
                <TechnologyCard title="Chanel" year="1910" description="Haute couture icon. Little black dress, Chanel No. 5." inventor="Coco Chanel" />
                <TechnologyCard title="Louis Vuitton" year="1854" description="Luxury fashion and leather goods. LVMH's crown jewel." inventor="Louis Vuitton" />
                <TechnologyCard title="Dior" year="1946" description="Couture and ready-to-wear luxury. New Look revolution." inventor="Christian Dior" />
                <TechnologyCard title="Saint Laurent" year="1961" description="High fashion, tuxedo dress for women pioneer." inventor="Yves Saint Laurent" />
                <TechnologyCard title="Hermès" year="1837" description="Ultra-luxury. Birkin bags, silk scarves." inventor="Thierry Hermès" />
                <TechnologyCard title="Lacoste" year="1933" description="Sportswear, polo shirts, the crocodile logo." inventor="René Lacoste" />

                {/* 🇯🇵 Japanese Brands */}
                <TechnologyCard title="Uniqlo" year="1984" description="Global apparel giant. $20B+ revenue. Affordable basics." inventor="Tadashi Yanai" />
                <TechnologyCard title="Comme des Garçons" year="1969" description="Avant-garde fashion, deconstructed designs." inventor="Rei Kawakubo" />
                <TechnologyCard title="A Bathing Ape (BAPE)" year="1993" description="Streetwear icon. Camo patterns, sneaker culture." inventor="Nigo" />
                <TechnologyCard title="Issey Miyake" year="1970" description="Innovative textiles, pleated designs, fragrance." inventor="Issey Miyake" />
                <TechnologyCard title="Yohji Yamamoto" year="1972" description="Avant-garde, anti-fashion aesthetic." inventor="Yohji Yamamoto" />

                {/* 🇩🇪 German Brands */}
                <TechnologyCard title="Adidas" year="1949" description="World's second-largest sportswear. Three stripes icon." inventor="Adolf Dassler" />
                <TechnologyCard title="Puma" year="1948" description="Global sportswear. Founded by Adidas founder's brother." inventor="Rudolf Dassler" />
                <TechnologyCard title="Hugo Boss" year="1924" description="Luxury and business fashion. Global suits brand." inventor="Hugo Boss" />
                <TechnologyCard title="Jack Wolfskin" year="1981" description="Outdoor clothing and equipment." inventor="Ulrich Dausien" />
                <TechnologyCard title="Escada" year="1978" description="Luxury women's fashion house." inventor="Margaretha Ley" />

                {/* 👟 Footwear Pioneers */}
                <TechnologyCard title="Clarks" year="1825" description="British shoemaker. Early mass-production. Desert Boot icon." inventor="Cyrus & James Clark" />
                <TechnologyCard title="Bata" year="1894" description="Czech shoemaker. One of the first truly global shoe brands." inventor="Tomáš Baťa" />
                <TechnologyCard title="Converse" year="1908" description="American rubber shoe company. Chuck Taylor All-Star icon." inventor="Marquis Mills Converse" />
                <TechnologyCard title="Geox" year="1995" description="Italian brand known for breathable, waterproof fabrics." inventor="Mario Moretti Polegato" />
                <TechnologyCard title="Dr. Martens" year="1947" description=" iconic British footwear brand, famous for its air-cushioned soles." inventor="Klaus Märtens" />

                {/* 🌍 Modern Footwear Giants */}
                <TechnologyCard title="Nike Inc." year="1964" description="#1 Global footwear. Air Jordan, Air Max, Converse owner." inventor="Phil Knight" />
                <TechnologyCard title="Skechers" year="1992" description="American lifestyle and performance footwear giant." inventor="Robert Greenberg" />
                <TechnologyCard title="Crocs" year="2002" description="Foam clog phenomenon. Comfortable, casual lifestyle shoes." inventor="Lyndon Hanson" />
                <TechnologyCard title="Vans" year="1966" description="Skateboarding shoe icon. Waffle sole, checkerboard slip-on." inventor="Paul Van Doren" />
                <TechnologyCard title="Timberland" year="1973" description="Outdoor lifestyle footwear. Famous yellow waterproof boot." inventor="Nathan Swartz" />
                <TechnologyCard title="New Balance" year="1906" description="American sports footwear. Arch support specialist." inventor="William J. Riley" />
                <TechnologyCard title="Reebok" year="1958" description="British-American fitness brand. Crossfit and classics." inventor="Foster Brothers" />
                <TechnologyCard title="ASICS" year="1949" description="Japanese performance running shoes. Anima Sana In Corpore Sano." inventor="Kihachiro Onitsuka" />
            </Grid>

            <YouTubeEmbed videoId="Lm8gLQ1e6no" title="The History of Fashion" />
            <Timeline events={timelineEvents} title="Clothing & Fashion History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Clothing & Fashion" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Clothing & Fashion" images={carouselImages} />
        </PageContainer>
    );
};

export default Clothing;
