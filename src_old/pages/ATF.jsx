import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`
  max-width: 1800px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s;
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const ATF = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1584281722666-26c0c46fa1d4?w=800', title: 'Firearms', description: 'ATF regulates firearms and explosives' },
        { url: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800', title: 'ATF Badge', description: 'Bureau of Alcohol, Tobacco, Firearms and Explosives' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Federal Agents', description: 'ATF Special Agents in the field' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800', title: 'Forensic Lab', description: 'ATF National Laboratory Center' },
        { url: 'https://images.unsplash.com/photo-1587825140708-a11fa2c1e60c?w=800', title: 'Arson Investigation', description: 'Fire and arson investigation unit' },
        { url: 'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=800', title: 'Explosives', description: 'Bomb technicians and explosives experts' },
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800', title: 'Alcohol Regulation', description: 'Tax and trade enforcement' },
        { url: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800', title: 'Tobacco Products', description: 'Tobacco tax enforcement' },
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800', title: 'Law Enforcement', description: 'ATF working with local agencies' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Licensing', description: 'Federal Firearms License processing' },
        { url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800', title: 'Task Force', description: 'Joint operations with other agencies' },
        { url: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=800', title: 'Evidence', description: 'Crime scene evidence collection' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200', title: 'Prohibition Era', description: '1920-1933 - ATF roots trace back to enforcing the 18th Amendment (Prohibition)' },
        { url: 'https://images.unsplash.com/photo-1584281722666-26c0c46fa1d4?w=1200', title: 'Firearms Regulation', description: '1934 - National Firearms Act regulates machine guns, silencers, short-barreled weapons' },
        { url: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=1200', title: 'Tax Enforcement', description: '1952 - ATF formed as part of IRS to enforce alcohol and tobacco taxes' },
        { url: 'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=1200', title: 'Explosives Added', description: '1970 - Explosives regulation added to ATF jurisdiction' },
        { url: 'https://images.unsplash.com/photo-1587825140708-a11fa2c1e60c?w=1200', title: 'Treasury to Justice', description: '2003 - ATF moves from Treasury to Justice Department after 9/11' },
        { url: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=1200', title: 'Modern ATF', description: 'Present - Focus on violent crime, trafficking, and terrorism prevention' }
    ];

    const timelineEvents = [
        {
            year: '1791',
            title: 'Whiskey Tax & Rebellion',
            description: 'Treasury Department begins collecting excise taxes on distilled spirits. Whiskey Rebellion (1794) is first test of federal tax enforcement.'
        },
        {
            year: '1862',
            title: 'Office of Internal Revenue Created',
            description: 'During Civil War, Congress creates Office of Internal Revenue to collect taxes on alcohol and tobacco to fund the war.'
        },
        {
            year: '1919-1933',
            title: 'Prohibition Era',
            description: '18th Amendment bans alcohol. ATF predecessors enforce Prohibition. Famous agents like Eliot Ness battle bootleggers and organized crime.'
        },
        {
            year: '1934',
            title: 'National Firearms Act',
            description: 'NFA enacted in response to gangster violence. Regulates machine guns, silencers, short-barreled rifles/shotguns. First major federal gun law.'
        },
        {
            year: '1942',
            title: 'Alcohol Tax Unit',
            description: 'Alcohol Tax Unit (ATU) established within IRS Bureau of Internal Revenue. Enforces federal alcohol tax laws.'
        },
        {
            year: '1952',
            title: 'ATF Officially Formed',
            description: 'Bureau of Alcohol, Tobacco and Firearms established as division of IRS. Consolidates alcohol, tobacco, and firearms enforcement.'
        },
        {
            year: '1968',
            title: 'Gun Control Act',
            description: 'GCA enacted after assassinations of JFK, RFK, and MLK. Creates Federal Firearms License (FFL) system. Regulates interstate gun commerce.'
        },
        {
            year: '1970',
            title: 'Explosives Added',
            description: 'Title XI of Organized Crime Control Act adds explosives to ATF jurisdiction. Creates federal licensing for explosives dealers.'
        },
        {
            year: '1972',
            title: 'Independent Bureau',
            description: 'ATF becomes independent bureau within Treasury Department, separate from IRS. Gains full law enforcement status.'
        },
        {
            year: '1993',
            title: 'Waco Siege',
            description: 'ATF raid on Branch Davidian compound leads to 51-day standoff. Four ATF agents killed. Major turning point for the agency.'
        },
        {
            year: '2003',
            title: 'Transfer to DOJ',
            description: 'Homeland Security Act moves ATF from Treasury to Justice Department. Renamed Bureau of Alcohol, Tobacco, Firearms and Explosives.'
        },
        {
            year: '2010s-Present',
            title: 'Modern Enforcement',
            description: 'Focus on violent crime reduction, illegal trafficking, arson investigation, and explosives terrorism prevention. eTrace gun tracing system deployed.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="ATF - Bureau of Alcohol, Tobacco, Firearms and Explosives"
                description="Explore the history and mission of ATF, the federal agency regulating firearms, explosives, alcohol, and tobacco"
                keywords="ATF, alcohol tobacco firearms, federal law enforcement, gun control, explosives, arson investigation"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🔫 ATF - Bureau of Alcohol, Tobacco, Firearms and Explosives</Title>
                <Subtitle>
                    A federal law enforcement agency within the U.S. Department of Justice that protects communities
                    from violent criminals, criminal organizations, illegal firearms and explosives, and fires.
                </Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>
                    📸 View Photo Album
                </ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>
                    🎬 View Image Carousel
                </ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard
                    title="🍺 Prohibition Origins"
                    year="1920-1933"
                    description="ATF roots trace to Prohibition enforcement. Agents like Eliot Ness famously battled bootleggers, Al Capone, and organized crime during the 18th Amendment era."
                    inventor="Treasury Department"
                />

                <TechnologyCard
                    title="🔫 Firearms Regulation"
                    year="1934"
                    description="National Firearms Act established federal firearms regulation after gangster era violence. Regulates machine guns, silencers, short-barreled weapons, and destructive devices."
                    inventor="Congress"
                />

                <TechnologyCard
                    title="📋 Federal Firearms License"
                    year="1968"
                    description="Gun Control Act creates FFL system. All gun dealers must be licensed. ATF processes ~130,000 active FFLs including manufacturers, importers, dealers, and collectors."
                    inventor="Gun Control Act"
                />

                <TechnologyCard
                    title="💣 Explosives Regulation"
                    year="1970"
                    description="Organized Crime Control Act adds explosives jurisdiction. ATF licenses explosives manufacturers, dealers, and users. Investigates bombings and arsons."
                    inventor="Congress"
                />

                <TechnologyCard
                    title="🔬 National Laboratory Center"
                    year="1886"
                    description="ATF labs analyze firearms, explosives, fire debris, and alcohol/tobacco products. Located in Beltsville, MD. One of the most sophisticated crime labs in the world."
                    inventor="ATF Science Division"
                />

                <TechnologyCard
                    title="🔥 Arson & Explosives"
                    year="1978"
                    description="National Center for Explosives Training and Research (NCETR). Certified Fire Investigators. International Response Teams deploy worldwide for major incidents."
                    inventor="ATF Fire Investigation"
                />

                <TechnologyCard
                    title="🚔 Violent Crime"
                    year="1990s-Present"
                    description="Project Safe Neighborhoods, NIBIN ballistics network, eTrace gun tracing. Partners with state/local police on violent crime task forces across America."
                    inventor="ATF Enforcement"
                />

                <TechnologyCard
                    title="🏛️ Treasury to Justice"
                    year="2003"
                    description="Homeland Security Act transferred ATF from Treasury to Justice Department. Tax and trade functions stayed at Treasury as TTB (Alcohol and Tobacco Tax and Trade Bureau)."
                    inventor="Homeland Security Act"
                />

                <TechnologyCard
                    title="📊 eTrace System"
                    year="2004"
                    description="Internet-based firearms tracing system used by law enforcement worldwide. Traces crime guns from manufacturer to first retail sale. Identifies trafficking patterns."
                    inventor="ATF Technology"
                />

                <TechnologyCard
                    title="🎯 NIBIN"
                    year="1999"
                    description="National Integrated Ballistic Information Network. Digital imaging of bullets/cartridges from crime scenes. Links shootings across jurisdictions."
                    inventor="ATF & FBI Partnership"
                />

                <TechnologyCard
                    title="🍷 Alcohol & Tobacco"
                    year="Present"
                    description="While enforcement moved to DOJ, tax collection stayed at Treasury (TTB). ATF still investigates illegal alcohol/tobacco trafficking and diversion schemes."
                    inventor="Dual Agency System"
                />

                <TechnologyCard
                    title="📈 ATF Today"
                    year="2024"
                    description="~5,000 employees including ~2,600 Special Agents. Budget ~$1.5 billion. 25 Field Divisions. Key focus: reducing violent crime, stopping illegal gun trafficking."
                    inventor="Modern ATF"
                />
            </Grid>

            <YouTubeEmbed
                videoId="Nf25yiheHkQ"
                title="ATF - Bureau of Alcohol, Tobacco, Firearms and Explosives"
            />

            <Timeline events={timelineEvents} title="ATF History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="ATF - Alcohol, Tobacco, Firearms and Explosives"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="ATF - Alcohol, Tobacco, Firearms and Explosives"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default ATF;
