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

const Cameras = () => {
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cameras',
    description: 'Explore the history of photography and cameras',
    author: { '@type': 'Organization', name: 'Technology And Times' },
    about: [{ '@type': 'Thing', name: 'Camera' }, { '@type': 'Thing', name: 'Photography' }]
  };

  const albumPhotos = [
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', title: 'DSLR', description: 'Digital SLR camera' },
    { url: 'https://i.etsystatic.com/12424830/r/il/c11f7e/7424061457/il_794xN.7424061457_80z6.jpg', title: 'Vintage', description: 'Classic film camera' },
    { url: 'https://images.pexels.com/photos/2179865/pexels-photo-2179865.jpeg', title: 'Lens', description: 'Camera lens closeup' },
    { url: 'https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=800', title: 'Film', description: 'Film roll camera' },
    { url: 'https://images.pexels.com/photos/35247384/pexels-photo-35247384.jpeg', title: 'Mirrorless', description: 'Modern mirrorless' },
    { url: 'https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=800', title: 'Action Cam', description: 'GoPro style camera' },
    { url: 'https://images.pexels.com/photos/7520518/pexels-photo-7520518.jpeg', title: 'Polaroid', description: 'Instant photo camera' },
    { url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800', title: 'Studio', description: 'Photography setup' },
    { url: 'https://images.pexels.com/photos/67654/pexels-photo-67654.jpeg', title: 'Video Camera', description: 'Cinema camera' },
    { url: 'https://images.pexels.com/photos/20519863/pexels-photo-20519863.jpeg', title: 'Leica', description: 'Rangefinder camera' },
    { url: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800', title: 'Landscape Photo', description: 'Captured moment' },
    { url: 'https://media.istockphoto.com/id/492683865/photo/drone-white-cloudy-dusk-sky.jpg?b=1&s=612x612&w=0&k=20&c=BfUVH233I47mjI_eJ63r7KlHeCcoz8aHc2_ig1Zk4XI=', title: 'Drone Camera', description: 'Aerial photography' },
    { url: 'https://images.unsplash.com/photo-1500634245200-e5245c7574ef?w=800', title: 'Nikon F', description: 'Legendary SLR' },
    { url: 'https://images.unsplash.com/photo-1519638831568-d9897f54ed69?w=800', title: 'Hasselblad', description: 'Medium format precision' }
  ];

  const carouselImages = [
    { url: 'https://www.artandobject.com/sites/default/files/styles/media_crop/public/joseph-nicephore-niepce-view-window-le-gras-enhanced-version-helmut-gersheim-performed-c-1952-c-1826.jpeg?itok=9i44p2n0', title: 'First Photograph', description: '1826 - Niépce captures first permanent image' },
    { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTAv9EuaqjSy0p43XsZ-fx5IHEiLpfCcrWTQ&s', title: 'Film Revolution', description: '1888 - Kodak brings photography to masses' },
    { url: 'https://cdn.shopify.com/s/files/1/0005/1435/9356/files/polaroid1_1024x1024.png?v=1681301110', title: 'Instant Photos', description: '1948 - Polaroid creates instant gratification' },
    { url: 'https://www.all-about-photo.com/images/articles/ART-1793-1.webp', title: '35mm Era', description: 'Leica popularizes compact cameras' },
    { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200', title: 'Digital Age', description: '1990s - Digital cameras emerge' },
    { url: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRZu2iVTfCnsus9Rhjy4MmS2v-tPAP83TZVYxZBkbt9Hsy9ZcS29yeCHwz7qKb2EhMZMpY52YPwcjYPmt9QmKw7Wn1VfmaRjViRe2x5ElV3kb84hnAZJ2QekA', title: 'Mirrorless', description: '2010s - Mirrorless cameras take over' },
    { url: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=1200', title: 'Smartphone Era', description: 'Present - Everyone is a photographer' },
    { url: 'https://images.unsplash.com/photo-1616423664042-230058284530?w=1200', title: 'Nikon', description: 'Professional optics' },
    { url: 'https://images.unsplash.com/photo-1533158388470-9a216a5d98cd?w=1200', title: 'Lumix', description: 'Panasonic digital innovation' }
  ];

  const timelineEvents = [
    { year: '1826', title: 'First Photo', description: 'Niépce captures image.' },
    { year: '1888', title: 'Kodak', description: 'Roll film camera.' },
    { year: '1948', title: 'Polaroid', description: 'Instant photography.' },
    { year: '1975', title: 'Digital', description: 'First digital camera.' },
    { year: 'Present', title: 'Smartphones', description: 'Camera in every pocket.' }
  ];

  return (
    <PageContainer>
      <SEO title="Cameras" description="Explore photography history" keywords="cameras, photography, digital, Kodak, Canon, Nikon" jsonLd={jsonLd} />
      <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Title>Cameras</Title>
        <Subtitle>From the first photograph to billions of smartphone images, cameras capture our memories and history.</Subtitle>
      </Header>
      <ButtonGroup>
        <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
        <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
      </ButtonGroup>
      <Grid>
        <TechnologyCard title="Daguerreotype" year="1839" description="First practical photography." inventor="Louis Daguerre" />
        <TechnologyCard title="Kodak" year="1888" description="Roll film, mass market." inventor="George Eastman" />
        <TechnologyCard title="Polaroid" year="1948" description="Instant photography." inventor="Edwin Land" />
        <TechnologyCard title="Leica" year="1925" description="Precision German engineering, popularized 35mm format." inventor="Oskar Barnack" />
        <TechnologyCard title="Hasselblad" year="1948" description="Swedish medium format cameras, used on the Moon." inventor="Victor Hasselblad" />
        <TechnologyCard title="Nikon" year="1959" description="Japanese optics giant, introduced the legendary F system." inventor="Nippon Kogaku" />
        <TechnologyCard title="Toshiba" year="1980s" description="Pioneer in flash memory and image sensors for digital cameras." inventor="Toshiba Corp" />
        <TechnologyCard title="Panasonic (Lumix)" year="2001" description="Innovation in digital mirrorless cameras and video." inventor="Panasonic" />
        <TechnologyCard title="Digital Camera" year="1975" description="CCD sensor imaging." inventor="Steven Sasson" />
        <TechnologyCard title="Camera Phone" year="2000" description="Photography for all." inventor="Sharp" />

        {/* 🥇 Big Five Camera/Lens Brands */}
        <TechnologyCard title="Canon" year="1937" description="EF, RF, and cinema lenses. Global camera leader." inventor="Takeshi Mitarai" />
        <TechnologyCard title="Sony" year="1946" description="E-mount and FE-mount. Mirrorless revolution leader." inventor="Masaru Ibuka" />
        <TechnologyCard title="Fujifilm" year="1934" description="X-mount and GFX medium-format lenses." inventor="Daicel" />

        {/* 🥈 Third-Party Lens Manufacturers */}
        <TechnologyCard title="Sigma" year="1961" description="Art, Contemporary, Sports series. Premium third-party lenses." inventor="Michihiro Yamaki" />
        <TechnologyCard title="Tamron" year="1950" description="Compact zooms and fast primes for multiple mounts." inventor="Tamura Brothers" />
        <TechnologyCard title="Tokina" year="1950" description="Wide-angle and cinema lenses." inventor="Tokyo Optical" />
        <TechnologyCard title="Zeiss" year="1846" description="Premium manual-focus and cinema glass." inventor="Carl Zeiss" />
        <TechnologyCard title="Samyang/Rokinon" year="1972" description="Affordable primes and cine lenses." inventor="Samyang Optics" />
        <TechnologyCard title="Laowa (Venus Optics)" year="2013" description="Ultra-wide, macro, and specialty lenses." inventor="Yizheng Li" />

        {/* 🧪 Boutique / Specialty Lens Makers */}
        <TechnologyCard title="Lensbaby" year="2004" description="Tilt-shift-like creative lenses." inventor="Craig Strong" />
        <TechnologyCard title="TTArtisan" year="2019" description="Manual primes with vintage rendering." inventor="TTArtisan Optics" />
      </Grid>
      <YouTubeEmbed videoId="XF1v8sS9-5s" title="Cameras" />
      <Timeline events={[
        ...timelineEvents,
        { year: '1846', title: 'Carl Zeiss', description: 'Zeiss optical works founded in Germany.' },
        { year: '1914', title: 'Leica', description: 'Oskar Barnack builds first 35mm prototype.' },
        { year: '1917', title: 'Nikon', description: 'Nippon Kogaku K.K. founded in Tokyo.' },
        { year: '1937', title: 'Canon', description: 'Precision Optical Instruments Laboratory founded.' },
        { year: '1941', title: 'Hasselblad', description: 'Victor Hasselblad produces aerial cameras.' },
        { year: '1950', title: 'Tamron/Tokina', description: 'Japanese third-party lens makers founded.' },
        { year: '1961', title: 'Sigma', description: 'Sigma Corporation founded in Japan.' },
        { year: '2001', title: 'Lumix', description: 'Panasonic launches Lumix digital cameras.' },
        { year: '2008', title: 'Mirrorless', description: 'Panasonic releases first mirrorless interchangeable lens camera.' },
        { year: '2013', title: 'Laowa', description: 'Venus Optics launches specialty lenses.' }
      ].sort((a, b) => {
        if (a.year === 'Present' || b.year === 'Present') return 0;
        return parseInt(a.year) - parseInt(b.year);
      })} title="Camera Timeline" />
      <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Cameras" photos={albumPhotos} />
      <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Cameras" images={carouselImages} />
    </PageContainer>
  );
};

export default Cameras;
