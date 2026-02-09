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
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto 1.5rem auto;`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-top: 1.5rem; @media (max-width: 768px) { flex-direction: column; align-items: center; }`;
const MediaButton = styled.button`background: ${({ theme }) => theme.colors.primary}; color: white; padding: 0.875rem 1.75rem; border-radius: 0.5rem; font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; transition: all 0.2s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { background: ${({ theme }) => theme.colors.secondary}; transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; } @media (max-width: 768px) { width: 100%; max-width: 300px; justify-content: center; }`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;

const Music = () => {
    const [albumOpen, setAlbumOpen] = useState(false);
    const [carouselOpen, setCarouselOpen] = useState(false);

    const photos = [
        { url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800', title: 'Concert Hall', description: 'Historic concert venue' },
        { url: 'https://images.pexels.com/photos/35254141/pexels-photo-35254141.jpeg', title: 'Vinyl Records', description: 'Golden age of vinyl' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800', title: 'Rock Concert', description: 'Live band performance' },
        { url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800', title: 'Recording Studio', description: 'Where albums are created' },
        { url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800', title: 'Music Festival', description: 'Modern festival crowds' },
        { url: 'https://images.pexels.com/photos/5650694/pexels-photo-5650694.jpeg', title: 'Singing', description: 'Easily performn with a microphone.' },

        { url: 'https://images.pexels.com/photos/3479178/pexels-photo-3479178.jpeg', title: 'Streaming', description: 'Digital music revolution' },
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800', title: 'Piano', description: 'Classical instrument' },
        { url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800', title: 'Electric Guitar', description: 'Rock instrument' },
        { url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800', title: 'Violin', description: 'Classical strings' },
        { url: 'https://images.pexels.com/photos/9009578/pexels-photo-9009578.jpeg', title: 'Drums', description: 'Rhythm section' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800', title: 'DJ Setup', description: 'Electronic music' },
        { url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800', title: 'Headphones', description: 'Music listening' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200', title: 'Classical Era', description: 'Bach, Mozart, Beethoven created timeless compositions' },
        { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200', title: 'Vinyl Era', description: '1950s - Record players bring music home' },
        { url: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200', title: 'Rock and Roll', description: '1950s - Elvis and Chuck Berry pioneer rock' },
        { url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200', title: 'British Invasion', description: '1960s - Beatles revolutionize popular music' },
        { url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=1200', title: 'Rock Era', description: '1970s - Led Zeppelin, Pink Floyd dominate' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200', title: 'MTV Generation', description: '1980s - Music videos transform industry' },
        { url: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200', title: 'Digital Revolution', description: '2000s - iTunes and iPod change distribution' },
        { url: 'https://images.pexels.com/photos/3479178/pexels-photo-3479178.jpeg', title: 'Streaming Era', description: 'Present - Spotify makes all music accessible' }
    ];

    const timelineEvents = [
        { year: '1600s', title: 'Baroque Era', description: 'Bach, Vivaldi, and Handel create masterpieces of classical music composition.' },
        { year: '1750-1820', title: 'Classical Period', description: 'Mozart, Haydn, and early Beethoven define the classical music style.' },
        { year: '1800s', title: 'Romantic Era', description: 'Beethoven, Chopin, Tchaikovsky, and Wagner expand emotional expression in music.' },
        { year: '1900-1950', title: 'Modern Classical', description: 'Stravinsky, Debussy, and Gershwin blend classical with new musical ideas.' },
        { year: '1951', title: 'Rock and Roll Coined', description: 'DJ Alan Freed popularizes "rock and roll" on his Cleveland radio show, naming the genre.' },
        { year: '1950s', title: 'Rock and Roll Birth', description: 'Elvis Presley, Chuck Berry, and Little Richard pioneer rock and roll music.' },
        { year: '1960s', title: 'British Invasion', description: 'The Beatles, Rolling Stones, and The Who revolutionize popular music.' },
        { year: '1970s', title: 'Rock Band Era', description: 'Led Zeppelin, Pink Floyd, Queen, and The Eagles dominate stadium rock.' },
        { year: '1980s', title: 'MTV Generation', description: 'Michael Jackson, Madonna, and Prince become global superstars through music videos.' },
        { year: '1983', title: 'Rock Hall Founded', description: 'Rock and Roll Hall of Fame Foundation established by Atlantic Records founder Ahmet Ertegun.' },
        { year: '1986', title: 'First Inductees', description: 'First Rock Hall inductees include Chuck Berry, Elvis Presley, James Brown, Little Richard, and Buddy Holly.' },
        { year: '1990s', title: 'Grunge & Alternative', description: 'Nirvana, Pearl Jam, and Radiohead redefine rock music.' },
        { year: '1995', title: 'Rock Hall Museum Opens', description: 'Rock and Roll Hall of Fame Museum opens in Cleveland, Ohio. I.M. Pei designed building.' },
        { year: '2000s', title: 'Digital Music Revolution', description: 'iTunes, iPod, and digital downloads transform music distribution.' },
        { year: '2010s-Present', title: 'Streaming Era', description: 'Spotify, Apple Music, and YouTube make all music instantly accessible.' }
    ];

    return (
        <PageContainer>
            <SEO title="Music - Classical & Rock Artists" description="Explore music history from Baroque composers to modern streaming, featuring classical masters and rock legends" keywords="music history, classical music, rock bands, Bach, Mozart, Beethoven, Beatles, Elvis, Led Zeppelin" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Music - Classical to Rock</Title>
                <Subtitle>From Bach to The Beatles, explore the evolution of music across centuries, featuring classical masters, rock legends, and modern streaming.</Subtitle>
                <ButtonGroup>
                    <MediaButton onClick={() => setAlbumOpen(true)}>📸 View Photo Album</MediaButton>
                    <MediaButton onClick={() => setCarouselOpen(true)}>🖼️ Image Carousel</MediaButton>
                </ButtonGroup>
            </Header>
            <Grid>
                <TechnologyCard title="Johann Sebastian Bach" year="1685-1750" description="Baroque master composer whose complex works remain foundational to Western classical music." inventor="J.S. Bach" />
                <TechnologyCard title="Wolfgang Amadeus Mozart" year="1756-1791" description="Classical period genius who composed over 600 works including symphonies, operas, and concertos." inventor="W.A. Mozart" />
                <TechnologyCard title="Ludwig van Beethoven" year="1770-1827" description="Bridged Classical and Romantic eras, composing masterpieces while completely deaf." inventor="L.v. Beethoven" />
                <TechnologyCard title="Frédéric Chopin" year="1810-1849" description="Romantic era piano virtuoso known for nocturnes, waltzes, and polonaises." inventor="F. Chopin" />
                <TechnologyCard title="Pyotr Tchaikovsky" year="1840-1893" description="Russian composer famous for ballets Swan Lake, The Nutcracker, and Sleeping Beauty." inventor="P. Tchaikovsky" />
                <TechnologyCard title="Elvis Presley" year="1950s" description="The King of Rock and Roll brought rhythm and blues to mainstream America." inventor="Elvis Presley" />
                <TechnologyCard title="Bob Dylan" year="1960s-Present" description="Folk rock pioneer and poet. 'Like a Rolling Stone,' 'Blowin' in the Wind.' Nobel Prize in Literature 2016." inventor="Bob Dylan" />
                <TechnologyCard title="The Beatles" year="1960s" description="The most influential band in history, transforming rock music and popular culture worldwide." inventor="John Lennon, Paul McCartney, George Harrison, Ringo Starr" />
                <TechnologyCard title="Steppenwolf" year="1968-Present" description="Hard rock pioneers. 'Born to Be Wild' defined biker culture and heavy metal. 'Magic Carpet Ride' psychedelic rock classic." inventor="John Kay, Steppenwolf" />
                <TechnologyCard title="Black Sabbath" year="1968-Present" description="Godfathers of heavy metal. Ozzy Osbourne's dark, heavy sound created an entire genre. 'Paranoid,' 'Iron Man.'" inventor="Ozzy Osbourne, Tony Iommi, Geezer Butler, Bill Ward" />
                <TechnologyCard title="Led Zeppelin" year="1970s" description="Pioneers of hard rock and heavy metal. 'Stairway to Heaven,' 'Whole Lotta Love' defined rock." inventor="Robert Plant, Jimmy Page, John Paul Jones, John Bonham" />
                <TechnologyCard title="Pink Floyd" year="1970s" description="Progressive rock innovators. 'Dark Side of the Moon,' 'The Wall' - concept albums and elaborate shows." inventor="Roger Waters, David Gilmour, Nick Mason, Richard Wright" />
                <TechnologyCard title="Queen" year="1970s-1980s" description="Theatrical rock legends. Freddie Mercury's vocals, 'Bohemian Rhapsody,' 'We Will Rock You.'" inventor="Freddie Mercury, Brian May, Roger Taylor, John Deacon" />
                <TechnologyCard title="The Eagles" year="1970s" description="Country rock legends. 'Hotel California' best-selling album. Defined California sound." inventor="Glenn Frey, Don Henley, Joe Walsh" />
                <TechnologyCard title="Michael Jackson" year="1980s" description="The King of Pop revolutionized music videos. 'Thriller' best-selling album of all time." inventor="Michael Jackson" />
                <TechnologyCard title="Nirvana" year="1990s" description="Grunge pioneers. 'Smells Like Teen Spirit' brought alternative rock to mainstream." inventor="Kurt Cobain, Krist Novoselic, Dave Grohl" />
                <TechnologyCard title="Rock and Roll Hall of Fame" year="1983" description="Founded by Ahmet Ertegun. Museum opened in Cleveland 1995. Honors rock's greatest artists." inventor="Atlantic Records / Ahmet Ertegun" />
                <TechnologyCard title="Streaming Services" year="2010s-Present" description="Spotify, Apple Music, and YouTube transformed how we discover and consume music." inventor="Various tech companies" />
            </Grid>
            <YouTubeEmbed videoId="UprwkbzUX6g" title="Music & Artists" />
            <Timeline events={timelineEvents} title="Music History Timeline" />
            <AnimatePresence>
                {albumOpen && <PhotoAlbum isOpen={albumOpen} onClose={() => setAlbumOpen(false)} title="Music History" photos={photos} />}
            </AnimatePresence>
            <AnimatePresence>
                {carouselOpen && <ImageCarousel isOpen={carouselOpen} onClose={() => setCarouselOpen(false)} title="Music Through The Ages" images={carouselImages} />}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Music;
