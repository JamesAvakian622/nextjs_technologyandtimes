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

const Immigration = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800', title: 'Statue of Liberty', description: 'Symbol of freedom and hope for millions of immigrants' },
        { url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800', title: 'Ellis Island', description: 'Gateway for 12 million immigrants (1892-1954)' },
        { url: 'https://images.unsplash.com/photo-1569982175971-d92b01cf8694?w=800', title: 'American Flag', description: 'The promise of America draws immigrants worldwide' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800', title: 'Naturalization Ceremony', description: 'Becoming American citizens' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800', title: 'Diverse America', description: 'A nation built by immigrants from every corner of the world' },
        { url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800', title: 'Family Reunion', description: 'Families reunited in America' },
        { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800', title: 'Education', description: 'Immigrant families pursuing the American Dream' },
        { url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800', title: 'Immigration Office', description: 'USCIS processing center' },
        { url: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800', title: 'Cross-Country Journey', description: 'Immigrants traveling to new homes across America' },
        { url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800', title: 'Entrepreneurs', description: 'Immigrants founding businesses and creating jobs' },
        { url: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800', title: 'Working Together', description: 'Diverse workforce building America' },
        { url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800', title: 'Cultural Heritage', description: 'Preserving traditions while becoming American' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=1200', title: 'Colonial Era', description: '1600s-1700s - English, Dutch, German, and African arrivals shape early America' },
        { url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200', title: 'Ellis Island Opens', description: '1892 - The great gateway processes 12 million immigrants over 62 years' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200', title: 'Great Wave', description: '1880-1920 - 23 million immigrants arrive, mostly from Southern and Eastern Europe' },
        { url: 'https://images.unsplash.com/photo-1569982175971-d92b01cf8694?w=1200', title: 'Restriction Era', description: '1924-1965 - Quota system limits immigration by national origin' },
        { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200', title: 'Hart-Celler Act', description: '1965 - Immigration reform opens doors to Asia, Africa, and Latin America' },
        { url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200', title: 'Modern Immigration', description: 'Present - Over 1 million legal immigrants annually from around the world' }
    ];

    const timelineEvents = [
        {
            year: '1607',
            title: 'Jamestown Founded',
            description: 'First permanent English settlement in America. Colonists arrive seeking opportunity. By 1700, colonial population reaches 250,000.'
        },
        {
            year: '1619',
            title: 'First Africans Arrive',
            description: 'Enslaved Africans brought to Virginia. Forced migration continues for 200+ years. By 1860, 4 million African Americans in U.S.'
        },
        {
            year: '1790',
            title: 'First Naturalization Act',
            description: 'U.S. creates first citizenship law. Limited to "free white persons" of "good character." First federal immigration policy.'
        },
        {
            year: '1845-1855',
            title: 'Irish Potato Famine',
            description: 'Great Famine drives 1.5 million Irish to America. Largest single migration wave until then. Irish become major urban workforce.'
        },
        {
            year: '1849-1882',
            title: 'Chinese Immigration',
            description: 'Gold Rush and railroad construction bring Chinese workers. Angel Island becomes West Coast gateway. Chinese Exclusion Act (1882) halts immigration.'
        },
        {
            year: '1880-1920',
            title: 'The Great Wave',
            description: '23 million immigrants arrive—Italians, Jews, Poles, Greeks, and more. Ellis Island processes 12 million. Immigrants build American industry.'
        },
        {
            year: '1892',
            title: 'Ellis Island Opens',
            description: 'Federal immigration station opens in New York Harbor. Processes 5,000+ daily at peak. 40% of Americans trace ancestry through Ellis Island.'
        },
        {
            year: '1924',
            title: 'National Origins Act',
            description: 'Quota system limits immigration by country. Favors Northern Europeans. Effectively ends Southern/Eastern European and Asian immigration.'
        },
        {
            year: '1942-1964',
            title: 'Bracero Program',
            description: 'U.S.-Mexico agreement brings 4.6 million Mexican farmworkers. Fills agricultural labor shortage during WWII and beyond.'
        },
        {
            year: '1965',
            title: 'Hart-Celler Act',
            description: 'Immigration and Nationality Act abolishes national origins quotas. Opens doors to Asia, Africa, Latin America. Transforms American demographics.'
        },
        {
            year: '1986',
            title: 'IRCA Amnesty',
            description: 'Immigration Reform and Control Act grants amnesty to 3 million undocumented immigrants. Creates employer verification requirements.'
        },
        {
            year: '1990-Present',
            title: 'Modern Immigration',
            description: 'Over 1 million legal immigrants annually. Top sources: Mexico, India, China, Philippines. 45 million foreign-born residents (14% of population).'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Immigration to America"
                description="Explore the history of immigration to the United States, from colonial times to the present day"
                keywords="immigration, Ellis Island, American Dream, naturalization, immigrants, citizenship, diversity"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>🗽 Immigration to America</Title>
                <Subtitle>
                    "Give me your tired, your poor, your huddled masses yearning to breathe free."
                    America is a nation built by immigrants from every corner of the world, seeking freedom and opportunity.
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
                    title="🏴󠁧󠁢󠁥󠁮󠁧󠁿 Colonial Era"
                    year="1607-1776"
                    description="English, Dutch, German, Scots-Irish, and African arrivals. Religious refugees: Pilgrims, Puritans, Quakers, Huguenots. By 1776, 2.5 million colonists."
                    inventor="European Settlers"
                />

                <TechnologyCard
                    title="☘️ Irish Immigration"
                    year="1820-1860"
                    description="Potato Famine (1845-1855) drives 1.5 million Irish to America. Faced discrimination ('No Irish Need Apply'). Built canals, railroads, cities."
                    inventor="Irish Immigrants"
                />

                <TechnologyCard
                    title="🇩🇪 German Immigration"
                    year="1840-1900"
                    description="5 million Germans arrive, fleeing revolutions and seeking farmland. Settle in Midwest: Wisconsin, Minnesota, Ohio. Bring beer, Christmas trees, kindergarten."
                    inventor="German Immigrants"
                />

                <TechnologyCard
                    title="🇨🇳 Chinese Immigration"
                    year="1849-1882"
                    description="Gold Rush and railroad construction. Built Transcontinental Railroad. Chinese Exclusion Act (1882) was first law barring a nationality."
                    inventor="Chinese Immigrants"
                />

                <TechnologyCard
                    title="🇮🇹 Italian Immigration"
                    year="1880-1920"
                    description="4 million Italians arrive during Great Wave. Settled in East Coast cities. Built construction, sanitation, food industries. Little Italy neighborhoods."
                    inventor="Italian Immigrants"
                />

                <TechnologyCard
                    title="✡️ Jewish Immigration"
                    year="1880-1924"
                    description="2 million Jews flee pogroms in Russia and Eastern Europe. Settle in New York Lower East Side. Dominate garment industry, entertainment, academia."
                    inventor="Jewish Immigrants"
                />

                <TechnologyCard
                    title="🇵🇱 Polish Immigration"
                    year="1880-1920"
                    description="2 million Poles arrive seeking opportunity. Settle in Chicago, Detroit, Pittsburgh. Work in steel mills, meatpacking, auto industry."
                    inventor="Polish Immigrants"
                />

                <TechnologyCard
                    title="🇲🇽 Mexican Immigration"
                    year="1910-Present"
                    description="Mexican Revolution and Bracero Program drive migration. Largest immigrant group today. 11 million Mexican-born residents. Agricultural and service industries."
                    inventor="Mexican Immigrants"
                />

                <TechnologyCard
                    title="🇵🇭 Filipino Immigration"
                    year="1906-Present"
                    description="U.S. territory status enables migration. 4 million Filipino Americans today. Healthcare workers, military service, agriculture in Hawaii and California."
                    inventor="Filipino Immigrants"
                />

                <TechnologyCard
                    title="🇮🇳 Indian Immigration"
                    year="1965-Present"
                    description="Hart-Celler Act opens doors. 4.5 million Indian Americans today. Tech industry leaders, doctors, engineers. Highest-income immigrant group."
                    inventor="Indian Immigrants"
                />

                <TechnologyCard
                    title="🇻🇳 Vietnamese Refugees"
                    year="1975-Present"
                    description="Fall of Saigon brings 130,000 refugees. More arrive as 'boat people.' 2 million Vietnamese Americans today. Concentrated in California, Texas."
                    inventor="Vietnamese Refugees"
                />

                <TechnologyCard
                    title="📊 Immigration Today"
                    year="2024"
                    description="45 million foreign-born residents (14% of population). 1+ million legal immigrants annually. Top sources: Mexico, India, China, Philippines, Dom. Republic."
                    inventor="Modern America"
                />
            </Grid>

            <YouTubeEmbed
                videoId="0ftferPxUS0"
                title="Immigration to America"
            />

            <Timeline events={timelineEvents} title="American Immigration Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Immigration to America"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Immigration to America"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Immigration;
