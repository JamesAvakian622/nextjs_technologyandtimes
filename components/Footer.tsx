'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin-top: auto;
  padding: 3rem 2rem 2rem;
`;

const FooterContent = styled.div`
  max-width: 2400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FooterTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
`;

const FooterLink = styled(Link)`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const ExternalLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Copyright = styled.div`
  max-width: 1800px;
  margin: 2rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  
  img {
    height: 120px;
    margin: 0 auto 1rem auto;
    display: block;
  }
`;

const FooterHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const FooterHeaderTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1rem;
`;

const FooterHeaderText = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.8;
  max-width: 50%;
  margin: 0 auto;
`;

const SocialContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin: 2rem 0;
`;

const SocialIcon = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  svg {
    width: 24px;
    height: 24px;
    fill: currentColor;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterHeader>
        <FooterHeaderTitle>Technology And Times</FooterHeaderTitle>
        <FooterHeaderText>
          Exploring the evolution of the world sciences, financials, governments, and technology
          since the beginning to present day. Discover the innovations of American technology from the past to current day.
        </FooterHeaderText>
      </FooterHeader>

      <FooterContent>
        <FooterSection>
          <FooterTitle>Quick Links</FooterTitle>
          <FooterLink href="/">Home</FooterLink>
          <FooterLink href="/timeline">Timeline</FooterLink>
          <FooterLink href="/sitemap">Site Map</FooterLink>
          <FooterLink href="/login">Login</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>📅 Timeline Eras</FooterTitle>
          <FooterLink href="/era/1800s">1800s Era</FooterLink>
          <FooterLink href="/era/1900">1900-1950</FooterLink>
          <FooterLink href="/era/1950">1950-1990</FooterLink>
          <FooterLink href="/era/1990">1990-2010</FooterLink>
          <FooterLink href="/era/2010">2010-Present</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🐾 Animals & Nature</FooterTitle>
          <FooterLink href="/category/mammals">Mammals</FooterLink>
          <FooterLink href="/category/birds">Birds</FooterLink>
          <FooterLink href="/category/reptiles">Reptiles</FooterLink>
          <FooterLink href="/category/amphibians">Amphibians</FooterLink>
          <FooterLink href="/category/fish">Fish</FooterLink>
          <FooterLink href="/category/invertebrates">Invertebrates</FooterLink>
          <FooterLink href="/category/pets">Pets</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>⚡ Electronics</FooterTitle>
          <FooterLink href="/category/computers">Computers</FooterLink>
          <FooterLink href="/category/cameras">Cameras</FooterLink>
          <FooterLink href="/category/telephones">Telephones</FooterLink>
          <FooterLink href="/category/cellphones">Cell Phones</FooterLink>
          <FooterLink href="/category/televisions">Televisions</FooterLink>
          <FooterLink href="/category/audiovideo">Audio & Video</FooterLink>
          <FooterLink href="/category/digital-disks">Digital Disks</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🚗 Transportation</FooterTitle>
          <FooterLink href="/category/automobiles">Automobiles</FooterLink>
          <FooterLink href="/category/motorcycles">Motorcycles</FooterLink>
          <FooterLink href="/category/bicycles">Bicycles</FooterLink>
          <FooterLink href="/category/trains">Trains</FooterLink>
          <FooterLink href="/category/aviation">Aviation</FooterLink>
          <FooterLink href="/category/airlines">Airlines</FooterLink>
          <FooterLink href="/category/commercial">Commercial</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>📡 Communications</FooterTitle>
          <FooterLink href="/category/it">Information Technology</FooterLink>
          <FooterLink href="/category/music">Music & Artists</FooterLink>
          <FooterLink href="/category/communications">Communications</FooterLink>
          <FooterLink href="/category/literature">Literature</FooterLink>
          <FooterLink href="/category/movies">Movies & Actors</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🏠 Home & Lifestyle</FooterTitle>
          <FooterLink href="/category/medicine">Medicine</FooterLink>
          <FooterLink href="/category/fashion">Fashion</FooterLink>
          <FooterLink href="/category/sports">Sports</FooterLink>
          <FooterLink href="/category/housing">Housing</FooterLink>
          <FooterLink href="/category/food">Food</FooterLink>
          <FooterLink href="/category/museums">Museums</FooterLink>
          <FooterLink href="/category/jewelry">Jewelry</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🏢 Corporations</FooterTitle>
          <FooterLink href="/category/corporations">Corporations</FooterLink>
          <FooterLink href="/category/raw-materials">Raw Materials</FooterLink>
          <FooterLink href="/category/executives">Executives</FooterLink>
          <FooterLink href="/category/forbes500">Forbes 500</FooterLink>
          <FooterLink href="/category/wallstreet">Wall Street</FooterLink>
          <FooterLink href="/category/markets">Markets</FooterLink>
          <FooterLink href="/category/finance">Finance</FooterLink>
          <FooterLink href="/category/cryptocurrency">Cryptocurrency</FooterLink>
          <FooterLink href="/category/newspapers">Newspapers</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🏛️ Government</FooterTitle>
          <FooterLink href="/category/presidents">Presidents</FooterLink>
          <FooterLink href="/category/federal-govt">Federal Government</FooterLink>
          <FooterLink href="/category/states">States</FooterLink>
          <FooterLink href="/category/congress">Congress</FooterLink>
          <FooterLink href="/category/house-reps">House of Reps</FooterLink>
          <FooterLink href="/category/laws">Laws</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>📜 History</FooterTitle>
          <FooterLink href="/category/american-history">American History</FooterLink>
          <FooterLink href="/category/international-history">International</FooterLink>
          <FooterLink href="/category/greek-history">Greek History</FooterLink>
          <FooterLink href="/category/european-history">European History</FooterLink>
          <FooterLink href="/category/oriental-history">Oriental History</FooterLink>
          <FooterLink href="/category/russian-history">Russian History</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>⚖️ Society</FooterTitle>
          <FooterLink href="/category/voting-rights">Voting Rights</FooterLink>
          <FooterLink href="/category/sexual-revolution">Sexual Revolution</FooterLink>
          <FooterLink href="/category/lgbtq-history">LGBTQ+ History</FooterLink>
          <FooterLink href="/category/transgender-history">Transgender History</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🌍 Geography</FooterTitle>
          <FooterLink href="/category/continents">Continents</FooterLink>
          <FooterLink href="/category/africa">Africa</FooterLink>
          <FooterLink href="/category/asia">Asia</FooterLink>
          <FooterLink href="/category/europe">Europe</FooterLink>
          <FooterLink href="/category/north-america">North America</FooterLink>
          <FooterLink href="/category/south-america">South America</FooterLink>
          <FooterLink href="/category/oceans">Oceans</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>🔬 Science</FooterTitle>
          <FooterLink href="/category/laws-of-physics">Laws of Physics</FooterLink>
          <FooterLink href="/category/universe">The Universe</FooterLink>
          <FooterLink href="/category/science">Science</FooterLink>
          <FooterLink href="/category/biology-dna">DNA & Biology</FooterLink>
          <FooterLink href="/category/earth">The Earth</FooterLink>
          <FooterLink href="/category/nasa">NASA</FooterLink>
          <FooterLink href="/category/inventors">Inventors</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>⚖️ Attorney and CPAs</FooterTitle>
          <FooterLink href="/category/attorneys">Types of Attorneys</FooterLink>
          <FooterLink href="/category/injury-law">Injury & Accident</FooterLink>
          <FooterLink href="/category/cpa">CPA</FooterLink>
          <FooterLink href="/category/accountants">Accountants</FooterLink>
          <FooterLink href="/category/filings">State & Federal Filings</FooterLink>
          <FooterLink href="/category/patent">Patent</FooterLink>
          <FooterLink href="/category/trademark">Trademark</FooterLink>
          <FooterLink href="/category/copyright">Copyright</FooterLink>
        </FooterSection>

        <FooterSection>
          <FooterTitle>📋 Legal</FooterTitle>
          <ExternalLink href="https://www.OpticalAutomation.com/terms-of-use" target="_blank" rel="noopener noreferrer">Terms of Usage</ExternalLink>
          <ExternalLink href="https://www.OpticalAutomation.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</ExternalLink>
          <ExternalLink href="https://www.OpticalAutomation.com/content-policy" target="_blank" rel="noopener noreferrer">Content Policy</ExternalLink>
          <ExternalLink href="https://www.OpticalAutomation.com/cookie-policy" target="_blank" rel="noopener noreferrer">Cookie Policy</ExternalLink>
        </FooterSection>
      </FooterContent>

      <SocialContainer>
        <SocialIcon href="https://www.youtube.com/channel/UCP_BOkuaxKZsC9IxNDr_U1Q" target="_blank" aria-label="YouTube">
          <svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
        </SocialIcon>
        <SocialIcon href="https://www.facebook.com/profile.php?id=61585668745327" target="_blank" aria-label="Facebook">
          <svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
        </SocialIcon>
        <SocialIcon href="https://x.com/javakian2025" target="_blank" aria-label="X (Twitter)">
          <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
        </SocialIcon>
        <SocialIcon href="https://www.linkedin.com/company/optical-automation/posts/?feedView=all" target="_blank" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
        </SocialIcon>
        <SocialIcon href="https://github.com/opticalautomation" target="_blank" aria-label="GitHub">
          <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
        </SocialIcon>
        <SocialIcon href="mailto:opticalautomation2025@gmail.com" aria-label="Email">
          <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
        </SocialIcon>
      </SocialContainer>

      <Copyright>
        <img src="/opauto.png" alt="Optical Automation" />
        <p>&copy; {new Date().getFullYear()} Technology And Times. All rights reserved.</p>
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;
