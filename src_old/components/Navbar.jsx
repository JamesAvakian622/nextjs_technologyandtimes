import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Nav = styled.nav`
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 3000;
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

const NavContainer = styled.div`
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Logo = styled(Link)`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const LogoTextFull = styled.span`
  @media (max-width: 350px) {
    display: none;
  }
`;

const LogoTextShort = styled.span`
  display: none;
  
  @media (max-width: 350px) {
    display: inline;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 1024px) {
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: ${({ theme }) => theme.colors.surface};
    flex-direction: column;
    padding: 1rem;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    gap: 0.5rem;
    max-height: 80vh;
    overflow-y: auto;
  }
`;

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 1.05rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const MegaMenuWrapper = styled.div`
  position: relative;

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

const MegaMenuButton = styled.button`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  font-size: 1.05rem;
  padding: 0.5rem 1.5rem;
  border-radius: 0.5rem;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
  }

  @media (max-width: 1024px) {
    width: 100%;
    justify-content: center;
  }
`;

const MegaMenuPanel = styled(motion.div)`
  position: absolute;
  top: calc(100% + 0.5rem);
  left: calc(50% - 650px);
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.75rem;
  box-shadow: ${({ theme }) => theme.shadows.xl};
  width: 95vw;
  max-width: 1400px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 2rem;
  z-index: 3001;

  @media (max-width: 1024px) {
    position: static;
    transform: none;
    width: 100%;
    max-width: 100%;
    border-radius: 0.5rem;
    margin-top: 0.5rem;
  }
`;

const MegaMenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const MegaMenuSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const MegaMenuTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
`;

const MegaMenuLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  padding: 0.4rem 0.5rem;
  border-radius: 0.35rem;
  transition: all 0.2s ease;
  display: block;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ThemeToggle = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.5rem;
  padding: 0.5rem;

  @media (max-width: 1024px) {
    display: block;
  }
`;

const UserButton = styled(Link)`
  background-color: ${({ theme }) => theme.colors.secondary};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 500;
  white-space: nowrap;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`;

const SearchInput = styled.input`
  width: 140px;
  padding: 0.35rem 0.6rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.35rem;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.8rem;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    width: 180px;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.75rem;
  }
`;

const SearchDropdown = styled(motion.div)`
  position: absolute;
  top: 100%;
  right: 0;
  width: 280px;
  max-height: 320px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.5rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  margin-top: 0.5rem;
  z-index: 3002;
`;

const SearchResult = styled.div`
  padding: 0.6rem 0.8rem;
  cursor: pointer;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  transition: background 0.15s;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SearchNoResults = styled.div`
  padding: 1rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.85rem;
`;

// Searchable pages data
const searchablePages = [
  { name: 'Home', path: '/' },
  { name: 'Master Timeline', path: '/timeline' },
  { name: 'Site Map', path: '/sitemap' },
  // Add all your pages here for search
  { name: 'Corporations', path: '/category/corporations' },
  { name: 'Raw Materials', path: '/category/raw-materials' },
  { name: 'Computers', path: '/category/computers' },
  { name: 'Automobiles', path: '/category/automobiles' },
  // ... add more as needed
];

const Navbar = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const megaMenuRef = useRef(null);

  // Filter search results
  const searchResults = searchQuery.length > 0
    ? searchablePages.filter(page =>
      page.name.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 10)
    : [];

  // Handle search result click
  const handleSearchSelect = (path) => {
    navigate(path);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Nav>
      <NavContainer>
        <Logo to="/">
          ⚡ <LogoTextFull>Technology And Times</LogoTextFull>
          <LogoTextShort>Tech N Times</LogoTextShort>
        </Logo>

        <MobileMenuButton onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </MobileMenuButton>

        <NavLinks $isOpen={isOpen}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/timeline">Timeline</NavLink>

          <MegaMenuWrapper ref={megaMenuRef}>
            <MegaMenuButton onClick={() => setMegaMenuOpen(!megaMenuOpen)}>
              📂 Categories {megaMenuOpen ? '▲' : '▼'}
            </MegaMenuButton>
            <AnimatePresence>
              {megaMenuOpen && (
                <MegaMenuPanel
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <MegaMenuGrid>
                    {/* Timeline Eras */}
                    <MegaMenuSection>
                      <MegaMenuTitle>📅 Timeline Eras</MegaMenuTitle>
                      <MegaMenuLink to="/era/1800s">1800s Era</MegaMenuLink>
                      <MegaMenuLink to="/era/1900">1900-1950</MegaMenuLink>
                      <MegaMenuLink to="/era/1950">1950-1990</MegaMenuLink>
                      <MegaMenuLink to="/era/1990">1990-2010</MegaMenuLink>
                      <MegaMenuLink to="/era/2010">2010-Present</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Animals & Nature */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🐾 Animals & Nature</MegaMenuTitle>
                      <MegaMenuLink to="/category/mammals">🦁 Mammals</MegaMenuLink>
                      <MegaMenuLink to="/category/birds">🦅 Birds</MegaMenuLink>
                      <MegaMenuLink to="/category/reptiles">🦎 Reptiles</MegaMenuLink>
                      <MegaMenuLink to="/category/amphibians">🐸 Amphibians</MegaMenuLink>
                      <MegaMenuLink to="/category/fish">🐟 Fish</MegaMenuLink>
                      <MegaMenuLink to="/category/invertebrates">🦋 Invertebrates</MegaMenuLink>
                      <MegaMenuLink to="/category/pets">🐕 Pets</MegaMenuLink>
                      <MegaMenuLink to="/category/evergreen-trees">🌲 Plants & Trees</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Electronics */}
                    <MegaMenuSection>
                      <MegaMenuTitle>⚡ Electronics</MegaMenuTitle>
                      <MegaMenuLink to="/category/computers">💻 Computers</MegaMenuLink>
                      <MegaMenuLink to="/category/software">💿 Software</MegaMenuLink>
                      <MegaMenuLink to="/category/cameras">📷 Cameras</MegaMenuLink>
                      <MegaMenuLink to="/category/telephones">☎️ Telephones</MegaMenuLink>
                      <MegaMenuLink to="/category/cellphones">📱 Cell Phones</MegaMenuLink>
                      <MegaMenuLink to="/category/televisions">📺 Televisions</MegaMenuLink>
                      <MegaMenuLink to="/category/audiovideo">🎵 Audio & Video</MegaMenuLink>
                      <MegaMenuLink to="/category/japanese-electronics">🇯🇵 Japanese Electronics</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Transportation */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🚗 Transportation</MegaMenuTitle>
                      <MegaMenuLink to="/category/automobiles">🚙 Automobiles</MegaMenuLink>
                      <MegaMenuLink to="/category/motorcycles">🏍️ Motorcycles</MegaMenuLink>
                      <MegaMenuLink to="/category/bicycles">🚴 Bicycles</MegaMenuLink>
                      <MegaMenuLink to="/category/trains">🚂 Trains</MegaMenuLink>
                      <MegaMenuLink to="/category/aviation">✈️ Aviation</MegaMenuLink>
                      <MegaMenuLink to="/category/airlines">🛫 Airlines</MegaMenuLink>
                      <MegaMenuLink to="/category/commercial">🚚 Commercial Vehicles</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Communications */}
                    <MegaMenuSection>
                      <MegaMenuTitle>📡 Communications</MegaMenuTitle>
                      <MegaMenuLink to="/category/it">💻 Information Technology</MegaMenuLink>
                      <MegaMenuLink to="/category/music">🎸 Music & Artists</MegaMenuLink>
                      <MegaMenuLink to="/category/musical-instruments">🎹 Musical Instruments</MegaMenuLink>
                      <MegaMenuLink to="/category/communications">📡 Communications & Media</MegaMenuLink>
                      <MegaMenuLink to="/category/literature">📚 Literature</MegaMenuLink>
                      <MegaMenuLink to="/category/movies">🎬 Movies & Actors</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Home & Lifestyle */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🏠 Home & Lifestyle</MegaMenuTitle>
                      <MegaMenuLink to="/category/medicine">💊 Medicine</MegaMenuLink>
                      <MegaMenuLink to="/category/fashion">👗 Fashion</MegaMenuLink>
                      <MegaMenuLink to="/category/shoes">👟 Shoes</MegaMenuLink>
                      <MegaMenuLink to="/category/jewelry">💎 Jewelry</MegaMenuLink>
                      <MegaMenuLink to="/category/sports">⚽ Sports</MegaMenuLink>
                      <MegaMenuLink to="/category/housing">🏡 Housing</MegaMenuLink>
                      <MegaMenuLink to="/category/food">🍔 Food</MegaMenuLink>
                      <MegaMenuLink to="/category/museums">🏛️ Museums</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Corporations & Business */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🏢 Corporations & Business</MegaMenuTitle>
                      <MegaMenuLink to="/category/corporations">🏢 Corporations</MegaMenuLink>
                      <MegaMenuLink to="/category/raw-materials">⛏️ Raw Materials</MegaMenuLink>
                      <MegaMenuLink to="/category/executives">👔 Executives</MegaMenuLink>
                      <MegaMenuLink to="/category/forbes500">📈 Forbes 500</MegaMenuLink>
                      <MegaMenuLink to="/category/wallstreet">🏛️ Wall Street</MegaMenuLink>
                      <MegaMenuLink to="/category/finance">💰 Finance</MegaMenuLink>
                      <MegaMenuLink to="/category/cryptocurrency">₿ Cryptocurrency</MegaMenuLink>
                      <MegaMenuLink to="/category/newspapers">📰 Newspapers</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Government & Politics */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🏛️ Government & Politics</MegaMenuTitle>
                      <MegaMenuLink to="/category/presidents">🇺🇸 Presidents</MegaMenuLink>
                      <MegaMenuLink to="/category/federal-govt">🏛️ Federal Government</MegaMenuLink>
                      <MegaMenuLink to="/category/states">🗺️ States</MegaMenuLink>
                      <MegaMenuLink to="/category/congress">⚖️ Congress</MegaMenuLink>
                      <MegaMenuLink to="/category/laws">📜 Laws</MegaMenuLink>
                      <MegaMenuLink to="/category/fbi">🔍 FBI</MegaMenuLink>
                      <MegaMenuLink to="/category/immigration">🛂 Immigration</MegaMenuLink>
                    </MegaMenuSection>

                    {/* History */}
                    <MegaMenuSection>
                      <MegaMenuTitle>📜 History & Civilizations</MegaMenuTitle>
                      <MegaMenuLink to="/category/american-history">🦅 American History</MegaMenuLink>
                      <MegaMenuLink to="/category/international-history">🌍 International</MegaMenuLink>
                      <MegaMenuLink to="/category/greek-history">🏛️ Greek History</MegaMenuLink>
                      <MegaMenuLink to="/category/european-history">🏰 European History</MegaMenuLink>
                      <MegaMenuLink to="/category/oriental-history">🏯 Oriental History</MegaMenuLink>
                      <MegaMenuLink to="/category/russian-history">💂 Russian History</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Society & Civil Rights */}
                    <MegaMenuSection>
                      <MegaMenuTitle>⚖️ Society & Civil Rights</MegaMenuTitle>
                      <MegaMenuLink to="/category/voting-rights">🗳️ Voting Rights</MegaMenuLink>
                      <MegaMenuLink to="/category/sexual-revolution">☮️ Sexual Revolution</MegaMenuLink>
                      <MegaMenuLink to="/category/lgbtq-history">🏳️‍🌈 LGBTQ+ History</MegaMenuLink>
                      <MegaMenuLink to="/category/transgender-history">⚧ Transgender History</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Geography */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🌍 Geography</MegaMenuTitle>
                      <MegaMenuLink to="/category/continents">🌎 Continents</MegaMenuLink>
                      <MegaMenuLink to="/category/africa">🦁 Africa</MegaMenuLink>
                      <MegaMenuLink to="/category/asia">🏯 Asia</MegaMenuLink>
                      <MegaMenuLink to="/category/europe">🏰 Europe</MegaMenuLink>
                      <MegaMenuLink to="/category/north-america">🗽 North America</MegaMenuLink>
                      <MegaMenuLink to="/category/oceans">🌊 Oceans</MegaMenuLink>
                      <MegaMenuLink to="/category/weather">⛈️ Weather</MegaMenuLink>
                    </MegaMenuSection>

                    {/* Science */}
                    <MegaMenuSection>
                      <MegaMenuTitle>🔬 Science & Physics</MegaMenuTitle>
                      <MegaMenuLink to="/category/physics-laws">⚛️ Laws of Physics</MegaMenuLink>
                      <MegaMenuLink to="/category/universe">🌌 The Universe</MegaMenuLink>
                      <MegaMenuLink to="/category/telescopes">🔭 Telescopes</MegaMenuLink>
                      <MegaMenuLink to="/category/sciences">🧪 Sciences</MegaMenuLink>
                      <MegaMenuLink to="/category/dna">🧬 DNA & Biology</MegaMenuLink>
                      <MegaMenuLink to="/category/earth">🌍 The Earth</MegaMenuLink>
                      <MegaMenuLink to="/category/inventors">💡 Inventors</MegaMenuLink>
                      <MegaMenuLink to="/category/nasa">🚀 NASA</MegaMenuLink>
                    </MegaMenuSection>
                  </MegaMenuGrid>
                </MegaMenuPanel>
              )}
            </AnimatePresence>
          </MegaMenuWrapper>

          <NavLink to="/sitemap">Site Map</NavLink>
        </NavLinks>

        <RightSection>
          <SearchContainer ref={searchRef}>
            <SearchInput
              type="text"
              placeholder="Search pages..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
            />
            <AnimatePresence>
              {isSearchOpen && searchQuery.length > 0 && (
                <SearchDropdown
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {searchResults.length > 0 ? (
                    searchResults.map((page) => (
                      <SearchResult
                        key={page.path}
                        onClick={() => handleSearchSelect(page.path)}
                      >
                        {page.name}
                      </SearchResult>
                    ))
                  ) : (
                    <SearchNoResults>No pages found</SearchNoResults>
                  )}
                </SearchDropdown>
              )}
            </AnimatePresence>
          </SearchContainer>
          <ThemeToggle onClick={toggleTheme}>
            {isDark ? '☀️' : '🌙'}
          </ThemeToggle>
          {user ? (
            <UserButton as="button" onClick={logout}>
              Logout ({user.username})
            </UserButton>
          ) : (
            <UserButton to="/login">Login</UserButton>
          )}
        </RightSection>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;
