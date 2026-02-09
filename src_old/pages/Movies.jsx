import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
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
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const MoviesOverlay = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #000000;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    padding: 2rem;
`;

const MoviesHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    position: sticky;
    top: 60px;
    background: rgba(0, 0, 0, 0.95);
    padding: 1rem;
    border-radius: 0.5rem;
    z-index: 10;
`;

const MoviesTitle = styled.h2`
    color: white;
    font-size: 1.5rem;
`;

const CloseButton = styled.button`
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    &:hover { opacity: 0.8; }
`;

const MoviesSection = styled.div`
    margin-bottom: 2rem;
`;

const MoviesSectionTitle = styled.h3`
    color: white;
    font-size: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`;

const MoviesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
`;

const MovieCard = styled.div`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 1.5rem;
    text-align: center;
    transition: all 0.3s;
    cursor: default;
    &:hover {
        transform: scale(1.03);
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    }
`;

const MovieEmoji = styled.div`
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
`;

const MovieName = styled.h4`
    color: ${({ theme }) => theme.colors.text};
    font-size: 0.95rem;
    margin-bottom: 0.25rem;
`;

const MovieYear = styled.span`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 600;
`;

const Movies = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const [isMoviesOpen, setIsMoviesOpen] = useState(false);
    const [isTrademarksOpen, setIsTrademarksOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800', title: 'Movie Theater', description: 'Cinema experience' },
        { url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800', title: 'Film Reel', description: 'Classic cinema' },
        { url: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800', title: 'Red Carpet', description: 'Hollywood premiere' },
        { url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800', title: 'Film Set', description: 'Movie production' },
        { url: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800', title: 'Clapperboard', description: 'Film equipment' },
        { url: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800', title: 'Popcorn', description: 'Cinema snacks' },
        { url: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800', title: 'Oscar', description: 'Academy Award' },
        { url: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=800', title: 'Television', description: 'Home entertainment' },
        { url: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800', title: 'Drive-In', description: 'Classic theater' },
        { url: 'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=800', title: 'Cinema Seats', description: 'Movie viewing' },
        { url: 'https://images.unsplash.com/photo-1460881680093-7bc887e55f77?w=800', title: 'Hollywood Sign', description: 'Film industry' },
        { url: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800', title: 'Camera', description: 'Filming equipment' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200', title: 'Birth of Cinema', description: '1895 - Lumière brothers screen first films' },
        { url: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200', title: 'Silent Era', description: '1900s-20s - Chaplin, Keaton define comedy' },
        { url: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1200', title: 'Golden Age', description: '1930s-50s - Hollywood studio system' },
        { url: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=1200', title: 'Television Era', description: '1950s-60s - TV transforms entertainment' },
        { url: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200', title: 'Blockbuster Era', description: '1975+ - Jaws, Star Wars revolutionize' },
        { url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200', title: 'CGI Revolution', description: '1990s - Digital effects transform films' },
        { url: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200', title: 'Prestige TV', description: '2000s - HBO, Netflix raise bar' },
        { url: 'https://images.unsplash.com/photo-1460881680093-7bc887e55f77?w=1200', title: 'Streaming Age', description: 'Present - Digital platforms dominate' }
    ];

    const timelineEvents = [
        { year: '1895', title: 'First Films', description: 'Lumière brothers screen first public films in Paris.' },
        { year: '1926', title: 'NBC Founded', description: 'First major TV network - National Broadcasting Company.' },
        { year: '1927', title: 'CBS & Talkies', description: 'CBS founded; The Jazz Singer introduces dialogue.' },
        { year: '1939', title: 'Golden Age', description: 'Gone with the Wind, Wizard of Oz define Hollywood.' },
        { year: '1943', title: 'ABC Founded', description: 'American Broadcasting Company created.' },
        { year: '1970', title: 'PBS Created', description: 'Public Broadcasting Service launches.' },
        { year: '1971', title: 'Lucasfilm', description: 'George Lucas founds Lucasfilm, Star Wars coming.' },
        { year: '1975', title: 'Jaws', description: 'Spielberg creates first summer blockbuster.' },
        { year: '1977', title: 'Star Wars', description: 'A New Hope launches global phenomenon. $775M box office.' },
        { year: '1980', title: 'Empire Strikes Back', description: 'Regarded as best Star Wars film ever made.' },
        { year: '1981', title: 'Amblin Entertainment', description: 'Spielberg founds production company.' },
        { year: '1985', title: 'Blockbuster Video', description: 'VHS rental revolution begins.' },
        { year: '1986', title: 'Fox Broadcasting', description: 'Fourth major TV network launches.' },
        { year: '1990s', title: 'CGI', description: 'Jurassic Park, Toy Story pioneer digital effects.' },
        { year: '1994', title: 'DreamWorks', description: 'Spielberg, Katzenberg, Geffen launch studio.' },
        { year: '1999', title: 'Star Wars Prequels', description: 'The Phantom Menace begins prequel trilogy.' },
        { year: '2002', title: 'Redbox', description: 'DVD kiosks launch nationwide.' },
        { year: '2007+', title: 'Streaming', description: 'Netflix transforms entertainment consumption.' },
        { year: '2015', title: 'Star Wars Returns', description: 'The Force Awakens - Disney era begins. $2B box office.' },
        { year: '2019', title: 'The Mandalorian', description: 'Star Wars TV series revives Disney+ launch.' }
    ];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Movies, Television & Actors',
        description: 'Explore film and television history from silent films to streaming, featuring legendary actors and iconic shows',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [
            { '@type': 'Movie', name: 'The Godfather' },
            { '@type': 'Movie', name: 'Star Wars' },
            { '@type': 'TVSeries', name: 'Breaking Bad' },
            { '@type': 'Person', name: 'Steven Spielberg' }
        ]
    };

    return (
        <PageContainer>
            <SEO
                title="Movies, Television & Actors"
                description="Explore film and television history from silent films to streaming"
                keywords="movies, television, actors, Hollywood, cinema, streaming, Netflix"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Movies, Television & Actors</Title>
                <Subtitle>From silent films to streaming blockbusters, explore 130 years of cinema and the legendary actors who defined entertainment.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
                <ActionButton onClick={() => setIsMoviesOpen(true)}>🏆 Major Movies of All Time</ActionButton>
                <ActionButton onClick={() => setIsTrademarksOpen(true)}>™️ View Trademarks</ActionButton>
                <ActionButton as="a" href="https://www.imdb.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>🎥 Visit IMDB</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="Silent Films" year="1895-1927" description="Charlie Chaplin, Buster Keaton. Visual storytelling." inventor="Lumière Brothers" />
                <TechnologyCard title="Golden Age" year="1930s-1950s" description="Bogart, Hepburn, Stewart. Studio system era." inventor="MGM, Warner Bros" />
                <TechnologyCard title="Method Acting" year="1950s-60s" description="Brando, Dean transform acting craft." inventor="Actors Studio" />
                <TechnologyCard title="TV Golden Age" year="1950s-60s" description="I Love Lucy, Star Trek. TV phenomenon." inventor="Lucille Ball" />
                <TechnologyCard title="Blockbusters" year="1975+" description="Jaws, Star Wars, Indiana Jones." inventor="Spielberg, Lucas" />
                <TechnologyCard title="CGI Era" year="1990s+" description="Jurassic Park, Matrix, Avatar." inventor="ILM, Weta" />
                <TechnologyCard title="Prestige TV" year="2000s+" description="Sopranos, Breaking Bad, Game of Thrones." inventor="HBO" />
                <TechnologyCard title="Marvel" year="2008+" description="$27+ billion franchise." inventor="Kevin Feige" />
                <TechnologyCard title="Streaming" year="2013+" description="Netflix, Disney+, Apple TV+ originals." inventor="Netflix" />
                <TechnologyCard title="Steven Spielberg" year="1946-Present" description="Legendary director: Jaws, E.T., Jurassic Park, Schindler's List, Saving Private Ryan. 3 Oscar wins." inventor="Director/Producer" />
                <TechnologyCard title="Amblin Entertainment" year="1981" description="Spielberg's production company. E.T., Back to the Future, Jurassic Park, Schindler's List." inventor="Steven Spielberg" />
                <TechnologyCard title="DreamWorks" year="1994" description="Studio co-founded by Spielberg, Katzenberg, Geffen. Shrek, Gladiator, Saving Private Ryan." inventor="Spielberg/Katzenberg/Geffen" />
                <TechnologyCard title="Lucasfilm" year="1971" description="George Lucas's company. Star Wars, Indiana Jones. Now Disney-owned." inventor="George Lucas" />
                <TechnologyCard title="Star Wars" year="1977-Present" description="Legendary sci-fi saga. 12 films, $10B+ box office. Disney acquired 2012 for $4B. The Mandalorian, Ahsoka." inventor="George Lucas / Disney" />
                <TechnologyCard title="Redbox" year="2002" description="DVD rental kiosks at 40,000+ locations. Adapted to streaming before bankruptcy in 2023." inventor="Gregg Kaplan / McDonald's" />
                <TechnologyCard title="Blockbuster Video" year="1985-2013" description="Once 9,000+ stores worldwide. Failed to adapt to streaming, bankrupted by Netflix." inventor="David Cook" />
                <TechnologyCard title="NBC" year="1926" description="National Broadcasting Company. First major TV network. Today Show, SNL, The Office." inventor="RCA / David Sarnoff" />
                <TechnologyCard title="CBS" year="1927" description="Columbia Broadcasting System. Eye network. 60 Minutes, I Love Lucy, NCIS." inventor="William Paley" />
                <TechnologyCard title="ABC" year="1943" description="American Broadcasting Company. Disney-owned. Good Morning America, Lost, Modern Family." inventor="Edward Noble" />
                <TechnologyCard title="Fox Broadcasting" year="1986" description="Fourth major network. The Simpsons, 24, American Idol, NFL coverage." inventor="Rupert Murdoch" />
                <TechnologyCard title="PBS" year="1970" description="Public Broadcasting Service. Sesame Street, Masterpiece, Ken Burns documentaries." inventor="Congress" />
                <TechnologyCard title="Humphrey Bogart" year="1899-1957" description="Hollywood icon. Casablanca, The Maltese Falcon, The African Queen. AFI's Greatest Male Star." inventor="Actor" />
                <TechnologyCard title="Katharine Hepburn" year="1907-2003" description="4 Oscar wins - most by any actor. The Philadelphia Story, Guess Who's Coming to Dinner." inventor="Actress" />
                <TechnologyCard title="Marilyn Monroe" year="1926-1962" description="Hollywood legend. Some Like It Hot, Gentlemen Prefer Blondes. Pop culture icon." inventor="Actress" />
                <TechnologyCard title="James Dean" year="1931-1955" description="Rebel Without a Cause, East of Eden. Icon of teenage rebellion." inventor="Actor" />
                <TechnologyCard title="Dick Van Dyke" year="1925-Present" description="TV legend. The Dick Van Dyke Show, Mary Poppins, Diagnosis Murder. 5 Emmy wins." inventor="Actor/Comedian" />
                <TechnologyCard title="Charlie Sheen" year="1965-Present" description="Platoon, Wall Street, Two and a Half Men. Highest-paid TV actor at peak." inventor="Actor" />
                <TechnologyCard title="Tom Hanks" year="1956-Present" description="2 consecutive Oscar wins. Forrest Gump, Cast Away, Saving Private Ryan." inventor="Actor/Producer" />
                <TechnologyCard title="Meryl Streep" year="1949-Present" description="Most Oscar nominations ever (21). Sophie's Choice, The Devil Wears Prada." inventor="Actress" />
                <TechnologyCard title="James Cameron" year="1954-Present" description="Director of Titanic, Avatar, Terminator, Aliens. 3 highest-grossing films ever. Pioneer of 3D and visual effects." inventor="Director/Producer" />
                <TechnologyCard title="Avatar" year="2009" description="James Cameron's sci-fi epic. Highest-grossing film ever ($2.9B). Revolutionary 3D and motion capture technology." inventor="James Cameron" />
                <TechnologyCard title="Avatar: The Way of Water" year="2022" description="Avatar sequel. $2.3B box office, 3rd highest-grossing film ever. Underwater motion capture innovation." inventor="James Cameron" />
                <TechnologyCard title="Titanic" year="1997" description="James Cameron's epic romance. 11 Oscar wins. $2.2B box office. First film to reach $1B worldwide." inventor="James Cameron" />
                <TechnologyCard title="Wicked" year="2024" description="Musical film starring Ariana Grande & Cynthia Erivo. Based on hit Broadway show. $634M+ box office." inventor="Universal Pictures" />
            </Grid>

            <YouTubeEmbed videoId="mKcZWoLmDTs" title="Movies & Actors" />
            <Timeline events={timelineEvents} title="Film & Television Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Movies & Television" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Movies & Television" images={carouselImages} />

            {/* Major Movies Modal */}
            <AnimatePresence>
                {isMoviesOpen && (
                    <MoviesOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <MoviesHeader>
                            <MoviesTitle>🏆 Major Movies of All Time by Country</MoviesTitle>
                            <CloseButton onClick={() => setIsMoviesOpen(false)}>✕ Close</CloseButton>
                        </MoviesHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any movie to watch trailer on YouTube</p>

                        <MoviesSection>
                            <MoviesSectionTitle>🇺🇸 United States</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🎬', name: 'Citizen Kane', year: '1941', url: 'https://www.youtube.com/watch?v=80N73_Nls6A' },
                                    { emoji: '🎭', name: 'The Godfather', year: '1972', url: 'https://www.youtube.com/watch?v=UaVTIH8adIs' },
                                    { emoji: '⭐', name: 'Star Wars', year: '1977', url: 'https://www.youtube.com/watch?v=nYfS0S0zNHA' },
                                    { emoji: '🦈', name: 'Jaws', year: '1975', url: 'https://www.youtube.com/watch?v=U1fu_sA7XhE' },
                                    { emoji: '🦖', name: 'Jurassic Park', year: '1993', url: 'https://www.youtube.com/watch?v=lc0UehYemQA' },
                                    { emoji: '🌹', name: 'Gone with the Wind', year: '1939', url: 'https://www.youtube.com/watch?v=0X94oZg7cRT' },
                                    { emoji: '🎪', name: 'The Wizard of Oz', year: '1939', url: 'https://www.youtube.com/watch?v=H_3T4DGw10U' },
                                    { emoji: '💔', name: 'Casablanca', year: '1942', url: 'https://www.youtube.com/watch?v=S9ID51-Y2_U' },
                                    { emoji: '🏆', name: "Schindler's List", year: '1993', url: 'https://www.youtube.com/watch?v=gG22XNhtnoY' },
                                    { emoji: '🍫', name: 'Forrest Gump', year: '1994', url: 'https://www.youtube.com/watch?v=bLvqoHBptjg' },
                                    { emoji: '🎸', name: 'Pulp Fiction', year: '1994', url: 'https://www.youtube.com/watch?v=s7EdQ4FqbhY' },
                                    { emoji: '💚', name: 'The Shawshank Redemption', year: '1994', url: 'https://www.youtube.com/watch?v=6hB3S9bIaco' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇬🇧 United Kingdom</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🔫', name: 'James Bond: Goldfinger', year: '1964', url: 'https://www.youtube.com/watch?v=6D1nK7q2iek' },
                                    { emoji: '⚡', name: 'Harry Potter Series', year: '2001-2011', url: 'https://www.youtube.com/watch?v=VyHV0BRzvHs' },
                                    { emoji: '🏃', name: 'Chariots of Fire', year: '1981', url: 'https://www.youtube.com/watch?v=CSav51fVlKU' },
                                    { emoji: '🕐', name: 'A Clockwork Orange', year: '1971', url: 'https://www.youtube.com/watch?v=vN-1Mup0UI0' },
                                    { emoji: '🎬', name: 'Lawrence of Arabia', year: '1962', url: 'https://www.youtube.com/watch?v=zmr1iSG3RTA' },
                                    { emoji: '👑', name: "The King's Speech", year: '2010', url: 'https://www.youtube.com/watch?v=EcxBrTvLbBM' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇫🇷 France</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🌙', name: 'A Trip to the Moon', year: '1902', url: 'https://www.youtube.com/watch?v=ZNAHcMMewc8' },
                                    { emoji: '💔', name: 'Amélie', year: '2001', url: 'https://www.youtube.com/watch?v=HUECQuPaLgc' },
                                    { emoji: '🎭', name: 'The Artist', year: '2011', url: 'https://www.youtube.com/watch?v=OK7pfLlsL4U' },
                                    { emoji: '🔵', name: 'La La Land', year: '2016', url: 'https://www.youtube.com/watch?v=0pdqf4P9MB8' },
                                    { emoji: '🌹', name: 'Beauty and the Beast', year: '1946', url: 'https://www.youtube.com/watch?v=fS6A_R2U3Yc' },
                                    { emoji: '🎪', name: 'The Red Balloon', year: '1956', url: 'https://www.youtube.com/watch?v=e2Y1tr1nN6w' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇮🇹 Italy</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🛵', name: 'La Dolce Vita', year: '1960', url: 'https://www.youtube.com/watch?v=3o15UTomYsc' },
                                    { emoji: '🚴', name: 'Bicycle Thieves', year: '1948', url: 'https://www.youtube.com/watch?v=H3v9un0Nbe0' },
                                    { emoji: '🎭', name: '8½', year: '1963', url: 'https://www.youtube.com/watch?v=OtZf9mF5X9M' },
                                    { emoji: '🎬', name: 'Cinema Paradiso', year: '1988', url: 'https://www.youtube.com/watch?v=C2-GX0TltS8' },
                                    { emoji: '🌅', name: 'Life Is Beautiful', year: '1997', url: 'https://www.youtube.com/watch?v=pAYEQP8nj3w' },
                                    { emoji: '🤠', name: 'The Good, Bad & Ugly', year: '1966', url: 'https://www.youtube.com/watch?v=WCN5JJY_vzM' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇯🇵 Japan</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '⚔️', name: 'Seven Samurai', year: '1954', url: 'https://www.imdb.com/title/tt0047478/' },
                                    { emoji: '🦎', name: 'Godzilla', year: '1954', url: 'https://www.imdb.com/title/tt0047034/' },
                                    { emoji: '🌸', name: 'Spirited Away', year: '2001', url: 'https://www.imdb.com/title/tt0245429/' },
                                    { emoji: '🏰', name: "Howl's Moving Castle", year: '2004', url: 'https://www.imdb.com/title/tt0347149/' },
                                    { emoji: '🌲', name: 'Princess Mononoke', year: '1997', url: 'https://www.imdb.com/title/tt0119698/' },
                                    { emoji: '👨', name: 'Akira', year: '1988', url: 'https://www.imdb.com/title/tt0094625/' },
                                    { emoji: '🐱', name: 'My Neighbor Totoro', year: '1988', url: 'https://www.imdb.com/title/tt0096283/' },
                                    { emoji: '🎌', name: 'Rashomon', year: '1950', url: 'https://www.imdb.com/title/tt0042876/' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇰🇷 South Korea</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🏆', name: 'Parasite', year: '2019', url: 'https://www.imdb.com/title/tt6751668/' },
                                    { emoji: '👦', name: 'Oldboy', year: '2003', url: 'https://www.imdb.com/title/tt0364569/' },
                                    { emoji: '🚂', name: 'Train to Busan', year: '2016', url: 'https://www.imdb.com/title/tt5700672/' },
                                    { emoji: '🔪', name: 'Memories of Murder', year: '2003', url: 'https://www.imdb.com/title/tt0353969/' },
                                    { emoji: '🎭', name: 'The Handmaiden', year: '2016', url: 'https://www.imdb.com/title/tt4016934/' },
                                    { emoji: '🌊', name: 'The Host', year: '2006', url: 'https://www.imdb.com/title/tt0468492/' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇮🇳 India (Bollywood)</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '💑', name: 'Dilwale Dulhania Le Jayenge', year: '1995', url: 'https://www.imdb.com/title/tt0112870/' },
                                    { emoji: '🏏', name: 'Lagaan', year: '2001', url: 'https://www.imdb.com/title/tt0169102/' },
                                    { emoji: '🎓', name: '3 Idiots', year: '2009', url: 'https://www.imdb.com/title/tt0986264/' },
                                    { emoji: '🏍️', name: 'Sholay', year: '1975', url: 'https://www.imdb.com/title/tt0073707/' },
                                    { emoji: '🌹', name: 'Mughal-e-Azam', year: '1960', url: 'https://www.imdb.com/title/tt0054098/' },
                                    { emoji: '💔', name: 'Devdas', year: '2002', url: 'https://www.imdb.com/title/tt0238936/' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🇩🇪 Germany</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🏙️', name: 'Metropolis', year: '1927', url: 'https://www.imdb.com/title/tt0017136/' },
                                    { emoji: '🚢', name: 'Das Boot', year: '1981', url: 'https://www.imdb.com/title/tt0082096/' },
                                    { emoji: '🔊', name: 'The Lives of Others', year: '2006', url: 'https://www.imdb.com/title/tt0405094/' },
                                    { emoji: '🏃', name: 'Run Lola Run', year: '1998', url: 'https://www.imdb.com/title/tt0130827/' },
                                    { emoji: '🎭', name: 'The Cabinet of Dr. Caligari', year: '1920', url: 'https://www.imdb.com/title/tt0010323/' },
                                    { emoji: '📺', name: 'Good Bye Lenin!', year: '2003', url: 'https://www.imdb.com/title/tt0301357/' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🌍 Other Countries</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🇲🇽', name: 'Pan\'s Labyrinth (Mexico)', year: '2006', url: 'https://www.imdb.com/title/tt0457430/' },
                                    { emoji: '🇧🇷', name: 'City of God (Brazil)', year: '2002', url: 'https://www.imdb.com/title/tt0317248/' },
                                    { emoji: '🇦🇺', name: 'Mad Max: Fury Road (Australia)', year: '2015', url: 'https://www.imdb.com/title/tt1392190/' },
                                    { emoji: '🇷🇺', name: 'Battleship Potemkin (Russia)', year: '1925', url: 'https://www.imdb.com/title/tt0015648/' },
                                    { emoji: '🇨🇳', name: 'Crouching Tiger (China)', year: '2000', url: 'https://www.imdb.com/title/tt0190332/' },
                                    { emoji: '🇸🇪', name: 'The Seventh Seal (Sweden)', year: '1957', url: 'https://www.imdb.com/title/tt0050976/' }
                                ].map((movie) => (
                                    <MovieCard key={movie.name} as="a" href={movie.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer', textDecoration: 'none' }}>
                                        <MovieEmoji>{movie.emoji}</MovieEmoji>
                                        <MovieName>{movie.name}</MovieName>
                                        <MovieYear>{movie.year}</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>
                    </MoviesOverlay>
                )}
            </AnimatePresence>

            {/* Trademarks Modal */}
            <AnimatePresence>
                {isTrademarksOpen && (
                    <MoviesOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <MoviesHeader>
                            <MoviesTitle>™️ Movie Studios & Production Company Trademarks</MoviesTitle>
                            <CloseButton onClick={() => setIsTrademarksOpen(false)}>✕ Close</CloseButton>
                        </MoviesHeader>
                        <p style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.1rem' }}>👆 Click any logo to visit the official website</p>

                        <MoviesSection>
                            <MoviesSectionTitle>🎬 Major Hollywood Studios</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🏰', name: 'Walt Disney Studios', url: 'https://www.waltdisneystudios.com' },
                                    { emoji: '🦁', name: 'Warner Bros.', url: 'https://www.warnerbros.com' },
                                    { emoji: '⛰️', name: 'Paramount Pictures', url: 'https://www.paramount.com' },
                                    { emoji: '🌍', name: 'Universal Pictures', url: 'https://www.universalpictures.com' },
                                    { emoji: '🗽', name: '20th Century Studios', url: 'https://www.20thcenturystudios.com' },
                                    { emoji: '📺', name: 'Sony Pictures', url: 'https://www.sonypictures.com' },
                                    { emoji: '🎭', name: 'Lionsgate', url: 'https://www.lionsgate.com' },
                                    { emoji: '🎬', name: 'MGM', url: 'https://www.mgm.com' }
                                ].map((studio) => (
                                    <MovieCard key={studio.name} as="a" href={studio.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer' }}>
                                        <MovieEmoji>{studio.emoji}</MovieEmoji>
                                        <MovieName>{studio.name}</MovieName>
                                        <MovieYear>® Registered</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🎥 Production Companies</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🌟', name: 'Amblin Entertainment', url: 'https://www.amblin.com' },
                                    { emoji: '🌙', name: 'DreamWorks', url: 'https://www.dreamworks.com' },
                                    { emoji: '⭐', name: 'Lucasfilm', url: 'https://www.lucasfilm.com' },
                                    { emoji: '🦸', name: 'Marvel Studios', url: 'https://www.marvel.com' },
                                    { emoji: '📷', name: 'Pixar', url: 'https://www.pixar.com' },
                                    { emoji: '🎬', name: 'Bad Robot', url: 'https://www.badrobot.com' },
                                    { emoji: '🎭', name: 'A24', url: 'https://www.a24films.com' },
                                    { emoji: '🎪', name: 'Blumhouse', url: 'https://www.blumhouse.com' },
                                    { emoji: '🎬', name: 'Legendary', url: 'https://www.legendary.com' },
                                    { emoji: '🌊', name: 'New Line Cinema', url: 'https://www.newline.com' }
                                ].map((company) => (
                                    <MovieCard key={company.name} as="a" href={company.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer' }}>
                                        <MovieEmoji>{company.emoji}</MovieEmoji>
                                        <MovieName>{company.name}</MovieName>
                                        <MovieYear>® Registered</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>📺 Television Networks</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🦚', name: 'NBC', url: 'https://www.nbc.com' },
                                    { emoji: '👁️', name: 'CBS', url: 'https://www.cbs.com' },
                                    { emoji: '📺', name: 'ABC', url: 'https://www.abc.com' },
                                    { emoji: '📡', name: 'Fox', url: 'https://www.fox.com' },
                                    { emoji: '🎭', name: 'HBO', url: 'https://www.hbo.com' },
                                    { emoji: '📖', name: 'PBS', url: 'https://www.pbs.org' },
                                    { emoji: '🎬', name: 'AMC', url: 'https://www.amc.com' },
                                    { emoji: '📺', name: 'FX', url: 'https://www.fxnetworks.com' }
                                ].map((network) => (
                                    <MovieCard key={network.name} as="a" href={network.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer' }}>
                                        <MovieEmoji>{network.emoji}</MovieEmoji>
                                        <MovieName>{network.name}</MovieName>
                                        <MovieYear>® Registered</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>📱 Streaming Services</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🔴', name: 'Netflix', url: 'https://www.netflix.com' },
                                    { emoji: '➕', name: 'Disney+', url: 'https://www.disneyplus.com' },
                                    { emoji: '📦', name: 'Prime Video', url: 'https://www.primevideo.com' },
                                    { emoji: '🍎', name: 'Apple TV+', url: 'https://www.apple.com/tv' },
                                    { emoji: '💜', name: 'Max', url: 'https://www.max.com' },
                                    { emoji: '🔵', name: 'Paramount+', url: 'https://www.paramountplus.com' },
                                    { emoji: '🦚', name: 'Peacock', url: 'https://www.peacocktv.com' },
                                    { emoji: '🎬', name: 'Hulu', url: 'https://www.hulu.com' }
                                ].map((service) => (
                                    <MovieCard key={service.name} as="a" href={service.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer' }}>
                                        <MovieEmoji>{service.emoji}</MovieEmoji>
                                        <MovieName>{service.name}</MovieName>
                                        <MovieYear>® Registered</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>

                        <MoviesSection>
                            <MoviesSectionTitle>🏆 Awards Organizations</MoviesSectionTitle>
                            <MoviesGrid>
                                {[
                                    { emoji: '🏆', name: 'The Academy (Oscars)', url: 'https://www.oscars.org' },
                                    { emoji: '🎭', name: 'Emmy Awards', url: 'https://www.emmys.com' },
                                    { emoji: '🌟', name: 'Golden Globes', url: 'https://www.goldenglobes.com' },
                                    { emoji: '🎬', name: 'SAG Awards', url: 'https://www.sagawards.org' },
                                    { emoji: '🎥', name: 'AFI', url: 'https://www.afi.com' },
                                    { emoji: '🎞️', name: 'Sundance', url: 'https://www.sundance.org' }
                                ].map((award) => (
                                    <MovieCard key={award.name} as="a" href={award.url} target="_blank" rel="noopener noreferrer" style={{ cursor: 'pointer' }}>
                                        <MovieEmoji>{award.emoji}</MovieEmoji>
                                        <MovieName>{award.name}</MovieName>
                                        <MovieYear>® Registered</MovieYear>
                                    </MovieCard>
                                ))}
                            </MoviesGrid>
                        </MoviesSection>
                    </MoviesOverlay>
                )}
            </AnimatePresence>
        </PageContainer>
    );
};

export default Movies;
