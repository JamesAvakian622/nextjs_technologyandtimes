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

const SexualRevolution = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800', title: '1960s Counterculture', description: 'The era that challenged traditional social norms' },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800', title: 'Women\'s Liberation', description: 'Fighting for reproductive rights and equality' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800', title: 'Social Change', description: 'Transforming attitudes about relationships and identity' },
        { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', title: 'Love and Freedom', description: 'New perspectives on intimacy and personal choice' },
        { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800', title: 'Cultural Revolution', description: 'Music, art, and media reflecting changing values' },
        { url: 'https://images.unsplash.com/photo-1522543558187-768b6df7c25c?w=800', title: 'Activism and Protest', description: 'Marches for bodily autonomy and rights' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200', title: 'The Pill 1960', description: 'FDA approval of birth control pill transformed reproductive freedom' },
        { url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1200', title: 'Women\'s Liberation Movement', description: 'Feminists challenged patriarchy and demanded equality' },
        { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200', title: 'Free Love Era', description: 'Counterculture questioned traditional marriage and monogamy' },
        { url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200', title: 'Roe v. Wade 1973', description: 'Supreme Court ruling on reproductive rights' },
        { url: 'https://images.unsplash.com/photo-1522543558187-768b6df7c25c?w=1200', title: 'Ongoing Debates', description: 'Reproductive rights and sexual freedom remain contested' }
    ];

    const timelineEvents = [
        { year: '1948', title: 'Kinsey Reports', description: 'Alfred Kinsey publishes "Sexual Behavior in the Human Male." Revolutionary research reveals diversity of human sexuality. Challenges assumptions.' },
        { year: '1953', title: 'Playboy Founded', description: 'Hugh Hefner launches Playboy magazine. Marilyn Monroe on first cover. Mainstreams discussion of sexuality in media.' },
        { year: '1960', title: 'Birth Control Pill', description: 'FDA approves Enovid, first oral contraceptive. Women gain control over reproduction. Separates sex from procreation.' },
        { year: '1962', title: 'Helen Gurley Brown', description: '"Sex and the Single Girl" encourages women\'s sexual autonomy. Later transforms Cosmopolitan magazine.' },
        { year: '1963', title: 'The Feminine Mystique', description: 'Betty Friedan\'s book sparks second-wave feminism. Questions women\'s limited roles. Ignites women\'s movement.' },
        { year: '1965', title: 'Griswold v. Connecticut', description: 'Supreme Court strikes down ban on contraceptives for married couples. Establishes right to privacy.' },
        { year: '1966', title: 'NOW Founded', description: 'National Organization for Women formed. Betty Friedan first president. Fights for women\'s equality in all spheres.' },
        { year: '1969', title: 'Stonewall Riots', description: 'LGBTQ+ uprising in NYC launches gay rights movement. Pride marches begin. Sexual liberation expands to include all identities.' },
        { year: '1972', title: 'Title IX Passed', description: 'Prohibits sex discrimination in education. Opens athletics and academics to women. Landmark equality legislation.' },
        { year: '1973', title: 'Roe v. Wade', description: 'Supreme Court legalizes abortion nationwide. Peak of reproductive rights. Remains controversial and contested.' },
        { year: '1981', title: 'AIDS Crisis Begins', description: 'HIV/AIDS epidemic changes sexual behavior. Safe sex campaigns. Activism for research and treatment. Tragedy and resilience.' },
        { year: 'Present', title: 'Ongoing Debates', description: 'Reproductive rights contested. #MeToo movement addresses harassment. Consent education. Sexuality remains political battlefield.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Sexual Revolution"
                description="Explore the sexual revolution of the 1960s-70s and its lasting impact on society"
                keywords="sexual revolution, women's liberation, birth control, feminism, reproductive rights, 1960s"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Sexual Revolution</Title>
                <Subtitle>The social movement that transformed attitudes toward sexuality, gender roles, and reproductive rights.</Subtitle>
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
                    title="The Birth Control Pill"
                    year="1960"
                    description="FDA approval of oral contraceptives gave women unprecedented control over reproduction. By 1965, 6 million American women used the pill. Separated sex from procreation, enabling career planning."
                    inventor="Gregory Pincus & Team"
                />
                <TechnologyCard
                    title="Women's Liberation"
                    year="1963-1980s"
                    description="Second-wave feminism fought for equality in workplace, politics, and bedroom. Betty Friedan, Gloria Steinem led movement. Challenged patriarchy and traditional gender roles."
                    inventor="Feminist Activists"
                />
                <TechnologyCard
                    title="Free Love Movement"
                    year="1960s-1970s"
                    description="Counterculture rejected traditional marriage and monogamy. Communes, open relationships explored. Sexual expression seen as personal freedom. Challenging Victorian-era morality."
                    inventor="Counterculture"
                />
                <TechnologyCard
                    title="Reproductive Rights"
                    year="1965-1973"
                    description="Griswold v. Connecticut (1965) protected contraception. Roe v. Wade (1973) legalized abortion. Bodily autonomy became constitutional right. Remains politically contested today."
                    inventor="Supreme Court"
                />
                <TechnologyCard
                    title="LGBTQ+ Liberation"
                    year="1969-Present"
                    description="Stonewall riots sparked gay rights movement. Sexual liberation extended to all orientations and identities. Pride, visibility, and legal rights expanded. Intersects with broader sexual freedom."
                    inventor="LGBTQ+ Activists"
                />
            </Grid>

            <YouTubeEmbed
                videoId="flrgmUCsj_E"
                title="Sexual Revolution"
            />

            <Timeline events={timelineEvents} title="Sexual Revolution Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Sexual Revolution"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Sexual Revolution"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default SexualRevolution;
