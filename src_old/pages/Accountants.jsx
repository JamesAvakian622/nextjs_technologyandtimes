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

const Accountants = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800', title: 'Ledgers', description: 'Traditional bookkeeping' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Office of the Past', description: 'Early 20th century accounting office' },
        { url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800', title: 'Tax Code', description: 'Complexity of US tax laws' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Wall Street', description: 'Financial markets' },
        { url: 'https://images.unsplash.com/photo-1664575602276-acd073f104c1?w=800', title: 'Modern Audit', description: 'Digital verification' },
        { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', title: 'Federal Reserve', description: 'Central banking system' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200', title: 'US Treasury', description: 'Managing national finances' },
        { url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200', title: 'Corporate America', description: 'Accounting as the language of business' },
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200', title: 'Regulatory Bodies', description: 'SEC, FASB, and AICPA' },
        { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200', title: 'Data Analytics', description: 'The future of auditing' },
        { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200', title: 'Financial Statements', description: 'Balance sheets and income statements' }
    ];

    const timelineEvents = [
        { year: '1789', title: 'US Treasury Dept', description: 'Established to manage government revenue.' },
        { year: '1887', title: 'AAPA Formed', description: 'The American Association of Public Accountants (precursor to AICPA) is founded.' },
        { year: '1896', title: 'First CPA Law', description: 'New York becomes the first state to pass a law regulating the title of Certified Public Accountant.' },
        { year: '1913', title: 'Income Tax', description: '16th Amendment introduces federal income tax, creating massive demand for accountants.' },
        { year: '1934', title: 'SEC Established', description: 'Securities and Exchange Commission created to regulate markets and enforce reporting.' },
        { year: '1973', title: 'FASB Created', description: 'Financial Accounting Standards Board takes over setting GAAP.' },
        { year: '2002', title: 'Sarbanes-Oxley', description: 'Major reform following Enron/WorldCom scandals to strictly regulate auditors.' },
        { year: 'Present', title: 'AI & Automation', description: 'Technology transforms routine bookkeeping, shifting focus to advisory.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="History of Accounting in America"
                description="The evolution of the accounting profession in the United States, from the first CPA law to modern standards."
                keywords="accounting history, American accountants, CPA history, SEC, FASB, AICPA"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>History of Accounting in America</Title>
                <Subtitle>From the railroads of the 19th century to the digital age: How accountants built the framework of American business.</Subtitle>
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
                    title="The Railroads"
                    year="1800s"
                    description="The first major industry to require complex cost accounting and depreciation schedules."
                    inventor="Industry Growth"
                />
                <TechnologyCard
                    title="AICPA"
                    year="1887"
                    description="The national professional organization for CPAs in the United States."
                    inventor="Professional Standards"
                />
                <TechnologyCard
                    title="Income Tax"
                    year="1913"
                    description="Implementation of the 16th Amendment transformed accounting into a necessity for every business."
                    inventor="US Constitution"
                />
                <TechnologyCard
                    title="The Big 4"
                    year="20th Century"
                    description="Consolidation of public accounting firms into four massive global networks (Deloitte, PwC, EY, KPMG)."
                    inventor="Global Business"
                />
                <TechnologyCard
                    title="GAAP"
                    year="Standards"
                    description="Generally Accepted Accounting Principles: the gold standard for US financial reporting."
                    inventor="FASB"
                />
            </Grid>

            <YouTubeEmbed
                videoId="yYX4bvQSqbo?start=298"
                title="Brief History of Accounting"
            />

            <Timeline events={timelineEvents} title="American Accounting Milestones" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Accounting in America"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Accounting in America"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default Accountants;
