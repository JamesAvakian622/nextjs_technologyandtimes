import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 900px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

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

const ContentSection = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const ContentList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    padding: 0.75rem 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;

    &:last-child {
      border-bottom: none;
    }

    strong {
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

const VenueTable = styled.div`
  overflow-x: auto;
  margin-top: 1rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  
  th, td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
  
  th {
    background: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
  
  td {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  
  tr:hover td {
    background: ${({ theme }) => theme.colors.hover};
  }
`;

const ChoreographerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

const ChoreographerCard = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  h4 {
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const DanceChoreography = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Dance & Choreography',
        description: 'Explore the art of dance and choreography from ancient traditions to modern performances',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Thing', name: 'Dance' },
            { '@type': 'Thing', name: 'Choreography' },
            { '@type': 'Thing', name: 'Ballet' },
            { '@type': 'Thing', name: 'Modern Dance' },
            { '@type': 'Thing', name: 'Hip-Hop Dance' }
        ]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800', title: 'Ballet Dancer', description: 'Classical ballet pose' },
        { url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=800', title: 'Contemporary Dance', description: 'Modern movement expression' },
        { url: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=800', title: 'Hip-Hop Performance', description: 'Street dance energy' },
        { url: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800', title: 'Dance Studio', description: 'Practice and rehearsal' },
        { url: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800', title: 'Ballroom Dancing', description: 'Partner dance elegance' },
        { url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800', title: 'Dance Festival', description: 'Live performance celebration' },
        { url: 'https://images.pexels.com/photos/12919854/pexels-photo-12919854.jpeg', title: 'Traditional Dance', description: 'Cultural heritage movement' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800', title: 'Stage Performance', description: 'Professional dance show' },
        { url: 'https://images.unsplash.com/photo-1545959570-a94084071b5d?w=800', title: 'Jazz Dance', description: 'Broadway style movement' },
        { url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800', title: 'Dance Class', description: 'Learning choreography' },
        { url: 'https://images.unsplash.com/photo-1546427660-eb346c344ba5?w=800', title: 'Latin Dance', description: 'Salsa and rhythm' },
        { url: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=800', title: 'K-Pop Dance', description: 'Global dance phenomenon' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=1200', title: 'Classical Ballet Origins', description: 'Dance becomes formalized art in European courts' },
        { url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=1200', title: 'Modern Dance Revolution', description: 'Breaking free from classical constraints' },
        { url: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=1200', title: 'Street Dance Emergence', description: 'Hip-hop transforms dance culture' },
        { url: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1200', title: 'Broadway Golden Age', description: 'Dance becomes entertainment' },
        { url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200', title: 'Music Video Era', description: 'Choreography goes mainstream' },
        { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200', title: 'Contemporary Fusion', description: 'Blending styles worldwide' },
        { url: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=1200', title: 'K-Pop Global Movement', description: 'Dance goes viral' },
        { url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200', title: 'Digital Dance Age', description: 'TikTok and social media transform dance' }
    ];

    const timelineEvents = [
        {
            year: 'Ancient',
            title: 'Ritual & Tribal Dance',
            description: 'African tribal, Indian classical (Bharatanatyam, Kathak), Ancient Greek theater dance emerge as cultural cornerstones.'
        },
        {
            year: '1661',
            title: 'Ballet Academy Founded',
            description: 'Louis XIV establishes the first ballet academy in Paris, formalizing dance as an art form.'
        },
        {
            year: '1890s',
            title: 'Classical Ballet Masterpieces',
            description: 'Marius Petipa choreographs Swan Lake, Sleeping Beauty, and The Nutcracker.'
        },
        {
            year: '1900s',
            title: 'Modern Dance Revolution',
            description: 'Isadora Duncan pioneers free movement, breaking from ballet\'s rigid structure.'
        },
        {
            year: '1930s',
            title: 'Martha Graham Technique',
            description: 'Martha Graham develops contraction & release, creating a new vocabulary of movement.'
        },
        {
            year: '1950s',
            title: 'Broadway Dance',
            description: 'Jerome Robbins choreographs West Side Story, elevating dance in musical theater.'
        },
        {
            year: '1960s',
            title: 'Alvin Ailey',
            description: 'Alvin Ailey American Dance Theater brings African American modern dance to the world stage.'
        },
        {
            year: '1970s',
            title: 'Street Dance Origins',
            description: 'Popping, locking, and breaking emerge in New York and Los Angeles.'
        },
        {
            year: '1980s',
            title: 'MTV & Music Videos',
            description: 'Michael Jackson\'s choreography transforms pop culture and dance mainstream appeal.'
        },
        {
            year: '2000s',
            title: 'Contemporary Dance Fusion',
            description: 'Crystal Pite, Akram Khan, and Ohad Naharin blend styles to create new forms.'
        },
        {
            year: '2010s',
            title: 'K-Pop Global Dance',
            description: 'K-pop choreography becomes a worldwide phenomenon with highly synchronized group performances.'
        },
        {
            year: '2020s',
            title: 'TikTok Dance Era',
            description: 'Social media democratizes dance, making choreography viral and accessible to everyone.'
        }
    ];

    const todaysChoreographers = [
        { name: 'Kyle Hanagami', description: 'Pop, commercial, YouTube sensation with billions of views' },
        { name: 'Parris Goebel', description: 'Choreographer for Rihanna, Justin Bieber, JLo' },
        { name: 'JaQuel Knight', description: 'Created Beyoncé\'s iconic "Single Ladies" choreography' },
        { name: 'Sienna Lalau', description: 'BTS and global K-pop choreographer' },
        { name: 'Misty Copeland', description: 'Ballet icon and principal dancer at ABT' },
        { name: 'Twyla Tharp', description: 'Broadway and contemporary fusion pioneer' }
    ];

    const venueData = [
        { style: 'Ballet', venues: 'Bolshoi, Paris Opera, NYCB, Royal Ballet' },
        { style: 'Modern', venues: 'Joyce Theater, Jacob\'s Pillow, Ailey Theater' },
        { style: 'Broadway/Jazz', venues: 'Broadway, West End' },
        { style: 'Hip-Hop', venues: 'World of Dance, Red Bull BC One' },
        { style: 'K-pop', venues: 'Seoul Olympic Hall, Global arenas' },
        { style: 'Contemporary', venues: 'Sadler\'s Wells, The Broad Stage' },
        { style: 'Cultural/Traditional', venues: 'Global festivals, Cultural centers' }
    ];

    return (
        <PageContainer>
            <SEO
                title="Dance & Choreography"
                description="Explore the art of dance and choreography from ancient traditions to modern performances"
                keywords="dance, choreography, ballet, modern dance, hip-hop, K-pop, contemporary dance"
                jsonLd={jsonLd}
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>💃 Dance & Choreography</Title>
                <Subtitle>
                    From ancient ritual to viral TikTok trends, dance is the universal language of movement.
                    Explore the history, techniques, and legends of choreography from the beginning to today.
                </Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>
                    📸 View Photo Album
                </ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>
                    🎬 View Image Carousel
                </ActionButton>
            </ButtonGroup>

            {/* What Is Choreography Section */}
            <ContentSection>
                <SectionTitle>🎭 What Is Choreography?</SectionTitle>
                <ContentList>
                    <li>Choreography is the <strong>art of designing sequences of movement</strong> — usually for dance, but also for theater, film, and performance.</li>
                    <li>It involves arranging steps, gestures, and patterns to <strong>express an idea or emotion</strong>.</li>
                    <li>A choreographer creates these sequences through a process called <strong>choreographing</strong>.</li>
                    <li>It can be written down using <strong>dance notation</strong>, especially in classical or historical contexts.</li>
                    <li>Choreography is essentially <strong>dance composition</strong> — the architecture of movement.</li>
                </ContentList>
            </ContentSection>

            {/* How Choreography Works Section */}
            <ContentSection>
                <SectionTitle>🕺 Dance Choreography in Practice</SectionTitle>
                <ContentList>
                    <li><strong>Organic unity</strong> — all parts feel connected</li>
                    <li><strong>Rhythmic or non-rhythmic articulation</strong></li>
                    <li><strong>Theme and variation</strong></li>
                    <li><strong>Repetition</strong></li>
                    <li><strong>Improvisation</strong> to generate new movement ideas</li>
                </ContentList>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                    It's both creative and structural — like writing music, but with the body.
                </p>
            </ContentSection>

            {/* How Dancers Learn Section */}
            <ContentSection>
                <SectionTitle>🎶 How Dancers Learn Choreography</SectionTitle>
                <ContentList>
                    <li><strong>Breaking routines into chunks</strong></li>
                    <li><strong>Understanding musical structure</strong></li>
                    <li><strong>Repeating sequences</strong></li>
                    <li><strong>Practicing timing and expression</strong></li>
                    <li><strong>Building muscle memory</strong></li>
                </ContentList>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                    Choreography is a trainable skill, not just talent. It's central to most dance classes — hip-hop, K-pop, jazz, heels, contemporary, and more.
                </p>
            </ContentSection>

            {/* Step-by-Step Process */}
            <ContentSection>
                <SectionTitle>🧠 How Choreographers Build a Dance (Step-by-Step)</SectionTitle>
                <ContentList>
                    <li>1. <strong>Pick your music or theme</strong></li>
                    <li>2. <strong>Listen repeatedly</strong> — understand rhythm, structure, and emotion</li>
                    <li>3. <strong>Develop movement ideas</strong> (often through improvisation)</li>
                    <li>4. <strong>Build phrases</strong></li>
                    <li>5. <strong>Arrange sections</strong> (intro, verse, chorus, bridge, ending)</li>
                    <li>6. <strong>Refine transitions</strong></li>
                    <li>7. <strong>Add dynamics, accents, and expression</strong></li>
                    <li>8. <strong>Rehearse with dancers</strong></li>
                    <li>9. <strong>Polish timing and staging</strong></li>
                    <li>10. <strong>Finalize for performance</strong></li>
                </ContentList>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
                    It's a blend of art, storytelling, and engineering.
                </p>
            </ContentSection>

            <Grid>
                <TechnologyCard
                    title="Tribal & Ritual Dance"
                    year="Ancient"
                    description="The earliest choreographers were cultural leaders, priests, and community dancers performing rhythmic, communal storytelling."
                    inventor="Global Indigenous Cultures"
                />

                <TechnologyCard
                    title="Indian Classical Dance"
                    year="Ancient"
                    description="Bharatanatyam, Kathak, and other forms with codified gestures (mudras) and rhythmic patterns (talas)."
                    inventor="Indian Tradition"
                />

                <TechnologyCard
                    title="Classical Ballet"
                    year="1661"
                    description="The first dance form with formal choreography, founded by Louis XIV at the first ballet academy in Paris."
                    inventor="Louis XIV"
                />

                <TechnologyCard
                    title="Romantic Ballet"
                    year="1890s"
                    description="Marius Petipa choreographed Swan Lake, Sleeping Beauty, and The Nutcracker — the foundation of classical repertoire."
                    inventor="Marius Petipa"
                />

                <TechnologyCard
                    title="Modern Dance"
                    year="1900s"
                    description="Isadora Duncan's free movement broke away from ballet's rigid rules, birthing modern dance."
                    inventor="Isadora Duncan"
                />

                <TechnologyCard
                    title="Graham Technique"
                    year="1930s"
                    description="Martha Graham developed contraction & release, creating the vocabulary of modern dance."
                    inventor="Martha Graham"
                />

                <TechnologyCard
                    title="Chance Choreography"
                    year="1950s"
                    description="Merce Cunningham pioneered chance-based choreography, separating dance from music."
                    inventor="Merce Cunningham"
                />

                <TechnologyCard
                    title="Broadway Dance"
                    year="1950s-1960s"
                    description="Bob Fosse and Jerome Robbins elevated dance in musical theater to an art form."
                    inventor="Bob Fosse, Jerome Robbins"
                />

                <TechnologyCard
                    title="African American Modern"
                    year="1958"
                    description="Alvin Ailey American Dance Theater brought African American modern dance to the world stage."
                    inventor="Alvin Ailey"
                />

                <TechnologyCard
                    title="Street Dance"
                    year="1970s"
                    description="Popping, locking, and breaking emerged from the streets of New York and Los Angeles."
                    inventor="Boogaloo Sam, Don Campbell"
                />

                <TechnologyCard
                    title="MTV Choreography"
                    year="1980s"
                    description="Michael Jackson's music videos transformed pop culture, with choreographers like Michael Peters creating iconic moves."
                    inventor="Michael Peters, Travis Payne"
                />

                <TechnologyCard
                    title="K-Pop Dance"
                    year="2010s"
                    description="Highly synchronized group choreography became a global phenomenon with K-pop groups."
                    inventor="Various K-pop choreographers"
                />
            </Grid>

            {/* Today's Influential Choreographers */}
            <ContentSection>
                <SectionTitle>⭐ Today's Most Influential Choreographers</SectionTitle>
                <ChoreographerGrid>
                    {todaysChoreographers.map((choreographer, index) => (
                        <ChoreographerCard key={index}>
                            <h4>{choreographer.name}</h4>
                            <p>{choreographer.description}</p>
                        </ChoreographerCard>
                    ))}
                </ChoreographerGrid>
            </ContentSection>

            {/* Where to See Dance */}
            <ContentSection>
                <SectionTitle>🎭 Where to See Dance of All Eras Today</SectionTitle>
                <VenueTable>
                    <Table>
                        <thead>
                            <tr>
                                <th>Style</th>
                                <th>Best Venues</th>
                            </tr>
                        </thead>
                        <tbody>
                            {venueData.map((row, index) => (
                                <tr key={index}>
                                    <td><strong>{row.style}</strong></td>
                                    <td>{row.venues}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </VenueTable>
            </ContentSection>

            <YouTubeEmbed
                videoId="cwub1m1pg0c"
                title="Dance Performance"
            />

            <Timeline events={timelineEvents} title="Dance & Choreography Timeline" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Dance & Choreography"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Dance & Choreography"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default DanceChoreography;
