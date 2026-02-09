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
  max-width: 1800px;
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
  max-width: 800px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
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

const DigitalDisks = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const albumPhotos = [
        { url: 'https://images.pexels.com/photos/4734715/pexels-photo-4734715.jpeg', title: 'CD-R', description: 'Recordable compact disc for data storage' },
        { url: 'https://media.istockphoto.com/id/510315484/photo/floppy-disk.jpg?b=1&s=612x612&w=0&k=20&c=yJ07d9AaOFZUrJgSmKN_n1qk1G0wYjn9e2kwF7PfWFs=', title: '3 1/2"Floppy Disk', description: 'Early portable magnetic storage' },


        { url: 'https://media.istockphoto.com/id/503180457/photo/hand-inserting-old-floppy-disk-drive-into-vintage-eigthies-computer.jpg?b=1&s=612x612&w=0&k=20&c=3TtJtS9b6VVcUFE0B17Z_6py4rWGEiaiA3vC6HLD7RY=', title: '5 1/4" Floppy Disk', description: 'Computer diskette' },

        { url: 'https://images.pexels.com/photos/9002522/pexels-photo-9002522.jpeg', title: 'CD-ROM, Compact Disk', description: 'Read-only compact disc for data storage' },
        { url: 'https://media.istockphoto.com/id/875114850/photo/dvd-disc-inserting-to-player.jpg?b=1&s=612x612&w=0&k=20&c=87O9WJF7VmjW3pZKjAhnUZVw20igfLHnhf8PqrgAYhA=', title: 'Blu-ray Disc', description: 'Ultra-high definition optical disc' },

        { url: 'https://images.unsplash.com/photo-1601737487795-dab272f52420?w=800', title: 'Hard Drive', description: 'Internal hard disk drive for data storage' },
        { url: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800', title: 'SSD Drive', description: 'Solid state drive with flash memory' },
        { url: 'https://media.istockphoto.com/id/184948703/photo/isolated-shot-of-connecting-usb-flash-drive-on-white-background.jpg?b=1&s=612x612&w=0&k=20&c=hr0QMTQrqsL4k75bfYBUFx0vAFBy87rxABjvib3GGHo=', title: 'USB Flash Drive', description: 'Portable flash storage device' },
        { url: 'https://media.istockphoto.com/id/1316753802/photo/server-room-data-center-for-cloud-computing.jpg?b=1&s=612x612&w=0&k=20&c=iQLbqaguRtUxf0v5u2V--JFZ7a4Nv6dQLPYzofSP8wM=', title: 'Data Center', description: 'Cloud storage server infrastructure' },
        { url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', title: 'Computer Components', description: 'Storage technology inside computers' },
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=1200', title: 'Floppy Disk Era', description: '1971 - IBM introduces portable magnetic storage' },
        { url: 'https://images.unsplash.com/photo-1597838816882-4435b1977fbe?w=1200', title: 'Hard Drive Revolution', description: '1980s - HDDs become standard computer storage' },
        { url: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=1200', title: 'Optical Disc Age', description: '1982-2006 - CDs, DVDs, and Blu-rays dominate' },
        { url: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=1200', title: 'SSD Takeover', description: '2010s - Flash storage replaces spinning drives' },
        { url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200', title: 'Cloud Computing', description: 'Present - Remote storage accessible anywhere' }
    ];

    const timelineEvents = [
        {
            year: '1971',
            title: 'Floppy Disk',
            description: 'IBM introduces 8-inch floppy disk, storing 80 KB. Later 5.25" and 3.5" versions become standard.'
        },
        {
            year: '1956',
            title: 'Hard Disk Drive',
            description: 'IBM RAMAC, first commercial hard drive, stores 5 MB and weighs over a ton.'
        },
        {
            year: '1982',
            title: 'Compact Disc (CD)',
            description: 'Sony and Philips introduce CD, storing 650-700 MB. Revolutionizes music and data storage.'
        },
        {
            year: '1995',
            title: 'DVD',
            description: 'Digital Versatile Disc stores 4.7 GB, enabling high-quality video distribution.'
        },
        {
            year: '2006',
            title: 'Blu-ray Disc',
            description: 'High-definition optical disc stores 25-50 GB for HD video and data.'
        },
        {
            year: '1991-Present',
            title: 'Solid State Drive (SSD)',
            description: 'Flash-based storage with no moving parts. Faster, more reliable than HDDs.'
        },
        {
            year: 'Present',
            title: 'Cloud Storage',
            description: 'Data stored on remote servers, accessible anywhere. Petabytes of capacity available.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="Digital Disks & Storage"
                description="Explore the evolution of digital storage from floppy disks to cloud computing"
                keywords="digital storage, floppy disk, CD, DVD, Blu-ray, hard drive, SSD, data storage history"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>Digital Disks & Storage</Title>
                <Subtitle>
                    From punch cards to cloud computing, the evolution of data storage has enabled
                    the digital revolution and transformed how we preserve information.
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

            <Grid>
                <TechnologyCard
                    title="Floppy Disks"
                    year="1971-2000s"
                    description="Portable magnetic storage. 8-inch (80 KB), 5.25-inch (1.2 MB), 3.5-inch (1.44 MB). Standard for decades."
                    inventor="IBM / Alan Shugart"
                />

                <TechnologyCard
                    title="Hard Disk Drives (HDD)"
                    year="1956-Present"
                    description="Magnetic spinning platters. From 5 MB to 20+ TB. Still used for mass storage despite SSD competition."
                    inventor="IBM"
                />

                <TechnologyCard
                    title="Compact Disc (CD)"
                    year="1982-Present"
                    description="Optical disc using laser to read data pits. 650-700 MB capacity. Dominated music and software distribution."
                    inventor="Sony & Philips"
                />

                <TechnologyCard
                    title="DVD"
                    year="1995-Present"
                    description="Digital Versatile Disc. 4.7 GB single-layer, 8.5 GB dual-layer. Enabled high-quality video on physical media."
                    inventor="Philips, Sony, Toshiba, Panasonic"
                />

                <TechnologyCard
                    title="Blu-ray Disc"
                    year="2006-Present"
                    description="Blue-violet laser enables higher density. 25 GB single-layer, 50+ GB dual-layer. HD and 4K video standard."
                    inventor="Sony & Blu-ray Disc Association"
                />

                <TechnologyCard
                    title="Solid State Drives (SSD)"
                    year="1991-Present"
                    description="Flash memory with no moving parts. 10x faster than HDDs, more durable. Now standard in laptops and PCs."
                    inventor="SanDisk / Multiple companies"
                />

                <TechnologyCard
                    title="USB Flash Drives"
                    year="2000-Present"
                    description="Portable flash storage. From 8 MB to 2 TB. Replaced floppy disks for portable data transfer."
                    inventor="M-Systems, IBM, Trek Technology"
                />

                <TechnologyCard
                    title="Cloud Storage"
                    year="2006-Present"
                    description="Remote server storage accessed via internet. Google Drive, Dropbox, iCloud. Unlimited scalability, anywhere access."
                    inventor="Amazon, Google, Microsoft"
                />
            </Grid>

            <YouTubeEmbed
                videoId="sAbhPeTp51s"
                title="Digital Disks & Storage"
            />

            <Timeline events={timelineEvents} title="Digital Storage Evolution" />

            <PhotoAlbum
                isOpen={isAlbumOpen}
                onClose={() => setIsAlbumOpen(false)}
                title="Digital Disks & Storage"
                photos={albumPhotos}
            />

            <ImageCarousel
                isOpen={isCarouselOpen}
                onClose={() => setIsCarouselOpen(false)}
                title="Digital Disks & Storage"
                images={carouselImages}
            />
        </PageContainer>
    );
};

export default DigitalDisks;
