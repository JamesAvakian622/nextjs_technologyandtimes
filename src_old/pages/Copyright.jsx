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

const Copyright = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800', title: 'Copyright Symbol', description: 'Universal symbol of protection ©' },
        { url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800', title: 'Literature', description: 'Books and written works' },
        { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800', title: 'Music Recording', description: 'Sound recordings and compositions' },
        { url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=800', title: 'Fim & Video', description: 'Motion pictures and audiovisual works' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Software', description: 'Computer programs and code' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Library of Congress', description: 'Home of the US Copyright Office' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200', title: 'Authorship', description: 'Protection for original works of authorship fixed in a tangible medium' },
        { url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200', title: 'Creative Works', description: 'Literary, musical, dramatic, and artistic works' },
        { url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200', title: 'Digital Rights', description: 'Protecting content in the age of the internet' },
        { url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=1200', title: 'Exclusive Rights', description: 'Right to reproduce, distribute, perform, and display' },
        { url: 'https://images.unsplash.com/photo-1535498730771-e735b998cd36?w=1200', title: 'Public Domain', description: 'Works whose copyright has expired or never existed' }
    ];

    const timelineEvents = [
        { year: '1790', title: 'Copyright Act of 1790', description: 'First federal copyright law in the US, protecting books, maps, and charts for 14 years.' },
        { year: '1831', title: 'First Revision', description: 'Extended initial term to 28 years and added musical compositions.' },
        { year: '1870', title: 'Library of Congress', description: 'Copyright activities centralized in the Library of Congress.' },
        { year: '1909', title: 'Copyright Act of 1909', description: 'Broadened scope to include all "writings of an author" and extended renewal term.' },
        { year: '1976', title: 'Copyright Act of 1976', description: 'Major revision establishing the current framework: protection begins at creation, term is life + 50 years (now 70).' },
        { year: '1989', title: 'Berne Convention', description: 'US joins international treaty, removing requirement for copyright notice.' },
        { year: '1998', title: 'DMCA', description: 'Digital Millennium Copyright Act addresses copyright in the digital age.' },
        { year: 'Present', title: 'Modern Era', description: 'Focus on streaming, digital distribution, and AI-generated content.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Copyright Protection & History"
                description="Understand the history of US copyright law, how to file for protection, and what rights it grants to creators."
                keywords="copyright, filing, history, intellectual property, DMCA, library of congress"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Copyright Protection & History</Title>
                <Subtitle>Safeguarding creativity: From the Statute of Anne to the Digital Millennium Copyright Act.</Subtitle>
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
                    title="What is Copyright?"
                    year="Definition"
                    description="A form of protection for 'original works of authorship' fixed in a tangible medium of expression."
                    inventor="US Constitution"
                />
                <TechnologyCard
                    title="Automatic Protection"
                    year="Mechanism"
                    description="Copyright exists from the moment the work is created and fixed. Registration is voluntary but recommended."
                    inventor="1976 Act"
                />
                <TechnologyCard
                    title="Registration Benefits"
                    year="Filing"
                    description="Standard filing fee ~$35-$55. Required to file a lawsuit, allows for statutory damages and attorney fees."
                    inventor="US Copyright Office"
                />
                <TechnologyCard
                    title="Fair Use"
                    year="Doctrine"
                    description="Allows limited use of copyrighted material without permission for purposes like criticism, news, and education."
                    inventor="Common Law"
                />
                <TechnologyCard
                    title="Public Domain"
                    year="Status"
                    description="Works not protected by copyright (e.g., expired term, federal gov works) are free for public use."
                    inventor="Public Rights"
                />
            </Grid>

            <YouTubeEmbed
                videoId="lM0U0i2TNkQ"
                title="What is Copyright?"
            />

            <Timeline events={timelineEvents} title="Copyright Evolution" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Copyright Visuals"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Creative Rights"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Copyright;
