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

const CPA = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800', title: 'Ledgers', description: 'Ancient accounting tools' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Modern CPA', description: 'Strategic business advisory' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', title: 'Auditing', description: 'Ensuring financial accuracy' },
        { url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800', title: 'Luca Pacioli', description: 'Father of Accounting' },
        { url: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=800', title: 'Technology', description: 'AI and Cloud Computing in Accounting' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', title: 'Global Finance', description: 'International Standards (IFRS)' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200', title: 'Strategic Advisory', description: 'CPAs as trusted business advisors' },
        { url: 'https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=1200', title: 'Technology in Accounting', description: 'Using AI and data analytics' },
        { url: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=1200', title: 'Tax Planning', description: 'Minimizing liability legally' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'Corporate Finance', description: 'Managing company assets' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200', title: 'Investment Management', description: 'Wealth preservation and growth' }
    ];

    const timelineEvents = [
        { year: '3000 BC', title: 'Ancient Origins', description: 'Early accounting records on clay tablets in Mesopotamia.' },
        { year: '1494', title: 'Luca Pacioli', description: 'Publishes "Summa de Arithmetica", codifying double-entry bookkeeping.' },
        { year: '1854', title: 'Chartered Accountants', description: 'Queen Victoria grants royal charter to accountants in Scotland.' },
        { year: '1887', title: 'AAPA Founded', description: 'American Association of Public Accountants (now AICPA) established.' },
        { year: '1896', title: 'First CPA Law', description: 'New York passes the first law creating the title of Certified Public Accountant.' },
        { year: '1913', title: 'Federal Income Tax', description: '16th Amendment ratified, creating high demand for accountants.' },
        { year: '1933', title: 'Securities Acts', description: 'Post-Depression regulations requiring independent audits for public companies.' },
        { year: '1973', title: 'FASB Created', description: 'Financial Accounting Standards Board established to set US accounting standards.' },
        { year: '2002', title: 'Sarbanes-Oxley', description: 'Major reform to combat corporate fraud and restore investor confidence.' },
        { year: 'Present', title: 'Digital Evolution', description: 'Shift to cloud computing, AI, and data analytics in the profession.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="History of the CPA Profession"
                description="Explore the evolution of the accounting profession from ancient times to the modern CPA."
                keywords="CPA history, accounting history, Luca Pacioli, AICPA, accounting timeline"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>History of the CPA Profession</Title>
                <Subtitle>From Ancient Ledgers to Modern Strategic Advisors: The Journey of the Certified Public Accountant.</Subtitle>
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
                    title="Luca Pacioli"
                    year="1494"
                    description="The 'Father of Accounting' who published the first description of the double-entry system used by Venetian merchants."
                    inventor="Friar & MathMate"
                />
                <TechnologyCard
                    title="Industrial Revolution"
                    year="1760-1840"
                    description="Rapid industrialization created the need for advanced cost accounting and professional external audits."
                    inventor="Economic Shift"
                />
                <TechnologyCard
                    title="AICPA"
                    year="1887"
                    description="Foundation of the American Institute of Certified Public Accountants, setting ethical and professional standards."
                    inventor="Professional Body"
                />
                <TechnologyCard
                    title="The Great Depression"
                    year="1929"
                    description="Led to the Securities Acts of 1933/1934, mandating independent audits for public companies, cementing the CPA's role."
                    inventor="Regulatory Change"
                />
                <TechnologyCard
                    title="Sarbanes-Oxley"
                    year="2002"
                    description="Sweeping legislation in response to major corporate accounting scandals, reshaping audit and financial compliance."
                    inventor="US Congress"
                />
            </Grid>

            <YouTubeEmbed
                videoId="HI4QxIHq73A"
                title="History of Accounting"
            />

            <Timeline events={timelineEvents} title="Accounting Evolution" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="CPA History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="CPA History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default CPA;
