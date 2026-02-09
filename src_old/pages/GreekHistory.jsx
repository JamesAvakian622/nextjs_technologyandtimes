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

const GreekHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=800', title: 'Parthenon', description: 'Temple to Athena' },
        { url: 'https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?w=800', title: 'Greek Columns', description: 'Classical architecture' },
        { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800', title: 'Ancient Theater', description: 'Greek drama venue' },
        { url: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800', title: 'Greek Sculpture', description: 'Classical art' },
        { url: 'https://images.unsplash.com/photo-1608031819026-e50a27f32f8c?w=800', title: 'Temple of Zeus', description: 'Olympian Zeus ruins' },
        { url: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=800', title: 'Greek Islands', description: 'Aegean Sea' },
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=800', title: 'Santorini', description: 'Cyclades island' },
        { url: 'https://images.unsplash.com/photo-1564399263809-f41274cf1035?w=800', title: 'Acropolis', description: 'Athens citadel' },
        { url: 'https://images.unsplash.com/photo-1585686235789-a3e22e9f9d26?w=800', title: 'Delphi', description: 'Oracle temple' },
        { url: 'https://images.unsplash.com/photo-1601581874834-3b6065645e07?w=800', title: 'Olympia', description: 'Olympics birthplace' },
        { url: 'https://images.unsplash.com/photo-1555952494-efd681c7e3f9?w=800', title: 'Greek Pottery', description: 'Ancient ceramics' },
        { url: 'https://images.unsplash.com/photo-1575998621750-9e21c0ae8d1d?w=800', title: 'Mykonos', description: 'Aegean beauty' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=1200', title: 'Minoan Civilization', description: '3000 BCE - First European civilization' },
        { url: 'https://images.unsplash.com/photo-1601581874834-3b6065645e07?w=1200', title: 'Olympic Games', description: '776 BCE - Athletic competition begins' },
        { url: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200', title: 'Golden Age', description: '5th century BCE - Democracy and art flourish' },
        { url: 'https://images.unsplash.com/photo-1564399263809-f41274cf1035?w=1200', title: 'Alexander the Great', description: '336 BCE - World\'s largest empire' },
        { url: 'https://images.unsplash.com/photo-1608031819026-e50a27f32f8c?w=1200', title: 'Greek Philosophy', description: 'Socrates, Plato, Aristotle' },
        { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200', title: 'Greek Theater', description: 'Tragedy and comedy invented' },
        { url: 'https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?w=1200', title: 'Hellenistic Period', description: 'Greek culture spreads worldwide' },
        { url: 'https://images.unsplash.com/photo-1549893072-4bc678117f45?w=1200', title: 'Legacy', description: 'Foundation of Western civilization' }
    ];

    const timelineEvents = [
        { year: '3000 BCE', title: 'Minoan Civilization', description: 'Bronze Age civilization on Crete. Palace of Knossos built. First European advanced civilization with writing and plumbing.' },
        { year: '1600 BCE', title: 'Mycenaean Greece', description: 'Warrior culture on Greek mainland. Trojan War era. Linear B script. Inspiration for Homer\'s epics.' },
        { year: '776 BCE', title: 'First Olympic Games', description: 'Athletic competition at Olympia honoring Zeus. Athletes from all Greek city-states competed. Truce declared during games.' },
        { year: '508 BCE', title: 'Athenian Democracy', description: 'Cleisthenes establishes democratic reforms in Athens. Citizens vote directly on laws. First democracy in human history.' },
        { year: '490-479 BCE', title: 'Persian Wars', description: 'Greeks defeat Persian Empire invasions. Marathon, Thermopylae, Salamis battles. Sparta and Athens unite against common threat.' },
        { year: '461-429 BCE', title: 'Golden Age of Pericles', description: 'Athenian democracy peaks. Parthenon built. Socrates teaches. Drama, philosophy, and arts flourish.' },
        { year: '431-404 BCE', title: 'Peloponnesian War', description: 'Athens vs Sparta civil war devastates Greece. Sparta victorious. Athens loses empire and many citizens.' },
        { year: '336-323 BCE', title: 'Alexander the Great', description: 'Macedonian king conquers Persian Empire, Egypt, Central Asia. Spreads Greek culture. Dies at 32 in Babylon.' },
        { year: '323-31 BCE', title: 'Hellenistic Period', description: 'Greek culture dominates Mediterranean world. Alexandria becomes learning center. Philosophy, science, and art flourish.' },
        { year: '146 BCE', title: 'Roman Conquest', description: 'Rome conquers Greece but adopts Greek culture. Greek becomes language of education. "Captive Greece captured her conqueror."' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Greek History"
                description="Explore the history of Ancient Greece from Minoan civilization to the Hellenistic period"
                keywords="Greek history, ancient Greece, Athens, Sparta, democracy, philosophy, Alexander the Great"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Greek History</Title>
                <Subtitle>The cradle of Western civilization—democracy, philosophy, theater, and the Olympic Games.</Subtitle>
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
                    title="Athenian Democracy"
                    year="508-322 BCE"
                    description="World's first democracy. Male citizens voted directly on laws in the Assembly. Jury trials, elected officials, ostracism of threats. Model for modern democratic systems worldwide."
                    inventor="Cleisthenes & Athens"
                />
                <TechnologyCard
                    title="Greek Philosophy"
                    year="6th-4th Century BCE"
                    description="Socrates questioned everything, Plato founded Academy, Aristotle systematized knowledge. Logic, ethics, metaphysics, politics. Foundation of Western philosophical tradition."
                    inventor="Socrates, Plato, Aristotle"
                />
                <TechnologyCard
                    title="Spartan Military"
                    year="900-371 BCE"
                    description="Elite warrior society. Boys trained from age 7. Thermopylae stand against Persia. Greatest infantry in ancient world. 'Come back with your shield or on it.'"
                    inventor="Sparta"
                />
                <TechnologyCard
                    title="Greek Theater"
                    year="5th Century BCE"
                    description="Tragedy and comedy invented. Aeschylus, Sophocles, Euripides, Aristophanes. Oedipus, Antigone, Medea. Theater as civic and religious celebration. Still performed today."
                    inventor="Athenian Dramatists"
                />
                <TechnologyCard
                    title="Alexander's Empire"
                    year="336-323 BCE"
                    description="Conquered Persia, Egypt, Central Asia to India in 13 years. Never lost a battle. Founded Alexandria and dozens of cities. Spread Greek language and culture across known world."
                    inventor="Alexander of Macedon"
                />
            </Grid>

            <YouTubeEmbed
                videoId="Mk-OyRI7c7Q"
                title="Greek History"
            />

            <Timeline events={timelineEvents} title="Greek History Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Greek History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Greek History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default GreekHistory;
