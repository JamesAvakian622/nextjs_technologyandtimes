'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { useTheme } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { SidebarProvider } from '@/contexts/SidebarContext';
import { GlobalStyles } from '@/lib/GlobalStyles';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const LayoutContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  min-width: 0;
`;

const SidebarToggle = styled.button`
  display: none;
  position: fixed;
  bottom: 1rem;
  left: 1rem;
  z-index: 1000;
  padding: 0.75rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 1.25rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};

  @media (max-width: 768px) {
    display: block;
  }
`;

interface ClientLayoutProps {
    children: React.ReactNode;
}

const LayoutContent: React.FC<ClientLayoutProps> = ({ children }) => {
    const { theme, mounted } = useTheme();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Prevent hydration mismatch by not rendering until mounted
    if (!mounted) {
        return null;
    }

    return (
        <StyledThemeProvider theme={theme}>
            <GlobalStyles />
            <SidebarProvider>
                <LayoutContainer>
                    <Navbar />
                    <ContentWrapper>
                        <Sidebar isOpen={sidebarOpen} />
                        <Main>
                            {children}
                        </Main>
                    </ContentWrapper>
                    <Footer />
                    <SidebarToggle onClick={() => setSidebarOpen(!sidebarOpen)}>
                        {sidebarOpen ? '✕' : '☰'}
                    </SidebarToggle>
                </LayoutContainer>
            </SidebarProvider>
        </StyledThemeProvider>
    );
};

const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
    return (
        <AuthProvider>
            <LayoutContent>{children}</LayoutContent>
        </AuthProvider>
    );
};

export default ClientLayout;
