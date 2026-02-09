import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import SEO from '../components/SEO';

const PageContainer = styled.div`
  max-width: 1800px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Section = styled.section`
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const LinkList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
`;

const SitemapLink = styled(Link)`
  display: block;
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

const SiteMap = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <PageContainer>
      <SEO
        title="Site Map"
        description="Complete site map of Technology And Times - navigate all pages and content"
      />

      <Title>Site Map</Title>

      <Section>
        <SectionTitle>Main Pages</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/">Home</SitemapLink></li>
          <li><SitemapLink to="/login">Login / Register</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>Timeline Eras</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/era/1800s">1800s Era</SitemapLink></li>
          <li><SitemapLink to="/era/1900">1900-1950 Era</SitemapLink></li>
          <li><SitemapLink to="/era/1950">1950-1990 Era</SitemapLink></li>
          <li><SitemapLink to="/era/1990">1990-2010 Era</SitemapLink></li>
          <li><SitemapLink to="/era/2010">2010-Present Era</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>Categories</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/category/computers">💻 Electronics</SitemapLink></li>
          <li><SitemapLink to="/category/automobiles">🚗 Transportation</SitemapLink></li>
          <li><SitemapLink to="/category/it">📡 Communications</SitemapLink></li>
          <li><SitemapLink to="/category/medicine">🏠 Home & Lifestyle</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>🐾 Animals & Nature</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/category/mammals">🦁 Mammals - Warm-blooded, fur/hair, live birth</SitemapLink></li>
          <li><SitemapLink to="/category/birds">🦅 Birds - Feathers, eggs, most can fly</SitemapLink></li>
          <li><SitemapLink to="/category/reptiles">🦎 Reptiles - Cold-blooded, scales, lay eggs</SitemapLink></li>
          <li><SitemapLink to="/category/amphibians">🐸 Amphibians - Water & land, moist skin</SitemapLink></li>
          <li><SitemapLink to="/category/fish">🐟 Fish - Gills, scales, live in water</SitemapLink></li>
          <li><SitemapLink to="/category/invertebrates">🦋 Invertebrates - No backbone, 97% of species</SitemapLink></li>
          <li><SitemapLink to="/category/pets">🐕 Pets</SitemapLink></li>
          <li><SitemapLink to="/category/evergreen-trees">🌲 Plants & Trees</SitemapLink></li>
          <li><SitemapLink to="/category/roses-flowers">🌹 Flowers</SitemapLink></li>
          <li><SitemapLink to="/category/underwater-plants">🪸 Marine Life</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>🏢 Corporations & Business</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/category/corporations">🏢 Corporations</SitemapLink></li>
          <li><SitemapLink to="/category/raw-materials">⛏️ Raw Materials</SitemapLink></li>
          <li><SitemapLink to="/category/executives">👔 Executives & Leaders</SitemapLink></li>
          <li><SitemapLink to="/category/forbes500">📈 Forbes 500</SitemapLink></li>
          <li><SitemapLink to="/category/wallstreet">🏛️ Wall Street</SitemapLink></li>
          <li><SitemapLink to="/category/markets">🌍 International Markets</SitemapLink></li>
          <li><SitemapLink to="/category/finance">💰 Money & Finance</SitemapLink></li>
          <li><SitemapLink to="/category/cryptocurrency">₿ Cryptocurrency</SitemapLink></li>
          <li><SitemapLink to="/category/newspapers">📰 Newspapers & Journalism</SitemapLink></li>
          <li><SitemapLink to="/category/broadcasting">📡 Broadcasting & Media</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>🏛️ Government & Politics</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/category/presidents">🇺🇸 Presidents</SitemapLink></li>
          <li><SitemapLink to="/category/federal-govt">🏛️ Federal Government</SitemapLink></li>
          <li><SitemapLink to="/category/states">🗺️ States</SitemapLink></li>
          <li><SitemapLink to="/category/congress">⚖️ Congress</SitemapLink></li>
          <li><SitemapLink to="/category/house-reps">👥 House of Representatives</SitemapLink></li>
          <li><SitemapLink to="/category/laws">📜 Laws</SitemapLink></li>
          <li><SitemapLink to="/category/fbi">🔍 FBI</SitemapLink></li>
          <li><SitemapLink to="/category/atf">🔫 Firearms, Tobacco & Alcohol (ATF)</SitemapLink></li>
          <li><SitemapLink to="/category/immigration">🛂 Immigration</SitemapLink></li>
        </LinkList>
      </Section>

      <Section>
        <SectionTitle>Legal & Information</SectionTitle>
        <LinkList>
          <li><SitemapLink to="/terms">Terms of Use</SitemapLink></li>
          <li><SitemapLink to="/privacy">Privacy Policy</SitemapLink></li>
          <li><SitemapLink to="/content-policy">Content Policy</SitemapLink></li>
          <li><SitemapLink to="/sitemap">Site Map</SitemapLink></li>
        </LinkList>
      </Section>
    </PageContainer>
  );
};

export default SiteMap;
