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

const TransgenderHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=800', title: 'Trans Pride Flag', description: 'Light blue, pink, and white stripes representing the transgender community' },
        { url: 'https://images.unsplash.com/photo-1560800452-f2d475982b96?w=800', title: 'Pride Celebration', description: 'Transgender individuals celebrating at Pride events' },
        { url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800', title: 'Community Support', description: 'Trans community members supporting each other' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800', title: 'Visibility and Representation', description: 'Trans people living authentically and visibly' },
        { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', title: 'Rights Advocacy', description: 'Activists fighting for transgender rights and protections' },
        { url: 'https://images.unsplash.com/photo-1522543558187-768b6df7c25c?w=800', title: 'Healthcare Access', description: 'Demonstrating for accessible gender-affirming healthcare' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200', title: 'Stonewall Heroes', description: 'Marsha P. Johnson and Sylvia Rivera, trans activists at Stonewall' },
        { url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200', title: 'Trans Pride Movement', description: 'The transgender pride flag and growing visibility movement' },
        { url: 'https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=1200', title: 'Legal Recognition', description: 'Fighting for legal name changes and gender marker updates' },
        { url: 'https://images.unsplash.com/photo-1603522488066-c11c5f0ad60b?w=1200', title: 'Healthcare Rights', description: 'Advocacy for gender-affirming medical care and insurance coverage' },
        { url: 'https://images.unsplash.com/photo-1513279922550-d53f79223cde?w=1200', title: 'Modern Activism', description: 'Contemporary trans activists fighting discrimination and violence' }
    ];

    const timelineEvents = [
        { year: '1952', title: 'Christine Jorgensen', description: 'First widely publicized gender confirmation surgery. American ex-GI became international celebrity, bringing trans issues into mainstream.' },
        { year: '1969', title: 'Stonewall Uprising', description: 'Trans women Marsha P. Johnson and Sylvia Rivera were key figures in the Stonewall riots that launched LGBTQ+ rights movement.' },
        { year: '1970', title: 'STAR Founded', description: 'Street Transvestite Action Revolutionaries created by Johnson and Rivera to help homeless trans youth in NYC.' },
        { year: '1975', title: 'Minneapolis Ordinance', description: 'First US city to pass trans-inclusive civil rights protections. Model for future legislation nationwide.' },
        { year: '2013', title: 'DSM-5 Update', description: 'American Psychiatric Association replaced "Gender Identity Disorder" with "Gender Dysphoria," reducing stigma.' },
        { year: '2014', title: 'Medicare Coverage', description: 'Federal ban on Medicare coverage for gender-affirming surgery lifted. Major healthcare access victory.' },
        { year: '2016', title: 'Bathroom Access Battles', description: 'North Carolina HB2 "bathroom bill" sparked national debate. Corporate boycotts and federal guidance followed.' },
        { year: 'Present', title: 'Ongoing Struggles', description: 'Record trans visibility alongside record anti-trans legislation. Battles over sports, healthcare, and legal recognition continue.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Transgender History"
                description="Explore the history of transgender rights and visibility from early pioneers to modern activism"
                keywords="transgender history, trans rights, Marsha P. Johnson, Sylvia Rivera, gender identity, LGBTQ+"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Transgender History</Title>
                <Subtitle>The fight for recognition, dignity, and rights—from Stonewall heroes to modern activists.</Subtitle>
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
                    title="Marsha P. Johnson"
                    year="1945-1992"
                    description="Trans activist and Stonewall veteran. Co-founded STAR to help homeless trans youth. 'Pay It No Mind' became her motto. Found dead in Hudson River under suspicious circumstances 1992."
                    inventor="Trans Pioneer"
                />
                <TechnologyCard
                    title="Sylvia Rivera"
                    year="1951-2002"
                    description="Latina trans activist and Stonewall participant. Co-founded STAR with Marsha. Fought for trans inclusion in LGBTQ+ movement. Tireless advocate for most marginalized until her death."
                    inventor="Trans Pioneer"
                />
                <TechnologyCard
                    title="Christine Jorgensen"
                    year="1926-1989"
                    description="WWII veteran who became first widely known American to undergo gender confirmation surgery in Denmark 1952. Media sensation educated public about transgender identity. Entertainer and lecturer."
                    inventor="Trans Trailblazer"
                />
                <TechnologyCard
                    title="Healthcare Access Fight"
                    year="2010s-Present"
                    description="Battles over insurance coverage, Medicare/Medicaid, informed consent, youth access. 2014 Medicare ban lift. Ongoing fights against state-level healthcare bans and restrictions."
                    inventor="Trans Advocates"
                />
                <TechnologyCard
                    title="Legal Recognition"
                    year="Modern Era"
                    description="Name change processes, gender marker updates on IDs, birth certificates. State-by-state variations. Federal passport changes. Removal of surgery requirements in many jurisdictions."
                    inventor="Legal Activists"
                />
            </Grid>

            <YouTubeEmbed
                videoId="ejhrG0Ymthc"
                title="Transgender History"
            />

            <Timeline events={timelineEvents} title="Transgender Rights Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Transgender History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Transgender History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default TransgenderHistory;
