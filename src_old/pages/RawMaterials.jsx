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

const RawMaterials = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Raw Materials: Building Blocks of Industry',
        description: 'Explore the essential raw materials that power modern industry and manufacturing',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Iron Ore' },
            { '@type': 'Thing', name: 'Petroleum' },
            { '@type': 'Thing', name: 'Copper' },
            { '@type': 'Thing', name: 'Aluminum' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800', title: 'Iron Ore Mining', description: 'Open-pit iron ore extraction' },
        { url: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800', title: 'Steel Production', description: 'Molten steel in foundry' },
        { url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800', title: 'Copper Wire', description: 'Electrical copper wiring and cables' },
        { url: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800', title: 'Aluminum Production', description: 'Industrial aluminum smelting facility' },
        { url: 'https://images.unsplash.com/photo-1594137501196-04a5b655db6f?w=800', title: 'Oil Refinery', description: 'Petroleum refining and processing' },
        { url: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800', title: 'Natural Gas', description: 'Natural gas pipeline infrastructure' },
        { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800', title: 'Timber Logging', description: 'Sustainable forestry' },
        { url: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=800', title: 'Construction Sand', description: 'Building materials' },
        { url: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=800', title: 'Limestone Quarry', description: 'Cement production' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Rare Earth Elements', description: 'High-tech minerals and electronics' },
        { url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800', title: 'Rubber Plantation', description: 'Natural rubber trees' },
        { url: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800', title: 'Clay Mining', description: 'Ceramic raw materials' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1200', title: 'Iron Ore & Steel Making', description: 'The primary ingredient used to make steel' },
        { url: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200', title: 'Limestone', description: 'Used in steelmaking and cement production' },
        { url: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1200', title: 'Copper', description: 'Essential for electrical wiring and electronics' },
        { url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200', title: 'Aluminum', description: 'Lightweight metal for transportation and packaging' },
        { url: 'https://images.unsplash.com/photo-1594137501196-04a5b655db6f?w=1200', title: 'Petroleum', description: 'Feedstock for plastics, fuels, and chemicals' },
        { url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1200', title: 'Natural Gas', description: 'Energy source and chemical feedstock' },
        { url: 'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=1200', title: 'Timber', description: 'Construction, paper, and packaging' },
        { url: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=1200', title: 'Sand & Gravel', description: 'Concrete, glass, and construction' },
        { url: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200', title: 'Clay', description: 'Ceramics, bricks, and cement' },
        { url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200', title: 'Rare Earth Elements', description: 'Magnets, electronics, and batteries' },
        { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200', title: 'Rubber', description: 'Tires and industrial components' }
    ];

    const timelineEvents = [
        { year: '3000 BC', title: 'Bronze Age Begins', description: 'Copper and tin smelting revolutionizes tools and weapons.' },
        { year: '1200 BC', title: 'Iron Age', description: 'Iron ore processing creates stronger materials than bronze.' },
        { year: '1709', title: 'Coke Smelting', description: 'Abraham Darby uses coke for iron smelting, launching Industrial Revolution.' },
        { year: '1825', title: 'Aluminum Discovery', description: 'Hans Christian Ørsted isolates aluminum, later mass-produced.' },
        { year: '1859', title: 'First Oil Well', description: 'Edwin Drake drills first commercial oil well in Pennsylvania.' },
        { year: '1886', title: 'Hall-Héroult Process', description: 'Efficient aluminum production from bauxite ore developed.' },
        { year: '1908', title: 'Haber-Bosch Process', description: 'Synthetic ammonia from natural gas enables fertilizer production.' },
        { year: '1930s', title: 'Plastics Revolution', description: 'Petroleum-based polymers transform manufacturing and packaging.' },
        { year: '1950s', title: 'Rare Earth Mining', description: 'Strategic minerals become critical for electronics and defense.' },
        { year: '1970s', title: 'Oil Crisis', description: 'OPEC embargo highlights petroleum\'s strategic importance.' },
        { year: '2000s', title: 'China Dominance', description: 'China controls 90% of rare earth element production.' },
        { year: '2010s', title: 'Battery Materials Boom', description: 'Lithium, cobalt, nickel demand surges for electric vehicles.' },
        { year: '2020s', title: 'Supply Chain Focus', description: 'Nations prioritize securing critical raw material supplies.' },
        { year: '2024', title: 'Recycling & Sustainability', description: 'Circular economy and urban mining gain importance.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Raw Materials: Building Blocks of Industry"
                description="Explore the essential raw materials that power modern industry - from iron ore and petroleum to rare earth elements and timber"
                keywords="raw materials, iron ore, petroleum, copper, aluminum, natural gas, timber, rare earth elements, industrial materials, mining"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Raw Materials: Building Blocks of Industry</Title>
                <Subtitle>From ancient metals to modern rare earths — discover the essential materials that power civilization and drive global commerce.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>🏗️ Construction & Building Materials</SectionTitle>
            <Grid>
                <TechnologyCard title="Cement" year="1824" description="Binding agent for concrete. Made from limestone and clay, heated to 1450°C. Global production: 4+ billion tons/year." inventor="Joseph Aspdin" />
                <TechnologyCard title="Concrete" year="Ancient" description="Cement + sand + gravel + water. Most used building material on Earth. Roman concrete still stands today." inventor="Ancient Rome" />
                <TechnologyCard title="Limestone" year="Ancient" description="Used in steelmaking and cement production. Critical for construction industry and chemical manufacturing." inventor="Natural Mineral" />
                <TechnologyCard title="Sand & Gravel" year="Ancient" description="Concrete, glass, construction. Most mined materials on Earth by volume. Global shortage emerging." inventor="Natural Resource" />
                <TechnologyCard title="Clay" year="Ancient" description="Ceramics, bricks, cement. Moldable material essential for pottery and construction." inventor="Natural Mineral" />
                <TechnologyCard title="Gypsum" year="Ancient" description="Drywall, plaster, cement additive. Mined or produced as byproduct of power plants." inventor="Natural Mineral" />
            </Grid>

            <SectionTitle>⚙️ Essential Industrial Metals</SectionTitle>
            <Grid>
                <TechnologyCard title="Iron Ore" year="Ancient" description="The primary ingredient used to make steel. Essential for construction, vehicles, machinery, and infrastructure worldwide." inventor="Prehistoric Discovery" />
                <TechnologyCard title="Aluminum (Bauxite)" year="1886" description="Lightweight metal used in transportation, packaging, and construction. Third most abundant element. Requires massive electricity for smelting." inventor="Hall-Héroult Process" />
                <TechnologyCard title="Copper" year="8000 BC" description="Essential for electrical wiring and electronics. Excellent conductor used in motors, generators, circuits, and plumbing. Critical for EVs." inventor="Early Metallurgy" />
                <TechnologyCard title="Steel" year="1856" description="Iron + carbon alloy. Backbone of modern infrastructure. Bessemer process revolutionized production." inventor="Henry Bessemer" />
                <TechnologyCard title="Zinc" year="1746" description="Galvanizing steel, batteries, alloys. Prevents corrosion on iron and steel structures." inventor="Andreas Marggraf" />
                <TechnologyCard title="Titanium" year="1910" description="Aerospace, medical implants, high-performance applications. Strong, lightweight, corrosion-resistant." inventor="Matthew Hunter" />
            </Grid>

            <SectionTitle>🪟 Glass & Silica Materials</SectionTitle>
            <Grid>
                <TechnologyCard title="Glass (Soda-Lime)" year="3500 BC" description="Windows, bottles, containers. Made from sand (silica), soda ash, and limestone heated to 1500°C." inventor="Ancient Mesopotamia" />
                <TechnologyCard title="Borosilicate Glass" year="1893" description="Heat-resistant glass (Pyrex). Used in lab equipment, cookware, and optics. Low thermal expansion." inventor="Otto Schott" />
                <TechnologyCard title="Fiberglass" year="1938" description="Insulation, composites, boat hulls. Glass fibers embedded in resin for strength and flexibility." inventor="Owens Corning" />
                <TechnologyCard title="Optical Fiber" year="1970" description="High-speed internet and telecommunications. Ultra-pure glass transmits light signals over vast distances." inventor="Corning Inc." />
                <TechnologyCard title="Silica Sand" year="Ancient" description="Glass production, silicon chips, fracking. High-purity quartz essential for semiconductors." inventor="Natural Resource" />
                <TechnologyCard title="Tempered Glass" year="1874" description="Safety glass for vehicles and buildings. 4-5x stronger than regular glass, shatters into small pieces." inventor="François Barthelemy Alfred Royer de la Bastie" />
            </Grid>

            <SectionTitle>🧪 Chemicals & Synthetic Materials</SectionTitle>
            <Grid>
                <TechnologyCard title="Ammonia (NH₃)" year="1909" description="Fertilizer production, cleaning products, explosives. Haber-Bosch process feeds 50% of world population." inventor="Fritz Haber & Carl Bosch" />
                <TechnologyCard title="Plastics (Polymers)" year="1907" description="Petroleum-based materials: polyethylene, PVC, polypropylene. Revolutionized packaging, construction, and manufacturing." inventor="Leo Baekeland (Bakelite)" />
                <TechnologyCard title="Fertilizers (NPK)" year="1842" description="Nitrogen, phosphorus, potassium. Essential for modern agriculture. Enables high crop yields to feed billions." inventor="John Bennet Lawes" />
                <TechnologyCard title="Sulfuric Acid" year="Ancient" description="Most produced chemical globally. Used in fertilizers, petroleum refining, metal processing, batteries." inventor="Industrial Chemistry" />
                <TechnologyCard title="Synthetic Rubber" year="1909" description="Petroleum-based alternative to natural rubber. Used in tires, seals, hoses, and industrial applications." inventor="Fritz Hofmann" />
                <TechnologyCard title="Polyethylene (PE)" year="1933" description="Most common plastic. Used in bags, bottles, pipes, packaging. Low-cost, versatile, recyclable." inventor="Eric Fawcett & Reginald Gibson" />
            </Grid>

            <SectionTitle>⛏️ Strategic & Specialty Materials</SectionTitle>
            <Grid>
                <TechnologyCard title="Rare Earth Elements" year="1950s" description="Magnets, electronics, batteries. Critical for smartphones, EVs, wind turbines, and defense systems. China controls 90%." inventor="Modern Mining" />
                <TechnologyCard title="Lithium" year="2000s" description="Rechargeable batteries for EVs and electronics. Essential for energy transition. Mined from brine and hard rock." inventor="Battery Revolution" />
                <TechnologyCard title="Cobalt" year="1735" description="Battery cathodes and superalloys. Critical for electric vehicle batteries. 70% from Congo." inventor="Georg Brandt" />
                <TechnologyCard title="Nickel" year="1751" description="Stainless steel and battery production. Corrosion-resistant alloy component. EV battery demand surging." inventor="Axel Cronstedt" />
                <TechnologyCard title="Silicon" year="1824" description="Semiconductors, solar panels, glass. Foundation of modern electronics. Second most abundant element." inventor="Jöns Jacob Berzelius" />
                <TechnologyCard title="Graphite" year="Ancient" description="Batteries, lubricants, pencils. Critical for lithium-ion battery anodes. China dominates production." inventor="Natural Mineral" />
            </Grid>

            <SectionTitle>🛢️ Energy & Chemical Feedstocks</SectionTitle>
            <Grid>
                <TechnologyCard title="Petroleum / Crude Oil" year="1859" description="Feedstock for plastics, fuels, chemicals, and synthetic materials. Powers transportation and petrochemical industry." inventor="Edwin Drake" />
                <TechnologyCard title="Natural Gas" year="1821" description="Energy source and chemical feedstock (e.g., fertilizers). Cleaner-burning fossil fuel for power generation." inventor="William Hart" />
                <TechnologyCard title="Coal" year="Ancient" description="Historically vital for steel production and power generation. Still used in developing nations." inventor="Natural Resource" />
            </Grid>

            <SectionTitle>🌲 Trees & Lumber</SectionTitle>
            <Grid>
                <TechnologyCard title="Softwood Lumber" year="Ancient" description="Pine, spruce, fir, cedar. Used in framing, construction, furniture. Fast-growing, renewable resource." inventor="Forestry Industry" />
                <TechnologyCard title="Hardwood Lumber" year="Ancient" description="Oak, maple, walnut, mahogany. Flooring, furniture, cabinetry. Denser, more durable than softwood." inventor="Forestry Industry" />
                <TechnologyCard title="Plywood" year="1905" description="Layered wood sheets glued together. Strong, versatile building material. Invented in Portland, Oregon." inventor="Portland Manufacturing Company" />
                <TechnologyCard title="Oriented Strand Board (OSB)" year="1963" description="Engineered wood made from compressed wood strands. Cheaper alternative to plywood for sheathing." inventor="Armin Elmendorf" />
                <TechnologyCard title="Medium-Density Fiberboard (MDF)" year="1966" description="Engineered wood from wood fibers and resin. Smooth surface for furniture, cabinets, molding." inventor="William H. Mason" />
                <TechnologyCard title="Laminated Veneer Lumber (LVL)" year="1970s" description="Engineered wood for beams and headers. Stronger than solid lumber, used in construction." inventor="Structural Engineering" />
                <TechnologyCard title="Cross-Laminated Timber (CLT)" year="1990s" description="Massive wood panels for tall buildings. Sustainable alternative to concrete and steel." inventor="European Innovation" />
                <TechnologyCard title="Treated Lumber" year="1930s" description="Pressure-treated wood resistant to rot, insects, decay. Used for decks, fences, outdoor structures." inventor="Chemical Treatment" />
                <TechnologyCard title="Bamboo Lumber" year="2000s" description="Rapidly renewable alternative to traditional wood. Harder than oak, sustainable building material." inventor="Asian Forestry" />
                <TechnologyCard title="Reclaimed Wood" year="Modern" description="Salvaged lumber from old buildings, barns. Eco-friendly, unique character for furniture and flooring." inventor="Sustainable Practice" />
            </Grid>

            <SectionTitle>🌲 Renewable & Organic Materials</SectionTitle>
            <Grid>
                <TechnologyCard title="Timber / Wood" year="Ancient" description="Construction, paper, packaging. Renewable resource when sustainably managed." inventor="Forestry" />
                <TechnologyCard title="Rubber (Natural)" year="1600s" description="Tires, industrial components. Harvested from rubber trees in tropical regions." inventor="Indigenous Americas" />
                <TechnologyCard title="Rubber (Synthetic)" year="1909" description="Petroleum-based alternative to natural rubber. Used in tires and industrial applications." inventor="Fritz Hofmann" />
                <TechnologyCard title="Cotton" year="5000 BC" description="Textile fiber for clothing and fabrics. Natural, breathable material." inventor="Ancient Cultivation" />
                <TechnologyCard title="Hemp" year="8000 BC" description="Fiber for textiles, rope, paper, construction. Fast-growing, sustainable crop." inventor="Ancient Cultivation" />
                <TechnologyCard title="Cork" year="Ancient" description="Bark from cork oak trees. Wine stoppers, flooring, insulation. Renewable, harvested without killing tree." inventor="Mediterranean Region" />
            </Grid>

            <YouTubeEmbed videoId="tQk_WQD-5TQ" title="Raw Materials and Natural Resources" />
            <Timeline events={timelineEvents} title="Raw Materials Through History" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Raw Materials Gallery" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Essential Raw Materials" images={carouselImages} />
        </PageContainer>
    );
};

export default RawMaterials;
