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
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const SectionTitle = styled.h2`
    font-size: 1.5rem;
    margin: 2rem 0 1rem;
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

const AttorneyCard = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    transition: all 0.3s;
    box-shadow: ${({ theme }) => theme.shadows.sm};
    border-left: 4px solid ${({ theme }) => theme.colors.primary};
    
    &:hover {
        transform: translateY(-4px);
        box-shadow: ${({ theme }) => theme.shadows.lg};
    }
`;

const AttorneyIcon = styled.span`
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
`;

const AttorneyType = styled.h3`
    font-size: 1.2rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
`;

const AttorneyDesc = styled.p`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: 0.5rem;
    line-height: 1.5;
`;

const AttorneyExamples = styled.p`
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.primary};
    font-style: italic;
`;

const AttorneyTypes = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800', title: 'Law Office', description: 'Professional legal services' },
        { url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800', title: 'Courthouse', description: 'Justice system' },
        { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800', title: 'Attorney', description: 'Legal professional' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', title: 'Legal Documents', description: 'Contracts and agreements' },
        { url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800', title: 'Law Library', description: 'Legal research' },
        { url: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?w=800', title: 'Gavel', description: 'Symbol of justice' },
        { url: 'https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=800', title: 'Scales of Justice', description: 'Fairness and law' },
        { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800', title: 'Legal Consultation', description: 'Client meeting' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200', title: 'Legal Expertise', description: 'Attorneys specialize the same way doctors do' },
        { url: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1200', title: 'Justice System', description: 'Courts handle civil and criminal matters' },
        { url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200', title: 'Legal Research', description: 'Law is complex and ever-changing' },
        { url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200', title: 'Contracts & Documents', description: 'Legal agreements protect your interests' }
    ];

    const timelineEvents = [
        { year: '1215', title: 'Magna Carta', description: 'Foundation of modern legal rights.' },
        { year: '1787', title: 'US Constitution', description: 'Establishes American legal framework.' },
        { year: '1868', title: '14th Amendment', description: 'Equal protection under the law.' },
        { year: '1963', title: 'Gideon v. Wainwright', description: 'Right to an attorney established.' },
        { year: '1966', title: 'Miranda Rights', description: 'Right to remain silent codified.' },
        { year: 'Present', title: 'Modern Practice', description: 'Specialized legal practice areas.' }
    ];

    const attorneyTypes = [
        { icon: '🏛️', type: 'Criminal Law Attorneys', desc: 'Defend people accused of crimes. Handle misdemeanors, felonies, and federal cases.', examples: 'DUI lawyers, violent crime defense, white-collar crime defense' },
        { icon: '🧑‍💼', type: 'Business / Corporate Attorneys', desc: 'Form companies, draft contracts, handle mergers. Advise on compliance and corporate governance.', examples: 'Startups, M&A, corporate structure' },
        { icon: '🏠', type: 'Real Estate Attorneys', desc: 'Handle property sales, leases, zoning, and land disputes.', examples: 'Home purchases, commercial leases, title issues' },
        { icon: '💼', type: 'Employment Attorneys', desc: 'Represent employees or employers. Handle discrimination, wrongful termination, wage disputes.', examples: 'Harassment cases, labor law, employee contracts' },
        { icon: '❤️', type: 'Family Law Attorneys', desc: 'Handle divorce, custody, adoption, and child support matters.', examples: 'Prenuptial agreements, visitation rights, alimony' },
        { icon: '🧾', type: 'Estate Planning Attorneys', desc: 'Wills, trusts, probate, and asset protection.', examples: 'Living trusts, power of attorney, inheritance' },
        { icon: '🚗', type: 'Personal Injury Attorneys', desc: 'Car accidents, medical malpractice, slip-and-fall. Usually work on contingency.', examples: 'Auto accidents, workplace injuries, product liability' },
        { icon: '🧠', type: 'Intellectual Property (IP) Attorneys', desc: 'Patents, trademarks, copyrights. Essential for inventors and creatives.', examples: 'Patent applications, trademark disputes, licensing' },
        { icon: '🧑‍⚖️', type: 'Civil Rights Attorneys', desc: 'Discrimination, police misconduct, constitutional rights.', examples: 'Voting rights, free speech, equal protection' },
        { icon: '🌍', type: 'Immigration Attorneys', desc: 'Visas, green cards, citizenship, deportation defense.', examples: 'Work visas, asylum cases, naturalization' },
        { icon: '💳', type: 'Bankruptcy Attorneys', desc: 'Chapter 7, 11, 13 filings. Help restructure debt.', examples: 'Personal bankruptcy, business reorganization' },
        { icon: '🏥', type: 'Health Care Attorneys', desc: 'Medical compliance, hospital regulations, insurance issues.', examples: 'HIPAA compliance, medical licensing, fraud defense' },
        { icon: '🧪', type: 'Environmental Attorneys', desc: 'Pollution, land use, regulatory compliance.', examples: 'EPA regulations, clean water act, environmental impact' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Types of Attorneys"
                description="Explore the major types of attorneys and legal specializations - from criminal defense to corporate law, family law to intellectual property"
                keywords="attorney types, lawyer specializations, criminal lawyer, corporate attorney, family law, estate planning, personal injury, IP attorney"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>⚖️ Major Types of Attorneys</Title>
                <Subtitle>Attorneys specialize the same way doctors do. Here are the most common categories, organized so you can quickly see what each one does.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <SectionTitle>⚖️ Attorney Specializations</SectionTitle>
            <Grid>
                {attorneyTypes.map((attorney) => (
                    <AttorneyCard key={attorney.type}>
                        <AttorneyIcon>{attorney.icon}</AttorneyIcon>
                        <AttorneyType>{attorney.type}</AttorneyType>
                        <AttorneyDesc>{attorney.desc}</AttorneyDesc>
                        <AttorneyExamples>Examples: {attorney.examples}</AttorneyExamples>
                    </AttorneyCard>
                ))}
            </Grid>

            <SectionTitle>📊 Quick Reference</SectionTitle>
            <Grid>
                <TechnologyCard title="Criminal Defense" year="Defense" description="Protects your rights when accused of crimes. Works to reduce charges or prove innocence." inventor="Right to Counsel" />
                <TechnologyCard title="Civil Litigation" year="Disputes" description="Handles lawsuits between parties over contracts, injuries, or property." inventor="Court System" />
                <TechnologyCard title="Transactional Law" year="Business" description="Drafts contracts, forms companies, handles deals without going to court." inventor="Business Practice" />
                <TechnologyCard title="Regulatory Law" year="Compliance" description="Navigates government regulations in healthcare, environment, finance." inventor="Federal/State Agencies" />
            </Grid>

            <YouTubeEmbed videoId="aYMyT0OACis" title="Attorney Types" />
            <Timeline events={timelineEvents} title="Legal History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Types of Attorneys" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Types of Attorneys" images={carouselImages} />
        </PageContainer>
    );
};

export default AttorneyTypes;
