# Photo Album & Carousel Integration Template

This guide shows how to add Photo Album and Image Carousel functionality to any category page.

## Step 1: Update Imports (at top of file)

Replace:
```javascript
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
```

With:
```javascript
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
```

Add these new imports after the existing component imports:
```javascript
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';
```

## Step 2: Update Subtitle Styled Component

Change the Subtitle margin:
```javascript
const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto 1.5rem auto;  // Changed from "margin: 0 auto;"
`;
```

## Step 3: Add Button Styled Components (after Subtitle, before Grid)

```javascript
const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const MediaButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 0.875rem 1.75rem;
  border-radius: 0.5rem;
  font-size: 1.05rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  box-shadow: ${({ theme }) => theme.shadows.md};

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  @media (max-width: 768px) {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
`;
```

## Step 4: Add State Variables (inside component function, before timelineEvents)

```javascript
const [albumOpen, setAlbumOpen] = useState(false);
const [carouselOpen, setCarouselOpen] = useState(false);

// Sample photo album data - CUSTOMIZE for each page
const photos = [
    {
        url: 'https://picsum.photos/600/400?random=1',
        title: 'Photo Title 1',
        description: 'Description of the photo'
    },
    {
        url: 'https://picsum.photos/600/400?random=2',
        title: 'Photo Title 2',
        description: 'Description of the photo'
    },
    {
        url: 'https://picsum.photos/600/400?random=3',
        title: 'Photo Title 3',
        description: 'Description of the photo'
    },
    {
        url: 'https://picsum.photos/600/400?random=4',
        title: 'Photo Title 4',
        description: 'Description of the photo'
    },
    {
        url: 'https://picsum.photos/600/400?random=5',
        title: 'Photo Title 5',
        description: 'Description of the photo'
    },
    {
        url: 'https://picsum.photos/600/400?random=6',
        title: 'Photo Title 6',
        description: 'Description of the photo'
    },
];

// Sample carousel images - CUSTOMIZE for each page
const carouselImages = [
    {
        url: 'https://picsum.photos/1200/800?random=10',
        title: 'Carousel Image 1',
        description: 'Detailed description of carousel image 1'
    },
    {
        url: 'https://picsum.photos/1200/800?random=11',
        title: 'Carousel Image 2',
        description: 'Detailed description of carousel image 2'
    },
    {
        url: 'https://picsum.photos/1200/800?random=12',
        title: 'Carousel Image 3',
        description: 'Detailed description of carousel image 3'
    },
    {
        url: 'https://picsum.photos/1200/800?random=13',
        title: 'Carousel Image 4',
        description: 'Detailed description of carousel image 4'
    },
];
```

## Step 5: Add Buttons to Header (in the JSX return, inside <Header>)

After the `</Subtitle>` closing tag, add:
```javascript
<ButtonGroup>
    <MediaButton onClick={() => setAlbumOpen(true)}>
        📸 View Photo Album
    </MediaButton>
    <MediaButton onClick={() => setCarouselOpen(true)}>
        🖼️ Image Carousel
    </MediaButton>
</ButtonGroup>
```

## Step 6: Add Components at End (before closing </PageContainer>)

After the `<Timeline>` component, add:
```javascript
<AnimatePresence>
    {albumOpen && (
        <PhotoAlbum
            isOpen={albumOpen}
            onClose={() => setAlbumOpen(false)}
            title="Page Title" // Change to match page
            photos={photos}
        />
    )}
</AnimatePresence>

<AnimatePresence>
    {carouselOpen && (
        <ImageCarousel
            isOpen={carouselOpen}
            onClose={() => setCarouselOpen(false)}
            title="Page Title" // Change to match page
            images={carouselImages}
        />
    )}
</AnimatePresence>
```

## Complete Example

See `/src/pages/Sony.jsx` for a complete working example.

## Notes

- Replace placeholder images (picsum.photos URLs) with real images later
- Customize photo/carousel titles and descriptions for each page topic
- The random numbers in URLs should be different for variety
- Both components support clicking to close
- Photo album shows grid, carousel shows slideshow
