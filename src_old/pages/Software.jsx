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

const Software = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800', title: 'Code', description: 'Software development' },
        { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800', title: 'Programming', description: 'Writing code' },
        { url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800', title: 'Development', description: 'Software engineering' },
        { url: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800', title: 'Terminal', description: 'Command line interface' },
        { url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800', title: 'Syntax', description: 'Code highlighting' },
        { url: 'https://images.unsplash.com/photo-1537498425277-c283d32ef9db?w=800', title: 'Desktop', description: 'Operating system' },
        { url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800', title: 'Laptop Code', description: 'Modern development' },
        { url: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800', title: 'Workspace', description: 'Developer setup' },
        { url: 'https://images.unsplash.com/photo-1607799279861-4dd421887fc9?w=800', title: 'Windows', description: 'Microsoft Windows' },
        { url: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800', title: 'MacOS', description: 'Apple desktop OS' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Hardware', description: 'Computer components' },
        { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800', title: 'Cloud', description: 'Cloud computing' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200', title: 'Unix Era', description: '1969 - Unix OS created at Bell Labs' },
        { url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200', title: 'CP/M-80', description: '1974 - First microcomputer OS' },
        { url: 'https://images.unsplash.com/photo-1537498425277-c283d32ef9db?w=1200', title: 'MS-DOS', description: '1981 - Microsoft DOS for IBM PC' },
        { url: 'https://images.unsplash.com/photo-1607799279861-4dd421887fc9?w=1200', title: 'Windows', description: '1985 - Microsoft Windows debuts' },
        { url: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200', title: 'Mac OS X', description: '2001 - Apple\'s Unix-based OS' },
        { url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200', title: 'Creative Software', description: 'Adobe revolutionizes digital creativity' },
        { url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200', title: 'Office Suites', description: 'Productivity software transforms work' },
        { url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200', title: 'Cloud Era', description: 'Software as a service emerges' }
    ];

    const timelineEvents = [
        { year: '1969', title: 'Unix', description: 'Bell Labs creates Unix, influencing all modern operating systems.' },
        { year: '1974', title: 'CP/M-80', description: 'Gary Kildall creates first microcomputer operating system.' },
        { year: '1978', title: 'WordStar', description: 'First commercially successful word processor for microcomputers.' },
        { year: '1981', title: 'MS-DOS', description: 'Microsoft DOS becomes standard for IBM PC compatibles.' },
        { year: '1983', title: 'Lotus 1-2-3', description: 'Spreadsheet that drove IBM PC business adoption.' },
        { year: '1985', title: 'Windows 1.0', description: 'Microsoft launches graphical interface for DOS.' },
        { year: '1987', title: 'Photoshop', description: 'Adobe Photoshop transforms digital image editing.' },
        { year: '1990', title: 'Windows 3.0', description: 'Windows becomes mainstream with millions of users.' },
        { year: '1995', title: 'Windows 95', description: 'Revolutionary OS with Start menu and taskbar.' },
        { year: '1999', title: 'Adobe Creative Suite', description: 'Integrated suite of creative applications.' },
        { year: '2001', title: 'Mac OS X', description: 'Apple releases Unix-based operating system.' },
        { year: '2001', title: 'Windows XP', description: 'Most popular Windows version ever released.' },
        { year: '2007', title: 'Microsoft Office 2007', description: 'Ribbon interface changes productivity software.' },
        { year: '2015', title: 'Windows 10', description: 'Unified platform for all devices.' },
        { year: 'Present', title: 'Cloud & AI', description: 'Software moves to cloud with AI integration.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Software"
                description="History of computer software - operating systems, productivity suites, and creative applications"
                keywords="software, operating systems, Unix, Windows, macOS, MS-DOS, Photoshop, Microsoft Office"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💿 Software</Title>
                <Subtitle>From command-line operating systems to cloud-based applications, software powers the digital world.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                <TechnologyCard title="Unix" year="1969" description="Multi-user OS created at Bell Labs, foundation of Linux and macOS." inventor="Ken Thompson & Dennis Ritchie" />
                <TechnologyCard title="CP/M-80" year="1974" description="First microcomputer operating system for Intel 8080 processors." inventor="Gary Kildall" />
                <TechnologyCard title="WordStar" year="1978" description="First commercially successful word processor for microcomputers." inventor="MicroPro International" />
                <TechnologyCard title="MS-DOS" year="1981" description="Microsoft's disk operating system that powered IBM PC era." inventor="Microsoft" />
                <TechnologyCard title="Lotus 1-2-3" year="1983" description="Spreadsheet program that drove business PC adoption." inventor="Lotus Development" />
                <TechnologyCard title="Windows" year="1985" description="Microsoft's graphical operating system, now powers billions of PCs." inventor="Microsoft" />
                <TechnologyCard title="Photoshop" year="1987" description="Industry-standard image editing software that revolutionized digital art." inventor="Adobe / Thomas Knoll" />
                <TechnologyCard title="Linux" year="1991" description="Open-source Unix-like OS that powers servers and Android." inventor="Linus Torvalds" />
                <TechnologyCard title="Adobe Creative Suite" year="1999" description="Integrated suite including Photoshop, Illustrator, InDesign." inventor="Adobe" />
                <TechnologyCard title="Mac OS X / macOS" year="2001" description="Apple's Unix-based operating system with elegant design." inventor="Apple" />
                <TechnologyCard title="Microsoft Office" year="1990" description="Word, Excel, PowerPoint - the productivity standard." inventor="Microsoft" />
                <TechnologyCard title="Windows 10/11" year="2015" description="Modern Windows platform with cloud integration." inventor="Microsoft" />
                <TechnologyCard title="LinkedIn" year="2003" description="Professional networking platform." inventor="Reid Hoffman et al." />
                <TechnologyCard title="Facebook (Meta)" year="2004" description="Social networking giant connecting billions." inventor="Mark Zuckerberg" />
                <TechnologyCard title="YouTube" year="2005" description="Video sharing platform acquired by Google." inventor="jawed Karim, Steve Chen, Chad Hurley" />
                <TechnologyCard title="Twitter (X)" year="2006" description="Microblogging and social networking service." inventor="Jack Dorsey et al." />
                <TechnologyCard title="Instagram" year="2010" description="Photo and video sharing networking service." inventor="Kevin Systrom & Mike Krieger" />
            </Grid>
            <YouTubeEmbed videoId="O5nskjZ_GoI" title="History of Operating Systems" />
            <Timeline events={[
                ...timelineEvents,
                { year: '2003', title: 'LinkedIn', description: 'Professional networking site launches.' },
                { year: '2004', title: 'Facebook', description: 'Thefacebook launches at Harvard.' },
                { year: '2005', title: 'YouTube', description: 'First video "Me at the zoo" uploaded.' },
                { year: '2006', title: 'Twitter', description: 'Jack Dorsey sends first tweet.' },
                { year: '2010', title: 'Instagram', description: 'Photo-sharing app launches on iOS.' }
            ].sort((a, b) => {
                if (a.year === 'Present' || b.year === 'Present') return 0;
                return parseInt(a.year) - parseInt(b.year);
            })} title="Software Timeline" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Software" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Software" images={carouselImages} />
        </PageContainer>
    );
};

export default Software;
