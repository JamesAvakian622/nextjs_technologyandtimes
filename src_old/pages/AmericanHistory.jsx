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

const AmericanHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=800', title: 'Independence Hall', description: 'Where independence was declared' },
        { url: 'https://images.unsplash.com/photo-1518176258769-f227c798150e?w=800', title: 'Civil War', description: 'Nation divided and reunited' },
        { url: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=800', title: 'Industrial Era', description: 'America transforms' },
        { url: 'https://images.unsplash.com/photo-1541872703-74c14141511e?w=800', title: 'Civil Rights', description: 'Marching for equality' },
        { url: 'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=800', title: 'Space Race', description: 'Landing on the moon' },
        { url: 'https://images.unsplash.com/photo-1513279922550-d53f79223cde?w=800', title: 'Modern America', description: '21st century USA' },
        { url: 'https://images.unsplash.com/photo-1585581375656-c5e6b82cc3b9?w=800', title: 'White House', description: 'Seat of power' },
        { url: 'https://images.unsplash.com/photo-1582727657635-c771002bdada?w=800', title: 'Constitution', description: 'Founding document' },
        { url: 'https://images.unsplash.com/photo-1574282893982-ff1675ba4900?w=800', title: 'Statue of Liberty', description: 'Symbol of freedom' },
        { url: 'https://images.unsplash.com/photo-1508693926297-1d61ee3df82a?w=800', title: 'Wall Street', description: 'Financial capital' },
        { url: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=800', title: 'New York City', description: 'City that never sleeps' },
        { url: 'https://images.unsplash.com/photo-1575555120949-0976fd4f9f0d?w=800', title: 'Golden Gate', description: 'Engineering marvel' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200', title: 'Declaration of Independence', description: '1776 - Birth of a nation' },
        { url: 'https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?w=1200', title: 'Constitutional Convention', description: '1787 - Creating the framework' },
        { url: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=1200', title: 'Civil War', description: '1861-65 - 620,000 dead' },
        { url: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=1200', title: 'Industrial Revolution', description: 'Transformation to powerhouse' },
        { url: 'https://images.unsplash.com/photo-1551731409-43eb3e517a1a?w=1200', title: 'World War II', description: 'America becomes superpower' },
        { url: 'https://images.unsplash.com/photo-1589578378109-af110b08f9fb?w=1200', title: 'Civil Rights Movement', description: '1960s - Fight for equality' },
        { url: 'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=1200', title: 'Moon Landing', description: '1969 - Giant leap for mankind' },
        { url: 'https://images.unsplash.com/photo-1503149779833-1de50ebe5f8a?w=1200', title: 'Digital Age', description: 'Silicon Valley transforms world' }
    ];

    const timelineEvents = [
        { year: '1492', title: 'Columbus Arrives', description: 'Christopher Columbus reaches Americas, beginning European colonization and catastrophic impact on indigenous peoples.' },
        { year: '1607', title: 'Jamestown Founded', description: 'First permanent English settlement in North America. Beginning of colonial era and tobacco economy built on slavery.' },
        { year: '1776', title: 'Independence Declared', description: 'July 4: Declaration of Independence adopted. Revolutionary War defeats British Empire. New nation founded on Enlightenment ideals.' },
        { year: '1787', title: 'Constitution Ratified', description: 'Framework for federal government created. Bill of Rights added 1791. Slavery compromise embedded in founding document.' },
        { year: '1861-1865', title: 'Civil War', description: '620,000 dead in war over slavery and states\' rights. Union victory preserves nation, ends slavery with 13th Amendment.' },
        { year: '1898', title: 'Spanish-American War', description: 'US defeats Spain, acquires Puerto Rico, Philippines, Guam. Emerges as imperial power and Pacific presence.' },
        { year: '1917-1918', title: 'World War I', description: 'US enters European war. 116,000 American deaths. Treaty of Versailles. League of Nations created without US participation.' },
        { year: '1929', title: 'Great Depression', description: 'Stock market crash leads to economic catastrophe. 25% unemployment. New Deal programs transform government role.' },
        { year: '1941-1945', title: 'World War II', description: 'Pearl Harbor attack brings US into global war. 405,000 American deaths. Atomic bombs end Pacific war. US becomes superpower.' },
        { year: '1954-1968', title: 'Civil Rights Era', description: 'Brown v. Board, Montgomery Bus Boycott, March on Washington, Civil Rights Act, Voting Rights Act. MLK assassinated 1968.' },
        { year: '1969', title: 'Moon Landing', description: 'Apollo 11: Neil Armstrong and Buzz Aldrin walk on moon. Culmination of space race. "One giant leap for mankind."' },
        { year: '2001', title: '9/11 Attacks', description: 'Terror attacks kill 3,000. Afghanistan and Iraq wars follow. TSA created. Surveillance expanded. Forever changed security landscape.' },
        { year: '2008', title: 'Financial Crisis', description: 'Housing bubble collapse, bank failures, Great Recession. Government bailouts. Historic Obama election as first Black president.' },
        { year: 'Present', title: 'Modern Challenges', description: 'Political polarization, technological transformation, climate change, social movements. Democracy tested, diversity expanding.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="American History"
                description="Explore the comprehensive history of the United States from colonial times to the present day"
                keywords="American history, US history, civil war, independence, civil rights, world wars"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>American History</Title>
                <Subtitle>From colonial settlements to global superpower—the complex, contradictory story of the United States.</Subtitle>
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
                    title="Revolutionary War Era"
                    year="1775-1783"
                    description="13 colonies rebel against British Empire. George Washington leads Continental Army. France provides crucial support. Treaty of Paris 1783 grants independence. New republic experiment begins."
                    inventor="Founding Fathers"
                />
                <TechnologyCard
                    title="Westward Expansion"
                    year="1803-1890"
                    description="Louisiana Purchase doubles nation size. Manifest Destiny ideology. Oregon Trail, California Gold Rush. Displacement and genocide of Native Americans. Frontier officially closed 1890."
                    inventor="Pioneers & Settlers"
                />
                <TechnologyCard
                    title="Industrial Revolution"
                    year="1870-1920"
                    description="Railroads, steel, oil transform economy. Rockefeller, Carnegie, JP Morgan create massive fortunes. Labor movements, unions fight for workers. Immigration wave from Europe."
                    inventor="Industrialists"
                />
                <TechnologyCard
                    title="The New Deal"
                    year="1933-1939"
                    description="FDR's response to Great Depression. Social Security, WPA jobs, banking reforms, labor protections. Expanded federal government role. Legacy programs still exist today."
                    inventor="FDR Administration"
                />
                <TechnologyCard
                    title="Cold War Superpower"
                    year="1947-1991"
                    description="Nuclear arms race with Soviet Union. NATO alliance. Korean War, Vietnam War, Cuban Missile Crisis. Space race to moon. Berlin Wall falls 1989, USSR dissolves 1991."
                    inventor="US Leadership"
                />
            </Grid>

            <YouTubeEmbed
                videoId="hxdSr03ULdM"
                title="American History"
            />

            <Timeline events={timelineEvents} title="American History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="American History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="American History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default AmericanHistory;
