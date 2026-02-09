'use client';

import React from 'react';
import styled from 'styled-components';

const VideoWrapper = styled.div`
  margin: 2rem 0;
`;

const VideoTitle = styled.h3`
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
  font-size: 1.25rem;
`;

const VideoContainer = styled.div`
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  background: #000;
`;

const StyledIframe = styled.iframe`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: 0;
`;

interface YouTubeEmbedProps {
    videoId: string;
    title?: string;
}

const YouTubeEmbed: React.FC<YouTubeEmbedProps> = ({ videoId, title }) => {
    return (
        <VideoWrapper>
            {title && <VideoTitle>{title}</VideoTitle>}
            <VideoContainer>
                <StyledIframe
                    src={`https://www.youtube.com/embed/${videoId}${videoId.includes('?') ? '&' : '?'}rel=0&modestbranding=1`}
                    title={title || 'YouTube video'}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                />
            </VideoContainer>
        </VideoWrapper>
    );
};

export default YouTubeEmbed;
