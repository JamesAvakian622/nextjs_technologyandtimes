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

const OrientalHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800', title: 'Great Wall of China', description: 'Ancient fortification spanning thousands of miles' },
        { url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800', title: 'Japanese Temple', description: 'Zen Buddhist temple reflecting Eastern philosophy' },
        { url: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800', title: 'Taj Mahal', description: 'Mughal architectural masterpiece in India' },
        { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800', title: 'Forbidden City', description: 'Imperial palace complex in Beijing, China' },
        { url: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=800', title: 'Angkor Wat', description: 'Khmer temple complex in Cambodia' },
        { url: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800', title: 'Mount Fuji', description: 'Sacred mountain symbolizing Japanese culture' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200', title: 'Ancient China', description: 'Civilization that invented paper, printing, gunpowder, and compass' },
        { url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200', title: 'Feudal Japan', description: 'Samurai, shoguns, and a unique island civilization' },
        { url: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=1200', title: 'Mughal India', description: 'Islamic empire that created architectural wonders' },
        { url: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=1200', title: 'Southeast Asian Kingdoms', description: 'Khmer, Thai, and Vietnamese civilizations flourished' },
        { url: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200', title: 'Imperial China', description: 'Dynasties that shaped Asia for millennia' }
    ];

    const timelineEvents = [
        { year: '2070 BCE', title: 'Xia Dynasty', description: 'First Chinese dynasty according to tradition. Bronze Age civilization. Earliest Chinese writing develops.' },
        { year: '551 BCE', title: 'Confucius Born', description: 'Chinese philosopher whose teachings on ethics, family, and government shaped East Asian civilization for 2500 years.' },
        { year: '221 BCE', title: 'Qin Unifies China', description: 'First Emperor Qin Shi Huang unifies China. Great Wall begun. Terracotta Army built. Standardized writing and measures.' },
        { year: '320 CE', title: 'Gupta Empire', description: 'Golden Age of India. Mathematics (zero invented), astronomy, literature, and art flourish. Hindu and Buddhist culture spreads.' },
        { year: '618-907', title: 'Tang Dynasty', description: 'Chinese cultural golden age. Poetry, art, trade flourish. Silk Road at peak. Buddhism spreads. Most cosmopolitan era.' },
        { year: '1192', title: 'Kamakura Shogunate', description: 'First samurai government in Japan. Zen Buddhism arrives. Mongol invasions repelled. Bushido warrior code develops.' },
        { year: '1206', title: 'Mongol Empire', description: 'Genghis Khan unites Mongols. Largest contiguous land empire. Connected East and West. Pax Mongolica enables trade.' },
        { year: '1368', title: 'Ming Dynasty', description: 'Chinese drive out Mongols. Forbidden City built. Zheng He\'s voyages. Great Wall rebuilt. Porcelain and trade flourish.' },
        { year: '1603', title: 'Tokugawa Japan', description: 'Shogunate unifies Japan. 250 years of peace. Sakoku isolation policy. Unique cultural development. Ends with Perry 1853.' },
        { year: '1868', title: 'Meiji Restoration', description: 'Japan modernizes rapidly. Emperor restored. Western technology adopted. Industrial power by 1900. Defeats Russia 1905.' },
        { year: '1949', title: 'People\'s Republic', description: 'Mao Zedong establishes Communist China after civil war. Cultural Revolution. Deng\'s reforms. Economic superpower emerges.' },
        { year: 'Present', title: 'Asian Century', description: 'China and India rising powers. Japan technological leader. Asian economies dominate global growth. Cultural influence expands.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Asian History"
                description="Explore the rich history of Asia from ancient China and India to modern Asian powers"
                keywords="Asian history, China, Japan, India, dynasties, samurai, Silk Road, Oriental history"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Asian History</Title>
                <Subtitle>Ancient civilizations of China, Japan, India, and Southeast Asia—shaping world history for millennia.</Subtitle>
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
                    title="Imperial China"
                    year="221 BCE - 1912 CE"
                    description="World's longest continuous civilization. Dynasties from Qin to Qing. Invented paper, printing, gunpowder, compass. Great Wall, Forbidden City, Silk Road trade."
                    inventor="Chinese Emperors"
                />
                <TechnologyCard
                    title="Samurai Japan"
                    year="1185-1868"
                    description="Warrior culture of shoguns and samurai. Bushido code of honor. Zen Buddhism, tea ceremony, haiku poetry. Isolationist yet culturally rich period."
                    inventor="Japanese Shogunates"
                />
                <TechnologyCard
                    title="Indian Subcontinent"
                    year="3000 BCE - Present"
                    description="Indus Valley, Mauryan, Gupta, Mughal empires. Hinduism, Buddhism born here. Mathematics, astronomy, philosophy. Taj Mahal, Ajanta caves, rich diversity."
                    inventor="Indian Civilizations"
                />
                <TechnologyCard
                    title="Southeast Asian Kingdoms"
                    year="500-1800 CE"
                    description="Khmer Empire and Angkor Wat. Thai, Vietnamese, Indonesian kingdoms. Maritime trade networks. Hindu-Buddhist cultural synthesis. Spice trade wealth."
                    inventor="Southeast Asian Rulers"
                />
                <TechnologyCard
                    title="Modern Asian Tigers"
                    year="1945-Present"
                    description="Japan's post-war miracle. China's economic rise. South Korea, Taiwan, Singapore development. Asian century dawning. Technology and manufacturing leaders."
                    inventor="Asian Nations"
                />
            </Grid>

            <YouTubeEmbed
                videoId="ylWORyToTo4"
                title="The History of Asia: Every Year"
            />

            <Timeline events={timelineEvents} title="Asian History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Asian History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Asian History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default OrientalHistory;
