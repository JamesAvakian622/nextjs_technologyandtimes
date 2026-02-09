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

const EuropeanHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800', title: 'Eiffel Tower', description: 'French innovation' },
        { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800', title: 'London', description: 'British Empire' },
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800', title: 'Colosseum', description: 'Roman amphitheater' },
        { url: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800', title: 'German Castle', description: 'Medieval fortress' },
        { url: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800', title: 'Renaissance Art', description: 'Cultural rebirth' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'European Union', description: 'Modern unity' },
        { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', title: 'Tuscany', description: 'Italian beauty' },
        { url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800', title: 'Barcelona', description: 'Spanish culture' },
        { url: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=800', title: 'Swiss Alps', description: 'Mountain beauty' },
        { url: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800', title: 'Amsterdam', description: 'Dutch canals' },
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=800', title: 'Greece', description: 'Ancient roots' },
        { url: 'https://images.unsplash.com/photo-1510761690533-5d5d26396706?w=800', title: 'Prague', description: 'Czech Republic' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=1200', title: 'Roman Empire', description: 'Rome ruled Europe for 500 years' },
        { url: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200', title: 'Medieval Period', description: 'Feudalism and the Church dominate' },
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=1200', title: 'Crusades Era', description: 'Religious wars and trade' },
        { url: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1200', title: 'Renaissance', description: 'Cultural rebirth in Italy' },
        { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200', title: 'British Empire', description: 'Industrial Revolution begins' },
        { url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200', title: 'French Revolution', description: 'Liberty, Equality, Fraternity' },
        { url: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200', title: 'World Wars', description: '20th century devastation' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'European Union', description: 'Peace through integration' }
    ];

    const timelineEvents = [
        { year: '27 BCE', title: 'Roman Empire Begins', description: 'Augustus becomes first Roman Emperor. Pax Romana brings 200 years of peace. Roads, aqueducts, and law unite Europe.' },
        { year: '476 CE', title: 'Fall of Rome', description: 'Western Roman Empire collapses. Barbarian kingdoms emerge. Beginning of Medieval "Dark Ages" in Western Europe.' },
        { year: '800 CE', title: 'Charlemagne Crowned', description: 'Frankish king crowned Holy Roman Emperor. Brief reunification of Western Europe. Carolingian Renaissance of learning.' },
        { year: '1066', title: 'Norman Conquest', description: 'William the Conqueror invades England. Battle of Hastings. French-Norman culture merges with Anglo-Saxon.' },
        { year: '1347-1351', title: 'Black Death', description: 'Plague kills 30-60% of European population. Feudalism weakened. Labor shortages lead to social changes.' },
        { year: '1453', title: 'Fall of Constantinople', description: 'Ottoman Turks conquer Byzantine Empire. Greek scholars flee west. End of Roman continuity.' },
        { year: '1492', title: 'Age of Exploration', description: 'Columbus reaches Americas. European colonization begins. Global trade networks established.' },
        { year: '1517', title: 'Protestant Reformation', description: 'Martin Luther\'s 95 Theses spark religious revolution. Protestant churches split from Rome. Wars of religion follow.' },
        { year: '1789', title: 'French Revolution', description: 'Monarchy overthrown. "Liberty, Equality, Fraternity." Reign of Terror. Napoleon rises. Modern politics born.' },
        { year: '1914-1945', title: 'World Wars', description: 'Two devastating wars kill 80 million Europeans. Empires collapse. Holocaust. Cold War division follows.' },
        { year: '1957', title: 'European Union Founded', description: 'Treaty of Rome creates EEC. Formerly warring nations unite economically. Peace through integration.' },
        { year: '1989', title: 'Fall of Berlin Wall', description: 'Communist regimes collapse. Germany reunifies. Europe whole and free for first time in generations.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="European History"
                description="Explore the history of Europe from the Roman Empire to the European Union"
                keywords="European history, Roman Empire, Renaissance, French Revolution, World Wars, EU"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>European History</Title>
                <Subtitle>From the Roman Empire to the European Union—two millennia of civilization, conflict, and culture.</Subtitle>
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
                    title="Roman Empire"
                    year="27 BCE - 476 CE"
                    description="Greatest empire of antiquity. Roman law, roads, aqueducts, and Latin language united Europe. Christianity became official religion. Legacy shapes Western civilization today."
                    inventor="Roman Emperors"
                />
                <TechnologyCard
                    title="Medieval Christendom"
                    year="500-1500 CE"
                    description="Catholic Church unified Europe spiritually. Feudal system of lords and serfs. Crusades, cathedrals, monasteries, and universities. Knights and chivalry codes."
                    inventor="Medieval Society"
                />
                <TechnologyCard
                    title="Renaissance & Reformation"
                    year="1400-1600"
                    description="Italian Renaissance revives classical learning. Leonardo, Michelangelo, Raphael. Luther splits Christianity. Printing press spreads ideas. Scientific revolution begins."
                    inventor="Renaissance Masters"
                />
                <TechnologyCard
                    title="Age of Empires"
                    year="1500-1900"
                    description="European powers colonize Americas, Africa, Asia. Spain, Portugal, France, Britain, Netherlands compete. Industrial Revolution transforms economy. Global dominance achieved."
                    inventor="European Powers"
                />
                <TechnologyCard
                    title="Modern Europe"
                    year="1945-Present"
                    description="After World War II devastation, Europe rebuilds. NATO and EU provide peace. Cold War divides continent. Fall of communism reunites East and West. Integration continues."
                    inventor="EU & NATO"
                />
            </Grid>

            <YouTubeEmbed
                videoId="GKW2LtvXiRc"
                title="European History"
            />

            <Timeline events={timelineEvents} title="European History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="European History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="European History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default EuropeanHistory;
