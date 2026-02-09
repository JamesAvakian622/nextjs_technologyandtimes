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
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Literature = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=800', title: 'Open Book', description: 'Classic literature' },
        { url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800', title: 'Library', description: 'Book collection' },
        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', title: 'Writing', description: 'Author at work' },
        { url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800', title: 'Book Stack', description: 'Literary classics' },
        { url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800', title: 'Reading', description: 'Enjoying literature' },
        { url: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800', title: 'Old Books', description: 'Vintage literature' },
        { url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800', title: 'Study', description: 'Literary research' },
        { url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800', title: 'Bookshelf', description: 'Personal collection' },
        { url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800', title: 'Typewriter', description: 'Classic writing tool' },
        { url: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800', title: 'Poetry', description: 'Verse and rhythm' },
        { url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800', title: 'Novel', description: 'Storytelling' },
        { url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800', title: 'Archives', description: 'Literary history' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1200', title: 'Shakespeare Era', description: '1600s - Master playwright defines literature' },
        { url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1200', title: 'Romantic Era', description: '1800s - Wordsworth, Byron, Shelley' },
        { url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200', title: 'Victorian Era', description: 'Dickens, Austen, Brontë shape novel' },
        { url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=1200', title: 'Modernist Revolution', description: '1920s - Joyce, Hemingway break norms' },
        { url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200', title: 'Beat Generation', description: '1950s - Kerouac, Ginsberg rebel' },
        { url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1200', title: 'Contemporary Masters', description: '1990s - King, Rowling captivate millions' },
        { url: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=1200', title: 'Diversity', description: '2000s - Global voices emerge' },
        { url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200', title: 'Digital Age', description: 'Present - E-books democratize reading' }
    ];

    const timelineEvents = [
        { year: '1600s', title: 'Shakespeare', description: 'Hamlet, Macbeth define English literature.' },
        { year: '1719', title: 'First Novel', description: 'Defoe publishes Robinson Crusoe.' },
        { year: '1800s', title: 'Romantic Era', description: 'Wordsworth, Byron, Shelley revolutionize poetry.' },
        { year: '1813-1850s', title: 'Victorian', description: 'Dickens, Austen, Brontë sisters.' },
        { year: '1920s', title: 'Modernism', description: 'Joyce, Hemingway, Fitzgerald.' },
        { year: '1997+', title: 'Harry Potter', description: 'Rowling creates global phenomenon.' }
    ];

    // JSON-LD structured data for SEO
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Literature - Writers & Authors',
        description: 'Explore literary history from Shakespeare to modern authors, featuring novelists, poets, and playwrights',
        author: {
            '@type': 'Organization',
            name: 'Technology And Times'
        },
        about: [
            { '@type': 'Person', name: 'William Shakespeare' },
            { '@type': 'Person', name: 'Charles Dickens' },
            { '@type': 'Person', name: 'Ernest Hemingway' },
            { '@type': 'Person', name: 'J.K. Rowling' }
        ]
    };

    return (
        <PageContainer>
            <SEO
                title="Literature - Writers & Authors"
                description="Explore literary history from Shakespeare to modern authors"
                keywords="literature, writers, authors, Shakespeare, Dickens, Hemingway, novels, poetry"
                jsonLd={jsonLd}
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Literature - Writers & Authors</Title>
                <Subtitle>From Shakespeare to modern bestsellers, explore 400+ years of literary masterpieces and influential authors.</Subtitle>
            </Header>

            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>

            <Grid>
                <TechnologyCard title="William Shakespeare" year="1564-1616" description="Greatest playwright. Hamlet, Romeo and Juliet, Macbeth." inventor="William Shakespeare" />
                <TechnologyCard title="Jane Austen" year="1775-1817" description="Pride and Prejudice. Master of romantic fiction." inventor="Jane Austen" />
                <TechnologyCard title="Charles Dickens" year="1812-1870" description="A Tale of Two Cities, Great Expectations, Oliver Twist." inventor="Charles Dickens" />
                <TechnologyCard title="Mark Twain" year="1835-1910" description="Huckleberry Finn. Father of American literature." inventor="Mark Twain" />
                <TechnologyCard title="Ernest Hemingway" year="1899-1961" description="The Old Man and the Sea. Nobel Prize 1954." inventor="Ernest Hemingway" />
                <TechnologyCard title="George Orwell" year="1903-1950" description="1984, Animal Farm. Dystopian masterpieces." inventor="George Orwell" />
                <TechnologyCard title="J.R.R. Tolkien" year="1892-1973" description="Lord of the Rings. Created modern fantasy." inventor="J.R.R. Tolkien" />
                <TechnologyCard title="Stephen King" year="1947-Present" description="Master of horror. 350+ million books sold." inventor="Stephen King" />
                <TechnologyCard title="J.K. Rowling" year="1965-Present" description="Harry Potter. 500+ million books sold." inventor="J.K. Rowling" />
            </Grid>

            <YouTubeEmbed videoId="nBQPnvmaNcE" title="Literature & Writers" />
            <Timeline events={timelineEvents} title="Literary History Timeline" />

            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Literature - Writers & Authors" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Literature - Writers & Authors" images={carouselImages} />
        </PageContainer>
    );
};

export default Literature;
