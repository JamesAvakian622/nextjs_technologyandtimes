'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const CardLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  display: block;
`;

const CardContainer = styled(motion.div) <{ $hasLink?: boolean }>`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: ${({ theme }) => theme.shadows.md};
  transition: all 0.3s ease;
  cursor: ${({ $hasLink }) => ($hasLink ? 'pointer' : 'default')};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.75rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;
`;

const CardYear = styled.span`
  display: inline-block;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 0.4rem 1rem;
  border-radius: 1rem;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
`;

const CardDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.25rem;
  line-height: 1.8;
  margin-bottom: 1rem;
`;

const CardInventor = styled.p`
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.15rem;
  font-weight: 500;
  font-style: italic;
`;

const VideoIconButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background-color: #ff0000;
  color: white;
  border-radius: 50%;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(255, 0, 0, 0.2);
  margin-top: 1rem;

  &:hover {
    background-color: #cc0000;
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 6px 16px rgba(255, 0, 0, 0.3);
  }

  svg {
    width: 24px;
    height: 24px;
  }
`;

interface TechnologyCardProps {
    title: string;
    year: string;
    description: string;
    inventor?: string;
    image?: string;
    link?: string;
    videoURL?: string;
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({
    title,
    year,
    description,
    inventor,
    image,
    link,
    videoURL
}) => {
    const cardContent = (
        <CardContainer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            $hasLink={!!link}
        >
            {image && <CardImage src={image} alt={title} />}
            <CardYear>{year}</CardYear>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
            {inventor && <CardInventor>Inventor: {inventor}</CardInventor>}
            {videoURL && (
                <VideoIconButton
                    href={videoURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title="Watch on YouTube"
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                </VideoIconButton>
            )}
        </CardContainer>
    );

    // If link is provided, wrap in Link component
    if (link) {
        return <CardLink href={link}>{cardContent}</CardLink>;
    }

    // Otherwise return just the card
    return cardContent;
};

export default TechnologyCard;
