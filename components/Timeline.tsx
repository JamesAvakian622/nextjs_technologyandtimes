'use client';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const TimelineContainer = styled.div`
  position: relative;
  padding: 2rem 0;
  margin: 2rem 0;
`;

const TimelineTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
`;

const TimelineLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  transform: translateX(-50%);

  @media (max-width: 768px) {
    left: 30px;
  }
`;

const TimelineItem = styled(motion.div) <{ $position: 'left' | 'right' }>`
  display: flex;
  justify-content: ${({ $position }) => ($position === 'left' ? 'flex-end' : 'flex-start')};
  padding: 1rem 0;
  position: relative;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding-left: 70px;
  }
`;

const TimelineContent = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  padding: 1.5rem;
  width: 45%;
  box-shadow: ${({ theme }) => theme.shadows.md};
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.lg};
    transform: scale(1.02);
  }

  @media (max-width: 768px) {
    width: calc(100% - 70px);
  }
`;

const TimelineDot = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  border: 4px solid ${({ theme }) => theme.colors.background};
  border-radius: 50%;
  z-index: 1;
  box-shadow: ${({ theme }) => theme.shadows.md};

  @media (max-width: 768px) {
    left: 30px;
  }
`;

const Year = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const EventTitle = styled.h3`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
  text-decoration: none;
`;

const EventDescription = styled.p<{ $hasImage?: boolean; $hasVideo?: boolean }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.25rem;
  line-height: 1.8;
  margin-bottom: ${({ $hasImage, $hasVideo }) => ($hasImage || $hasVideo ? '1rem' : '0')};
`;

const VideoButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #ff0000;
  color: white;
  padding: 0.6rem 1.2rem;
  border-radius: 0.5rem;
  font-weight: 600;
  text-decoration: none;
  font-size: 1rem;
  margin-top: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.2);

  &:hover {
    background-color: #cc0000;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(255, 0, 0, 0.3);
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const EventImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-top: 1rem;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

// Lightbox styles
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

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    image?: string;
    videoURL?: string;
}

interface TimelineProps {
    events: TimelineEvent[];
    title?: string;
}

const Timeline: React.FC<TimelineProps> = ({ events, title = "Timeline of Progress" }) => {
    const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null);

    useEffect(() => {
        if (selectedImage) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [selectedImage]);

    const openLightbox = (image: string, caption: string) => {
        setSelectedImage({ src: image, caption });
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    return (
        <>
            <TimelineContainer>
                <TimelineTitle>{title}</TimelineTitle>
                <TimelineLine />
                {events.map((event, index) => (
                    <TimelineItem
                        key={index}
                        $position={index % 2 === 0 ? 'left' : 'right'}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        <TimelineDot />
                        <TimelineContent>
                            <Year>{event.year}</Year>
                            <EventTitle>{event.title}</EventTitle>
                            <EventDescription $hasImage={!!event.image} $hasVideo={!!event.videoURL}>
                                {event.description}
                            </EventDescription>
                            {event.videoURL && (
                                <VideoButton
                                    href={event.videoURL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                                    </svg>
                                    Watch Video
                                </VideoButton>
                            )}
                            {event.image && (
                                <EventImage
                                    src={event.image}
                                    alt={event.title}
                                    onClick={() => openLightbox(event.image!, `${event.year} - ${event.title}`)}
                                />
                            )}
                        </TimelineContent>
                    </TimelineItem>
                ))}
            </TimelineContainer>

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
                            alt={selectedImage.caption}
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

export default Timeline;
