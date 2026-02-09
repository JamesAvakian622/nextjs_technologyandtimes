import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const GalleryContainer = styled.div`
  margin: 3rem 0;
`;

const GalleryTitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;

const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const ImageCard = styled(motion.div)`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.md};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Image = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  display: block;
`;

const ImageCaption = styled.div`
  padding: 1rem;
  text-align: center;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
`;

// Lightbox/Modal styles
const Lightbox = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.95);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const LightboxImage = styled.img`
  max-width: 95%;
  max-height: 95vh;
  object-fit: contain;
  border-radius: 0.5rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
`;

const CloseButton = styled.button`
  position: fixed;
  top: 2rem;
  right: 2rem;
  background-color: #38bdf8;
  color: #0c4a6e;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.3);
  transition: all 0.2s ease;

  &:hover {
    background-color: #0ea5e9;
    transform: scale(1.1);
  }
`;

const LightboxCaption = styled.div`
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-size: 1.25rem;
  max-width: 80%;
  text-align: center;
`;

const ImageGallery = ({ title, images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  return (
    <>
      <GalleryContainer>
        {title && <GalleryTitle>{title}</GalleryTitle>}
        <ImageGrid>
          {images.map((image, index) => (
            <ImageCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => openLightbox(image)}
            >
              <Image src={image.src} alt={image.caption || image.title} />
              <ImageCaption>
                {image.caption || image.title}
              </ImageCaption>
            </ImageCard>
          ))}
        </ImageGrid>
      </GalleryContainer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <Lightbox
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <CloseButton onClick={closeLightbox}>
              ✕
            </CloseButton>
            <LightboxImage
              src={selectedImage.src}
              alt={selectedImage.caption || selectedImage.title}
              onClick={(e) => e.stopPropagation()}
            />
            {selectedImage.caption && (
              <LightboxCaption>
                {selectedImage.caption}
              </LightboxCaption>
            )}
          </Lightbox>
        )}
      </AnimatePresence>
    </>
  );
};

export default ImageGallery;
