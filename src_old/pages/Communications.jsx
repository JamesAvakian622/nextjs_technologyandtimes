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

const Communications = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800', title: 'Newspapers', description: 'Print journalism' },
        { url: 'https://media.istockphoto.com/id/902794626/photo/professional-digital-recording-equipment-in-sound-studio-music-recording-editing-broadcasting.jpg?b=1&s=612x612&w=0&k=20&c=9q3MgN9UMmkASO-X_BwZ7IdRmecyPx4Tq84DJ0RLZSs=', title: 'Radio Station', description: 'Broadcasting equipment' },
        { url: 'https://media.istockphoto.com/id/1371621696/photo/middle-aged-woman-using-equipment-in-control-room-on-a-tv-station.jpg?b=1&s=612x612&w=0&k=20&c=mpFwcwE8k1zWUXnQXmQ0XB7GBo0seK_3XAkUZK4uPos=', title: 'TV Studio', description: 'Television production' },
        { url: 'https://images.pexels.com/photos/196655/pexels-photo-196655.jpeg', title: 'Social Media', description: 'Digital marketing' },
        { url: 'https://media.istockphoto.com/id/1127293327/photo/office-tabletop-online-shopresponsive-design-website.jpg?b=1&s=612x612&w=0&k=20&c=Nz3T1N47lZRCIfbpbqa0C2Te7Ah-q_1yYfTV-uN5axk=', title: 'Marketing', description: 'Advertising campaign' },
        { url: 'https://media.istockphoto.com/id/1280016607/photo/catching-a-document-from-a-printer.jpg?b=1&s=612x612&w=0&k=20&c=yWJr_edIXVK_FJknpzs3-frbM1bL1STfl7L0HmAjJe8=', title: 'Printing', description: 'Commercial print production' },
        { url: 'https://images.pexels.com/photos/6077962/pexels-photo-6077962.jpeg', title: 'Billboard', description: 'Outdoor advertising' },
        { url: 'https://images.pexels.com/photos/755416/pexels-photo-755416.jpeg', title: 'Microphone', description: 'Broadcasting equipment' },
        { url: 'https://images.pexels.com/photos/8284729/pexels-photo-8284729.jpeg', title: 'Information', description: 'Computer information datasources' },
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200', title: 'Printing Press', description: '1440 - Gutenberg revolutionizes mass communication' },
        { url: 'https://images.pexels.com/photos/6953672/pexels-photo-6953672.jpeg', title: 'Radio Era', description: '1920s - Broadcasting enters homes nationwide' },
        { url: 'https://images.pexels.com/photos/13978776/pexels-photo-13978776.jpeg', title: 'Television Age', description: '1950s - TV becomes dominant medium' },
        { url: 'https://images.pexels.com/photos/8132977/pexels-photo-8132977.jpeg', title: 'Digital Revolution', description: '2000s - Online advertising transforms marketing' },
        { url: 'https://images.pexels.com/photos/6150525/pexels-photo-6150525.jpeg', title: 'Social Media Era', description: 'Present - Influencers and content creators' }
    ];

    const timelineEvents = [
        { year: '1440', title: 'Printing Press', description: 'Gutenberg invents movable type printing.' },
        { year: '1600s', title: 'Newspapers', description: 'Daily papers become primary news source.' },
        { year: '1876', title: 'Telephone', description: 'Alexander Graham Bell patents the telephone.' },
        { year: '1877', title: 'Bell System', description: 'Bell Telephone Company founded, becomes AT&T.' },
        { year: '1885', title: 'AT&T Founded', description: 'American Telephone & Telegraph incorporated.' },
        { year: '1912', title: 'Paramount Pictures', description: 'First major Hollywood film studio founded.' },
        { year: '1920s', title: 'Radio Broadcasting', description: 'Commercial radio reaches millions.' },
        { year: '1923', title: 'Warner Bros.', description: 'Warner Brothers studio founded in Hollywood.' },
        { year: '1950s', title: 'Television', description: 'TV commercials dominate advertising.' },
        { year: '1980s', title: 'Cable TV', description: 'Expanded channels and targeted ads.' },
        { year: '1984', title: 'Bell System Breakup', description: 'AT&T split into Baby Bells: SBC, Pacific Bell, etc.' },
        { year: '1997', title: 'Netflix Founded', description: 'DVD-by-mail starts, later revolutionizes streaming.' },
        { year: '1998', title: 'Google Founded', description: 'Search engine revolutionizes internet, becomes Alphabet.' },
        { year: '2000', title: 'Verizon Formed', description: 'Bell Atlantic and GTE merge to create Verizon.' },
        { year: '2002', title: 'Comcast Acquires AT&T Broadband', description: 'Becomes largest cable company.' },
        { year: '2005', title: 'YouTube Launched', description: 'Google acquires video platform, changes media forever.' },
        { year: '2007', title: 'Netflix Streaming', description: 'Netflix launches streaming, disrupts cable TV.' },
        { year: '2008', title: 'Android OS', description: 'Google releases Android, now on 3B+ devices.' },
        { year: '2019', title: 'Streaming Wars', description: 'Disney+, Apple TV+, HBO Max launch to compete with Netflix.' },
        { year: '2023', title: 'Gemini AI', description: 'Google launches Gemini, multimodal AI assistant.' }
    ];

    return (
        <PageContainer>
            <SEO title="Communications & Media" description="Evolution of mass communications from printing to digital advertising" keywords="communications, advertising, radio, television, printing, marketing" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Communications & Media</Title>
                <Subtitle>From Gutenberg's printing press to digital advertising, explore how mass communication and marketing have evolved.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Printing Press" year="1440" description="Movable type enabled mass production of books and newspapers." inventor="Johannes Gutenberg" />
                <TechnologyCard title="Newspapers" year="1600s-Present" description="Daily papers became primary news and advertising source." inventor="Various" />
                <TechnologyCard title="Radio Broadcasting" year="1920s" description="AM/FM radio brought news and advertising into homes." inventor="Various pioneers" />
                <TechnologyCard title="Television" year="1950s" description="TV became dominant mass medium combining visual and audio." inventor="Various networks" />
                <TechnologyCard title="Cable TV" year="1980s" description="Expanded programming and targeted advertising." inventor="Cable companies" />
                <TechnologyCard title="Online Advertising" year="2000s" description="Google Ads and programmatic advertising." inventor="Google, Facebook" />
                <TechnologyCard title="Social Media" year="2010s+" description="Influencers and content creators as advertising channels." inventor="Various platforms" />

                {/* Telecom Companies */}
                <TechnologyCard title="AT&T" year="1885" description="American Telephone & Telegraph, founded from Bell's company. Largest telecom in US." inventor="Alexander Graham Bell" />
                <TechnologyCard title="Pacific Bell" year="1877" description="Regional Bell Operating Company serving California and Nevada. Merged into SBC." inventor="Bell System" />
                <TechnologyCard title="SBC Communications" year="1984" description="Southwestern Bell, grew from Baby Bell to acquire AT&T name in 2005." inventor="Bell System" />
                <TechnologyCard title="Verizon" year="2000" description="Formed from Bell Atlantic and GTE merger. Wireless, 5G, Fios internet." inventor="Bell Atlantic / GTE" />
                <TechnologyCard title="T-Mobile" year="1994" description="Major US wireless carrier, merged with Sprint in 2020. 5G leader." inventor="Deutsche Telekom" />
                <TechnologyCard title="Sprint" year="1899" description="Major wireless carrier, merged with T-Mobile. Started as railroad telegraph." inventor="Brown Telephone" />
                <TechnologyCard title="Bell System" year="1877-1984" description="AT&T's monopoly of telephone service, broken up into Baby Bells." inventor="Alexander Graham Bell" />
                <TechnologyCard title="Comcast" year="1963" description="Largest cable company in US. Acquired AT&T Broadband in 2002 for $44.5B. NBCUniversal owner." inventor="Ralph Roberts" />

                {/* Movie & Streaming Companies */}
                <TechnologyCard title="Paramount Pictures" year="1912" description="Oldest major film studio. Star Trek, Top Gun, Mission Impossible." inventor="Adolph Zukor" />
                <TechnologyCard title="Warner Bros." year="1923" description="Major film/TV studio. DC Comics, Harry Potter, HBO, WB Discovery." inventor="Warner Brothers" />
                <TechnologyCard title="Sony Pictures" year="1987" description="Columbia Pictures owner. Spider-Man, PlayStation Productions." inventor="Sony Corporation" />
                <TechnologyCard title="Netflix" year="1997" description="Streaming pioneer. 260M+ subscribers. Original content powerhouse." inventor="Reed Hastings & Marc Randolph" />
                <TechnologyCard title="Disney+" year="2019" description="Disney's streaming service. Marvel, Star Wars, Pixar content." inventor="The Walt Disney Company" />

                {/* Tech & Search */}
                <TechnologyCard title="Google (Alphabet)" year="1998" description="World's dominant search engine. $1.8T market cap. Founded in Stanford dorm." inventor="Larry Page & Sergey Brin" />
                <TechnologyCard title="Google Search" year="1998" description="Processes 8.5B+ queries daily. Revolutionized information access." inventor="Google" />
                <TechnologyCard title="Android OS" year="2008" description="Mobile operating system on 3B+ devices. Open-source, Google-owned." inventor="Google" />
                <TechnologyCard title="YouTube" year="2005" description="World's largest video platform. 2B+ monthly users. Acquired by Google." inventor="Google" />
                <TechnologyCard title="Gemini AI" year="2023" description="Google's multimodal AI assistant. Competes with ChatGPT, powers Google products." inventor="Google DeepMind" />
                <TechnologyCard title="Google Cloud" year="2008" description="Third-largest cloud provider. AI/ML services, enterprise solutions." inventor="Google" />
            </Grid>

            <YouTubeEmbed videoId="qE-B_XkoAgQ" title="Communications & Media" />
            <Timeline events={timelineEvents} title="Communications History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Communications & Media" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Communications & Media" images={carouselImages} />
        </PageContainer>
    );
};

export default Communications;
