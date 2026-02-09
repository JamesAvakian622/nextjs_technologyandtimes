import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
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
  bottom: 2rem;
  left: 1rem;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 1rem;
  border-radius: 50%;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  z-index: 1000;
  font-size: 1.25rem;

  @media (max-width: 768px) {
    display: block;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
    transform: scale(1.1);
  }
`;

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <LayoutContainer>
            <Navbar />
            <ContentWrapper>
                <Sidebar isOpen={sidebarOpen} />
                <Main>
                    <Outlet />
                </Main>
            </ContentWrapper>
            <Footer />
            <SidebarToggle onClick={() => setSidebarOpen(!sidebarOpen)}>
                {sidebarOpen ? '✕' : '☰'}
            </SidebarToggle>
        </LayoutContainer>
    );
};

export default Layout;
