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

const VotingRights = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1541872703-74c14141511e?w=800', title: 'Suffragette', description: 'Women marching for vote' },
        { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800', title: 'Voting March', description: 'Civil rights march' },
        { url: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=800', title: 'Ballot Box', description: 'Democratic participation' },
        { url: 'https://images.unsplash.com/photo-1572471872712-e176995d1a5b?w=800', title: 'Registration', description: 'Voter sign-up' },
        { url: 'https://images.unsplash.com/photo-1577495508326-19d471338c48?w=800', title: 'Voting Booth', description: 'Modern democracy' },
        { url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800', title: 'Protests', description: 'Demanding rights' },
        { url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800', title: 'I Voted', description: 'Voting stickers' },
        { url: 'https://images.unsplash.com/photo-1494172961521-33799ddd43a5?w=800', title: 'Rally', description: 'Political gathering' },
        { url: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=800', title: 'Democracy', description: 'People voting' },
        { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800', title: 'Capitol', description: 'US Capitol building' },
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', title: 'Constitution', description: 'Founding document' },
        { url: 'https://images.unsplash.com/photo-1594136976553-38ab3d23a0a8?w=800', title: 'Flag', description: 'American democracy' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200', title: 'Founding Era', description: '1776 - Only white male property owners vote' },
        { url: 'https://images.unsplash.com/photo-1541872703-74c14141511e?w=1200', title: 'Suffragette Movement', description: '1848-1920 - Women fight for the vote' },
        { url: 'https://images.unsplash.com/photo-1586095997382-1a359bb9e912?w=1200', title: '19th Amendment', description: '1920 - Women gain right to vote' },
        { url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200', title: 'Civil Rights Era', description: '1955-1965 - Fighting discrimination' },
        { url: 'https://images.unsplash.com/photo-1615247644823-34002a857fb?w=1200', title: 'Voting Rights Act', description: '1965 - Federal protections enacted' },
        { url: 'https://images.unsplash.com/photo-1577495508326-19d471338c48?w=1200', title: '26th Amendment', description: '1971 - Voting age lowered to 18' },
        { url: 'https://images.unsplash.com/photo-1605193723535-7e490ba31ba3?w=1200', title: 'Mail-In Voting', description: 'Modern accessibility options' },
        { url: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=1200', title: 'Present Day', description: 'Ongoing democracy expansion' }
    ];

    const timelineEvents = [
        { year: '1776', title: 'Founding Era', description: 'Only white male property owners could vote. Represented less than 6% of the population.' },
        { year: '1870', title: '15th Amendment', description: 'Granted voting rights to men regardless of race. In practice, Jim Crow laws suppressed Black voting for decades.' },
        { year: '1920', title: '19th Amendment', description: 'Women gained the right to vote after decades of suffragette activism. 26 million new voters added.' },
        { year: '1924', title: 'Indian Citizenship Act', description: 'Native Americans granted citizenship and voting rights, though many states continued restrictions.' },
        { year: '1965', title: 'Voting Rights Act', description: 'Banned discriminatory voting practices. Federal oversight in states with history of discrimination.' },
        { year: '1971', title: '26th Amendment', description: 'Voting age lowered from 21 to 18. "Old enough to fight, old enough to vote" after Vietnam War.' },
        { year: '1993', title: 'Motor Voter Act', description: 'National Voter Registration Act made registration easier through DMV and social services.' },
        { year: 'Present', title: 'Ongoing Struggles', description: 'Debates continue over voter ID laws, early voting, mail-in ballots, and accessibility.' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Voting Rights History"
                description="Explore the evolution of voting rights in America, from colonial exclusions to universal suffrage"
                keywords="voting rights, suffrage, civil rights, democracy, 19th amendment, voting rights act"
            />

            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Voting Rights</Title>
                <Subtitle>The long struggle for universal suffrage and equal access to the ballot in American democracy.</Subtitle>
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
                    title="Women's Suffrage Movement"
                    year="1848-1920"
                    description="72-year campaign led by Susan B. Anthony, Elizabeth Cady Stanton, and others. Seneca Falls Convention to 19th Amendment ratification. Over 26 million women voted in 1920 election."
                    inventor="Suffragettes"
                />
                <TechnologyCard
                    title="Civil Rights Era Voting"
                    year="1955-1965"
                    description="Selma marches, Freedom Summer voter registration, and violent opposition. Voting Rights Act of 1965 ended literacy tests and poll taxes. Federal oversight protected minority voters."
                    inventor="Civil Rights Movement"
                />
                <TechnologyCard
                    title="Native American Suffrage"
                    year="1924-1962"
                    description="Despite 1924 citizenship grant, states used various barriers. New Mexico last state to allow Native voting in 1962. Ongoing issues with ballot access on reservations."
                    inventor="Indigenous Activists"
                />
                <TechnologyCard
                    title="Youth Vote Movement"
                    year="1960s-1971"
                    description="Vietnam War draft spurred 'Old enough to fight, old enough to vote' campaign. 26th Amendment lowered voting age to 18. Added 11 million eligible voters overnight."
                    inventor="Youth Activists"
                />
                <TechnologyCard
                    title="Voter Accessibility"
                    year="Modern Era"
                    description="Americans with Disabilities Act protections, multilingual ballots, early voting, mail-in options. Ongoing debates over voter ID requirements and access barriers."
                    inventor="Democracy Advocates"
                />
            </Grid>

            <YouTubeEmbed
                videoId="No7ewLdJU_Y"
                title="Voting Rights"
            />

            <Timeline events={timelineEvents} title="Voting Rights Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Voting Rights"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Voting Rights"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default VotingRights;
