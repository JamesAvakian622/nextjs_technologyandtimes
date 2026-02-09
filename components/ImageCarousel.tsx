'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const CarouselOverlay = styled(motion.div)`
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  z-index: 2000;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    top: 56px;
  }
`;

const CarouselHeader = styled.div`
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CarouselTitle = styled.h2`
  font-size: 1.35rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const CloseButton = styled.button`
  background: #0f172a;
  color: #e2e8f0;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.2s;
  border: 1px solid #334155;

  &:hover {
    transform: scale(1.05);
    background: #1e293b;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.5);
  }
`;

const CarouselContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 2rem;
`;

const SlideImage = styled(motion.img)`
  max-width: 90%;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 0.75rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
`;

const NavButton = styled.button<{ $direction: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: all 0.2s;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-50%) scale(1.1);
  }

  ${({ $direction }) => $direction === 'left' ? 'left: 2rem;' : 'right: 2rem;'}

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 1.25rem;
    ${({ $direction }) => $direction === 'left' ? 'left: 1rem;' : 'right: 1rem;'}
  }
`;

const SlideInfo = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: 1.5rem 2rem;
  text-align: center;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin: 0;
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }
`;

const Counter = styled.div`
  margin-top: 1rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;

interface CarouselImage {
    url: string;
    title: string;
    description: string;
}

interface ImageCarouselProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    images: CarouselImage[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ isOpen, onClose, title, images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!isOpen) return null;

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const currentImage = images[currentIndex];

    return (
        <CarouselOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <CarouselHeader>
                <CarouselTitle>{title} - Image Carousel</CarouselTitle>
                <CloseButton onClick={onClose}>✕ Close Carousel</CloseButton>
            </CarouselHeader>

            <CarouselContainer>
                <NavButton $direction="left" onClick={goToPrevious}>
                    ‹
                </NavButton>

                <AnimatePresence mode="wait">
                    <SlideImage
                        key={currentIndex}
                        src={currentImage.url}
                        alt={currentImage.title}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.3 }}
                    />
                </AnimatePresence>

                <NavButton $direction="right" onClick={goToNext}>
                    ›
                </NavButton>
            </CarouselContainer>

            <SlideInfo>
                <h3>{currentImage.title}</h3>
                <p>{currentImage.description}</p>
                <Counter>
                    {currentIndex + 1} / {images.length}
                </Counter>
            </SlideInfo>
        </CarouselOverlay>
    );
};

export default ImageCarousel;
