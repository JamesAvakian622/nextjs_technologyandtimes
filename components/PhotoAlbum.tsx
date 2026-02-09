'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const AlbumOverlay = styled(motion.div)`
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: #000000;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 768px) {
    top: 56px;
  }
`;

const AlbumHeader = styled.div`
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 2001;
`;

const AlbumTitleContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const AlbumTitle = styled.h2`
  font-size: 1.35rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

const ClickHint = styled.span`
  font-size: 0.85rem;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 0.25rem;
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

const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  padding: 2rem;
  max-width: 1800px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
`;

const PhotoCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.md};
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const PhotoImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
`;

const PhotoCaption = styled.div`
  padding: 1rem;
  
  h3 {
    margin: 0 0 0.5rem 0;
    font-size: 1.1rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.5;
  }
`;

const LightboxOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.98);
  z-index: 3000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0;
  cursor: pointer;
`;

const LightboxImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const CloseHint = styled.div`
  position: absolute;
  top: 2rem;
  right: 2rem;
  background: #38bdf8;
  color: #0c4a6e;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  pointer-events: none;

  @media (max-width: 768px) {
    top: 1rem;
    right: 1rem;
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
  }
`;

interface Photo {
    url: string;
    title: string;
    description: string;
}

interface PhotoAlbumProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    photos: Photo[];
}

const PhotoAlbum: React.FC<PhotoAlbumProps> = ({ isOpen, onClose, title, photos }) => {
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    if (!isOpen) return null;

    return (
        <>
            <AlbumOverlay
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <AlbumHeader>
                    <AlbumTitleContainer>
                        <AlbumTitle>{title} - Photo Album</AlbumTitle>
                        <ClickHint>Click photo to open full screen.</ClickHint>
                    </AlbumTitleContainer>
                    <CloseButton onClick={onClose}>✕ Close Album</CloseButton>
                </AlbumHeader>

                <PhotoGrid>
                    {photos.map((photo, index) => (
                        <PhotoCard
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => setSelectedPhoto(photo)}
                        >
                            <PhotoImage src={photo.url} alt={photo.title} />
                            <PhotoCaption>
                                <h3>{photo.title}</h3>
                                <p>{photo.description}</p>
                            </PhotoCaption>
                        </PhotoCard>
                    ))}
                </PhotoGrid>
            </AlbumOverlay>

            <AnimatePresence>
                {selectedPhoto && (
                    <LightboxOverlay
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedPhoto(null)}
                    >
                        <CloseHint>Click anywhere to close</CloseHint>
                        <LightboxImage src={selectedPhoto.url} alt={selectedPhoto.title} />
                    </LightboxOverlay>
                )}
            </AnimatePresence>
        </>
    );
};

export default PhotoAlbum;
