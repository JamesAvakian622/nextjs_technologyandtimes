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

const Medicine = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800', title: 'Doctor', description: 'Medical professional' },
        { url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800', title: 'Vaccine', description: 'Immunization syringe' },
        { url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800', title: 'Hospital', description: 'Healthcare facility' },
        { url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800', title: 'X-Ray', description: 'Medical imaging' },
        { url: 'https://images.pexels.com/photos/263337/pexels-photo-263337.jpeg', title: 'Surgery', description: 'Operating room' },
        { url: 'https://media.istockphoto.com/id/1297146235/photo/blue-chromosome-dna-and-gradually-glowing-flicker-light-matter-chemical-when-camera-moving.jpg?b=1&s=612x612&w=0&k=20&c=xaYt6GscVajOOnM0cWKu32vMBQ41WsWiCuOWMeioVC8=', title: 'DNA', description: 'Genetic research' },
        { url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800', title: 'Pills', description: 'Medication' },
        { url: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg', title: 'Nurse', description: 'Patient care' },
        { url: 'https://images.pexels.com/photos/13176356/pexels-photo-13176356.jpeg', title: 'MRI Scanner', description: 'Advanced imaging' },
        { url: 'https://images.pexels.com/photos/5726789/pexels-photo-5726789.jpeg', title: 'Laboratory', description: 'Medical research lab' },
        { url: 'https://images.unsplash.com/photo-1581093458791-9f3c3250a8b0?w=800', title: 'Stethoscope', description: 'Doctor equipment' },
        { url: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=800', title: 'Surgery Team', description: 'Medical procedure' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200', title: 'Doctors Surgury', description: '1700s first surgury' },
        { url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=1200', title: 'X-Ray Discovery', description: '1895 - Wilhelm Röntgen discovers X-rays' },
        { url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200', title: 'Antibiotics', description: '1928 - Alexander Fleming discovers penicillin' },

        { url: 'https://i0.wp.com/museumofhealthcare.blog/wp-content/uploads/2024/04/Organ-donation-Blog-Instagram-Post.png?fit=1080%2C1080&ssl=1', title: 'First Organ Transplant', description: '1954 - First successful kidney transplant in U.S.' },

        { url: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1200', title: 'Medical Imaging', description: '1970s-80s - CT and MRI revolutionize diagnosis' },
        { url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200', title: 'Organ Transplants', description: '1954+ - Life-saving surgical procedures' },
        { url: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200', title: 'Human Genome', description: '2003 - DNA fully mapped for medicine' },
        { url: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200', title: 'mRNA Vaccines', description: '2020 - COVID-19 vaccines developed rapidly' },
        { url: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1200', title: 'AI Healthcare', description: 'Present - Machine learning assists diagnosis' },
        { url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200', title: 'Doctors Surgury', description: 'Present Day Hospital' }



    ];

    const timelineEvents = [
        { year: '1796', title: 'First Vaccine', description: 'Edward Jenner develops smallpox vaccine.', videoURL: 'https://www.youtube.com/watch?v=rbmAtnC2Y9A' },
        { year: '1928', title: 'Penicillin', description: 'Fleming discovers antibiotics.', videoURL: 'https://www.youtube.com/watch?v=h9p6H0tU06U' },
        { year: '1918-1920', title: 'Spanish Flu', description: '50-100 million deaths worldwide.', videoURL: 'https://www.youtube.com/watch?v=3x1aLAw_xkY' },
        { year: '1954', title: 'Organ Transplants', description: 'First successful kidney transplant.', videoURL: 'https://www.youtube.com/watch?v=vV9_FmIeTsc' },
        { year: '2003', title: 'Human Genome', description: 'DNA fully mapped.', videoURL: 'https://www.youtube.com/watch?v=uXdzuz5Q-hs' },
        { year: '2020', title: 'mRNA Vaccines', description: 'COVID-19 vaccines developed rapidly.', videoURL: 'https://www.youtube.com/watch?v=mvA9gs5gxNY' }
    ];

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Medicine & Healthcare Technology',
        description: 'Explore medical technology evolution from vaccines to CRISPR and AI-powered healthcare',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'MedicalProcedure', name: 'Vaccination' },
            { '@type': 'MedicalProcedure', name: 'Organ Transplant' },
            { '@type': 'MedicalDevice', name: 'MRI Scanner' },
            { '@type': 'Drug', name: 'Penicillin' }
        ]
    };

    return (
        <PageContainer>
            <SEO
                title="Medicine & Healthcare Technology"
                description="Explore medical technology from vaccines to CRISPR and AI healthcare"
                keywords="medicine, vaccines, healthcare, CRISPR, medical technology"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Medicine & Healthcare Technology</Title>
                <Subtitle>From the first vaccine to CRISPR gene editing and AI diagnostics, medical technology has saved billions of lives.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Vaccines" year="1796-Present" description="From smallpox to COVID-19, saving countless lives." inventor="Edward Jenner" videoURL="https://www.youtube.com/watch?v=rbmAtnC2Y9A" />
                <TechnologyCard title="Antibiotics" year="1928" description="Penicillin revolutionized bacterial infection treatment." inventor="Alexander Fleming" videoURL="https://www.youtube.com/watch?v=h9p6H0tU06U" />
                <TechnologyCard title="X-Ray & Imaging" year="1895+" description="X-rays, MRI, CT scans enable non-invasive diagnosis." inventor="Wilhelm Röntgen" videoURL="https://www.youtube.com/watch?v=1uTf3Lp7rS0" />
                <TechnologyCard title="Organ Transplants" year="1954+" description="Life-saving surgical procedures." inventor="Joseph Murray" videoURL="https://www.youtube.com/watch?v=vV9_FmIeTsc" />
                <TechnologyCard title="DNA Sequencing" year="1977-2003" description="Human Genome Project enables personalized medicine." inventor="HGP Team" videoURL="https://www.youtube.com/watch?v=uXdzuz5Q-hs" />
                <TechnologyCard title="CRISPR" year="2012" description="Precise gene editing for genetic diseases." inventor="Doudna & Charpentier" videoURL="https://www.youtube.com/watch?v=2pp17E4E-O8" />
                <TechnologyCard title="mRNA Vaccines" year="2020" description="Rapid COVID-19 vaccine development." inventor="BioNTech, Moderna" videoURL="https://www.youtube.com/watch?v=mvA9gs5gxNY" />
                <TechnologyCard title="AI Healthcare" year="2020s" description="Machine learning assists diagnosis and treatment." inventor="Various" videoURL="https://www.youtube.com/watch?v=YH3bGPJnhvc" />
            </Grid>

            <YouTubeEmbed videoId="YH3bGPJnhvc" title="The History of Medicine" />
            <Timeline events={timelineEvents} title="Medical Technology Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Medicine & Healthcare" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Medicine & Healthcare" images={carouselImages} />
        </PageContainer>
    );
};

export default Medicine;
