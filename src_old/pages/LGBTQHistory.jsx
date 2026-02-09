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

const LGBTQHistory = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1560800452-f2d475982b96?w=800', title: 'Pride Parade', description: 'Annual Pride celebrations commemorating LGBTQ+ rights and visibility' },
        { url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800', title: 'Rainbow Flag', description: 'Symbol of LGBTQ+ pride designed by Gilbert Baker in 1978' },
        { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', title: 'Marriage Equality', description: 'Celebration of marriage equality victories worldwide' },
        { url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800', title: 'Community Unity', description: 'LGBTQ+ community gathering in solidarity and celebration' },
        { url: 'https://images.unsplash.com/photo-1522543558187-768b6df7c25c?w=800', title: 'Activism and Protest', description: 'Demonstrations for equal rights and protections' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800', title: 'Diverse Voices', description: 'Celebrating the diversity within the LGBTQ+ community' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200', title: 'Stonewall Riots 1969', description: 'The uprising that launched the modern LGBTQ+ rights movement' },
        { url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200', title: 'Harvey Milk', description: 'First openly gay elected official in California, assassinated 1978' },
        { url: 'https://images.unsplash.com/photo-1603522488066-c11c5f0ad60b?w=1200', title: 'AIDS Crisis Response', description: 'ACT UP and activists fighting for treatment and awareness in the 1980s-90s' },
        { url: 'https://images.unsplash.com/photo-1484876065684-b683cf17d276?w=1200', title: 'Don\'t Ask Don\'t Tell Repeal', description: 'Military service equality achieved in 2011' },
        { url: 'https://images.unsplash.com/photo-1513279922550-d53f79223cde?w=1200', title: 'Marriage Equality 2015', description: 'Supreme Court ruling legalized same-sex marriage nationwide' }
    ];

    const timelineEvents = [
        { year: '1924', title: 'Society for Human Rights', description: 'First documented gay rights organization in the US, founded in Chicago by Henry Gerber. Disbanded after police raids.' },
        { year: '1950s', title: 'Homophile Movement', description: 'Early organizations like Mattachine Society and Daughters of Bilitis advocated for acceptance and rights.' },
        { year: '1969', title: 'Stonewall Riots', description: 'June 28 uprising at Stonewall Inn in NYC sparked modern LGBTQ+ rights movement. First Pride marches held 1970.' },
        { year: '1973', title: 'Declassified as Mental Illness', description: 'American Psychiatric Association removed homosexuality from mental disorders list. Major medical milestone.' },
        { year: '1981', title: 'AIDS Crisis Begins', description: 'First cases reported. Epidemic killed 700,000+ Americans. ACT UP activism pushed for research and treatment.' },
        { year: '2003', title: 'Lawrence v. Texas', description: 'Supreme Court struck down sodomy laws. Criminalization of same-sex relationships ended nationwide.' },
        { year: '2015', title: 'Marriage Equality', description: 'Obergefell v. Hodges legalized same-sex marriage in all 50 states. Historic victory for equal rights.' },
        { year: 'Present', title: 'Ongoing Progress', description: 'Advances in transgender rights, workplace protections, adoption equality. Continued advocacy for full equality.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="LGBTQ+ History"
                description="Explore the history of the LGBTQ+ rights movement from Stonewall to marriage equality and beyond"
                keywords="LGBTQ history, gay rights, Stonewall, pride, marriage equality, civil rights"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>LGBTQ+ History</Title>
                <Subtitle>From the Stonewall uprising to marriage equality—the ongoing fight for LGBTQ+ rights and dignity.</Subtitle>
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
                    title="Stonewall Uprising"
                    year="June 28, 1969"
                    description="NYPD raid on Stonewall Inn sparked 6 days of protests. Marsha P. Johnson, Sylvia Rivera, and others fought back. Birth of modern LGBTQ+ rights movement. First Christopher Street Liberation Day (Pride) held June 1970."
                    inventor="LGBTQ+ Activists"
                />
                <TechnologyCard
                    title="Harvey Milk's Legacy"
                    year="1977-1978"
                    description="First openly gay elected official in California. San Francisco Supervisor championed gay rights ordinances. Assassinated Nov 27, 1978 by Dan White. Inspired generations of LGBTQ+ politicians."
                    inventor="Harvey Milk"
                />
                <TechnologyCard
                    title="AIDS Activism"
                    year="1980s-1990s"
                    description="ACT UP (AIDS Coalition to Unleash Power) demanded research, treatment, and compassion. Silence=Death campaign. Fought stigma and government inaction. Eventually secured life-saving medications."
                    inventor="ACT UP & Activists"
                />
                <TechnologyCard
                    title="Marriage Equality Victory"
                    year="2015"
                    description="Obergefell v. Hodges Supreme Court decision legalized same-sex marriage nationwide. Culmination of decades of advocacy. Jim Obergefell's case after partner's death. 14th Amendment equal protection."
                    inventor="Equality Advocates"
                />
                <TechnologyCard
                    title="Transgender Rights Movement"
                    year="2010s-Present"
                    description="Increased visibility and advocacy for trans rights. Healthcare access, legal recognition, anti-discrimination protections. Ongoing battles over bathroom bills, sports participation, and healthcare bans."
                    inventor="Trans Activists"
                />
            </Grid>

            <YouTubeEmbed
                videoId="Q1D65SxzojI"
                title="LGBTQ+ History"
            />

            <Timeline events={timelineEvents} title="LGBTQ+ Rights Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="LGBTQ+ History"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="LGBTQ+ History"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default LGBTQHistory;
