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

const InjuryAccident = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800', title: 'Courtroom', description: 'Justice system in action' },
        { url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800', title: 'Car Accident', description: 'Personal injury cases often involve vehicles' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Legal Contracts', description: 'Financial documents and agreements' },
        { url: 'https://images.unsplash.com/photo-1555374018-13a8994ab246?w=800', title: 'Gavel', description: 'Symbol of judicial authority' },
        { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800', title: 'Medical Records', description: 'Crucial for malpractice and injury claims' },
        { url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800', title: 'Justice Scale', description: 'Balancing rights and responsibilities' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=1200', title: 'Civil Litigation', description: 'Resolving disputes between individuals and organizations' },
        { url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200', title: 'Accident Scene', description: 'Evidence gathering is key in injury law' },
        { url: 'https://images.unsplash.com/photo-1589578527966-fd71056f82dd?w=1200', title: 'Bankruptcy', description: 'Financial relief under federal law' },
        { url: 'https://images.unsplash.com/photo-1521791136064-7985c2d11b99?w=1200', title: 'Criminal Defense', description: 'Protecting the rights of the accused' },
        { url: 'https://images.unsplash.com/photo-1453945619913-79ec89a82c51?w=1200', title: 'Settlement', description: 'Negotiating fair compensation' }
    ];

    const timelineEvents = [
        { year: '1908', title: 'FELA Enacted', description: 'Federal Employers Liability Act protects railroad workers.' },
        { year: '1932', title: 'Donoghue v Stevenson', description: 'Established the modern concept of negligence in tort law.' },
        { year: '1963', title: 'Gideon v. Wainwright', description: 'Supreme Court rules states must provide counsel in criminal cases.' },
        { year: '1978', title: 'Bankruptcy Reform Act', description: 'Modernized US bankruptcy laws (Chapter 7, 11, 13).' },
        { year: '1990s', title: 'Mass Torts Era', description: 'Rise of major class actions against tobacco and asbestos industries.' },
        { year: 'Present', title: 'Digital Evidence', description: 'Role of dashcams, smartphones, and E-discovery in modern law.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Injury, Accident, Financial & Criminal Law"
                description="Comprehensive guide to personal injury, financial law, and criminal defense attorneys."
                keywords="personal injury, car accident, medical malpractice, bankruptcy, criminal defense, lawyer"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Injury, Accident, Financial & Criminal Law</Title>
                <Subtitle>Protecting your rights and future through expert legal representation in civil and criminal matters.</Subtitle>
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
                    title="Personal Injury"
                    year="Civil Law"
                    description="Compensation for injuries caused by negligence (e.g., car crashes, slip and falls)."
                    inventor="Tort Law"
                />
                <TechnologyCard
                    title="Medical Malpractice"
                    year="Healthcare Law"
                    description="Legal action against medical professionals for substandard care causing harm."
                    inventor="Standard of Care"
                />
                <TechnologyCard
                    title="Bankruptcy"
                    year="Federal Law"
                    description="Legal processes (Chapter 7, 11, 13) to help individuals and businesses pay debts."
                    inventor="US Code"
                />
                <TechnologyCard
                    title="Criminal Defense"
                    year="Criminal Law"
                    description="Defense against government prosecution for acts classified as crimes."
                    inventor="Bill of Rights"
                />
                <TechnologyCard
                    title="Workers' Comp"
                    year="Employment"
                    description="Insurance providing wage replacement and medical benefits to employees injured on the job."
                    inventor="Labor Law"
                />
            </Grid>

            <YouTubeEmbed
                videoId="oOOzyVjqe6A"
                title="Injury & Accident"
            />

            <Timeline events={timelineEvents} title="Legal Milestones" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Legal & Justice"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Legal & Justice"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default InjuryAccident;
