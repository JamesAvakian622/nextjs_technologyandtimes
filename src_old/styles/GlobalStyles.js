import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    transition: background-color 0.3s ease, color 0.3s ease;
    line-height: 1.8;
    font-size: 1.25rem; /* Increased from 1.125rem to 1.25rem (20px) */
  }

  code {
    font-family: 'Fira Code', 'Courier New', monospace;
    font-size: 1.15rem;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 1.5rem;
  }

  h1 {
    font-size: clamp(3rem, 7vw, 4.5rem); /* Increased even more */
  }

  h2 {
    font-size: clamp(2.25rem, 6vw, 3.5rem); /* Increased */
  }

  h3 {
    font-size: clamp(1.75rem, 5vw, 2.75rem); /* Increased */
  }

  h4 {
    font-size: clamp(1.5rem, 4vw, 2rem);
  }

  p {
    margin-bottom: 1.5rem;
    font-size: 1.25rem; /* Increased from 1.125rem */
    line-height: 1.9;
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.secondary};
    }
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
    transition: all 0.2s ease;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Scrollbar Styles */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.surface};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 5px;

    &:hover {
      background: ${({ theme }) => theme.colors.textSecondary};
    }
  }
`;
