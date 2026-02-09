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

const InformationTechnology = () => {
    const [albumOpen, setAlbumOpen] = useState(false);
    const [carouselOpen, setCarouselOpen] = useState(false);

    const photos = [

        { url: 'https://media.istockphoto.com/id/527477651/photo/antique-calculator.jpg?b=1&s=612x612&w=0&k=20&c=fC3crd7Js9iVKYbaRjy6ppLDZwyz8fVDcwLkhrDAlbE=', title: 'Teletype', description: 'The first computer keyboard to use the QWERTY layout' },
        { url: 'https://images.pexels.com/photos/163116/typewriter-vintage-old-vintage-typewriter-163116.jpeg', title: 'Typewriter', description: 'The first means to compose a document' },
        { url: 'https://images.pexels.com/photos/4057663/pexels-photo-4057663.jpeg', title: 'Modern Typewriter', description: 'A way to write documents' },
        { url: 'https://media.istockphoto.com/id/646668130/photo/software-menu-item-with-copy-command.jpg?b=1&s=612x612&w=0&k=20&c=0IOBGuhyhB77pa8TLWJtTnIs6OO3yNCJiV_gs7KS2Z8=', title: 'Word Processors', description: 'A way to write documents with cut, copy, and paste' },
        { url: 'https://images.pexels.com/photos/7567230/pexels-photo-7567230.jpeg', title: 'Spreadsheetsr', description: 'A way to calculate large columns of financial transactions' },
        { url: 'https://images.pexels.com/photos/325111/pexels-photo-325111.jpeg', title: 'Code Editors', description: 'A way to write computer software' },
        { url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg', title: 'World Wide Web', description: 'Computers connected to each other to access information' },
        { url: 'https://images.pexels.com/photos/218717/pexels-photo-218717.jpeg', title: 'Search Engines', description: 'A method to find information websites' },
        { url: 'https://images.pexels.com/photos/15717312/pexels-photo-15717312.jpeg', title: 'Social Media', description: 'People sharing information and sharing images' },
        { url: 'https://media.istockphoto.com/id/1515913422/photo/a-data-analyst-using-technology-ai-for-working-tool-for-data-analysis-chatbot-chat-with-ai.jpg?b=1&s=612x612&w=0&k=20&c=I8aXnwy7BCFAJ3Iw4bzRnRLtiIa-OPgLakMcVl9g9co=', title: 'AI Generation', description: 'Artificial Intelligence information production' },
        { url: 'https://images.pexels.com/photos/6140203/pexels-photo-6140203.jpeg', title: 'AI Video', description: 'Artificial Intelligence movie production' },
        { url: 'https://images.pexels.com/photos/4963049/pexels-photo-4963049.jpeg', title: 'ChatGPT', description: 'Artificial Intelligence solucion to artificial intelligence' },
        { url: 'https://picsum.photos/600/400?random=41', title: 'NOC, Network Operations Center', description: 'Modern data centers managing internet infrastructure' },
        { url: 'https://media.istockphoto.com/id/1346929921/photo/it-technician-fixing-an-outage-on-a-network-server.jpg?b=1&s=612x612&w=0&k=20&c=tDpYpoJYSSXxR0Et7uUDk6Tuc20NMU8IdPqebcHRQAc=', title: 'Cloud Server Farms', description: 'Massive server facilities powering cloud computing' },
        { url: 'https://images.pexels.com/photos/1181357/pexels-photo-1181357.jpeg', title: 'Software Development Teams', description: 'Collaborative coding environments shaping the digital world' },
        { url: 'https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg', title: 'AI Research Labs', description: 'Cutting-edge artificial intelligence development' },
        { url: 'https://images.pexels.com/photos/7988082/pexels-photo-7988082.jpeg', title: 'Tech Company Campuses', description: 'Silicon Valley giants transforming how we connect' }
    ];

    const carouselImages = [
        { url: 'https://images.pexels.com/photos/7567230/pexels-photo-7567230.jpeg', title: 'Spreadsheetsr', description: 'A way to calculate large columns of financial transactions' },
        { url: 'https://images.pexels.com/photos/325111/pexels-photo-325111.jpeg', title: 'Code Editors', description: 'A way to write computer software' },
        { url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg', title: 'World Wide Web', description: 'Computers connected to each other to access information' },
        { url: 'https://images.pexels.com/photos/218717/pexels-photo-218717.jpeg', title: 'Search Engines', description: 'A method to find information websites' },
        { url: 'https://images.pexels.com/photos/15717312/pexels-photo-15717312.jpeg', title: 'Social Media', description: 'People sharing information and sharing images' },
        { url: 'https://media.istockphoto.com/id/1515913422/photo/a-data-analyst-using-technology-ai-for-working-tool-for-data-analysis-chatbot-chat-with-ai.jpg?b=1&s=612x612&w=0&k=20&c=I8aXnwy7BCFAJ3Iw4bzRnRLtiIa-OPgLakMcVl9g9co=', title: 'AI Generation', description: 'Artificial Intelligence information production' },
        { url: 'https://images.pexels.com/photos/6140203/pexels-photo-6140203.jpeg', title: 'AI Video', description: 'Artificial Intelligence movie production' },
        { url: 'https://images.pexels.com/photos/1181357/pexels-photo-1181357.jpeg', title: 'Software Development Teams', description: 'Collaborative coding environments shaping the digital world' },
        { url: 'https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg', title: 'AI Research Labs', description: 'Cutting-edge artificial intelligence development' },
        { url: 'https://images.pexels.com/photos/7988082/pexels-photo-7988082.jpeg', title: 'Tech Company Campuses', description: 'Silicon Valley giants transforming how we connect' }

    ];

    const timelineEvents = [
        { year: '1969', title: 'ARPANET', description: 'The precursor to the internet, connecting four university computers.' },
        { year: '1971', title: 'Email Invented', description: 'Ray Tomlinson sent the first network email message.' },
        { year: '1989', title: 'World Wide Web', description: 'Tim Berners-Lee invented the WWW at CERN, revolutionizing information sharing.' },
        { year: '1998', title: 'Google Founded', description: 'Search engine that organized the world\'s information.' },
        { year: '2004', title: 'Social Media Era', description: 'Facebook launched, beginning the social networking revolution.' },
        { year: '2006', title: 'Cloud Computing', description: 'AWS launched, making cloud infrastructure accessible to all.' },
        { year: '2010s', title: 'Big Data & AI', description: 'Machine learning and artificial intelligence transform data analysis.' },
        { year: '2020s', title: 'AI Revolution', description: 'ChatGPT and generative AI bring artificial intelligence to the mainstream.' }
    ];

    return (
        <PageContainer>
            <SEO title="Information Technology" description="Explore the evolution of IT from ARPANET to cloud computing, AI, and modern software development" keywords="information technology, IT history, internet, cloud computing, AI, software, networking" />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Information Technology Evolution</Title>
                <Subtitle>From early networks to artificial intelligence, information technology has transformed how we communicate, work, and live.</Subtitle>
                <ButtonGroup>
                    <MediaButton onClick={() => setAlbumOpen(true)}>📸 View Photo Album</MediaButton>
                    <MediaButton onClick={() => setCarouselOpen(true)}>🖼️ Image Carousel</MediaButton>
                </ButtonGroup>
            </Header>
            <Grid>
                <TechnologyCard title="Typewriter" year="1868-1990s" description="Mechanical writing machine that standardized business communication. Remington, IBM Selectric dominated before computers." inventor="Christopher Latham Sholes" />
                <TechnologyCard title="Teletype" year="1900s-1980s" description="Electromechanical teleprinter for sending typed messages over telegraph lines. Early computer terminals." inventor="Various manufacturers" />
                <TechnologyCard title="Word Processors" year="1970s-Present" description="WordStar, WordPerfect, Microsoft Word revolutionized document creation. Replaced typewriters in offices worldwide." inventor="Microsoft, WordPerfect Corp" />
                <TechnologyCard title="Spreadsheets" year="1979-Present" description="VisiCalc, Lotus 1-2-3, Excel transformed business analysis and financial modeling. Killer app for PCs." inventor="Dan Bricklin, Microsoft" />
                <TechnologyCard title="ARPANET" year="1969" description="The first packet-switching network and precursor to the modern internet." inventor="ARPA (Advanced Research Projects Agency)" />
                <TechnologyCard title="World Wide Web" year="1989" description="System of interlinked hypertext documents accessed via the internet." inventor="Tim Berners-Lee" />
                <TechnologyCard title="Search Engines" year="1990s-Present" description="Google, Bing, and others organize and make information accessible worldwide." inventor="Larry Page, Sergey Brin, and others" />
                <TechnologyCard title="Cloud Computing" year="2006-Present" description="On-demand computing resources delivered over the internet (AWS, Azure, Google Cloud)." inventor="Amazon, Microsoft, Google" />
                <TechnologyCard title="Social Media" year="2004-Present" description="Facebook, Twitter, Instagram transformed global communication and connection." inventor="Mark Zuckerberg and others" />
                <TechnologyCard title="AI Image Generation" year="2022-Present" description="DALL-E, Midjourney, Stable Diffusion create images from text prompts. Revolutionizing digital art and design." inventor="OpenAI, Stability AI, Midjourney" />
                <TechnologyCard title="AI Video Generation" year="2023-Present" description="Sora, Runway, Pika create videos from text. Text-to-video AI transforming content creation." inventor="OpenAI, Runway ML, Pika Labs" />
                <TechnologyCard title="Google Gemini AI" year="2023-Present" description="Multimodal AI model processing text, images, video, audio. Competes with GPT-4, powers Google products." inventor="Google DeepMind" />
                <TechnologyCard title="ChatGPT & LLMs" year="2022-Present" description="Large language models revolutionize writing, coding, analysis. ChatGPT, Claude, Gemini assist billions of users." inventor="OpenAI, Anthropic, Google" />
            </Grid>
            <YouTubeEmbed videoId="d4EgbgTm0Bg" title="The History of Information Technology" />
            <Timeline events={timelineEvents} title="Information Technology Timeline" />
            <AnimatePresence>
                {albumOpen && <PhotoAlbum isOpen={albumOpen} onClose={() => setAlbumOpen(false)} title="Information Technology" photos={photos} />}
            </AnimatePresence>
            <AnimatePresence>
                {carouselOpen && <ImageCarousel isOpen={carouselOpen} onClose={() => setCarouselOpen(false)} title="IT Evolution" images={carouselImages} />}
            </AnimatePresence>
        </PageContainer>
    );
};

export default InformationTechnology;
