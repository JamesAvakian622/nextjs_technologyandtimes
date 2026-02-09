'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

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

const ExternalLink = styled.a`
  display: block;
  padding: 1rem;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

export default function SiteMapPage() {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <PageContainer>
            <Title>Site Map</Title>

            <Section>
                <SectionTitle>Main Pages</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/">Home</SitemapLink></li>
                    <li><SitemapLink href="/login">Login / Register</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>Timeline Eras</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/era/1800s">1800s Era</SitemapLink></li>
                    <li><SitemapLink href="/era/1900">1900-1950 Era</SitemapLink></li>
                    <li><SitemapLink href="/era/1950">1950-1990 Era</SitemapLink></li>
                    <li><SitemapLink href="/era/1990">1990-2010 Era</SitemapLink></li>
                    <li><SitemapLink href="/era/2010">2010-Present Era</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>📱 Electronics</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/computers">💻 Computers</SitemapLink></li>
                    <li><SitemapLink href="/category/software">💿 Software</SitemapLink></li>
                    <li><SitemapLink href="/category/cellphones">📱 Cell Phones</SitemapLink></li>
                    <li><SitemapLink href="/category/televisions">📺 Televisions</SitemapLink></li>
                    <li><SitemapLink href="/category/cameras">📷 Cameras</SitemapLink></li>
                    <li><SitemapLink href="/category/audiovideo">🎧 Audio/Video</SitemapLink></li>
                    <li><SitemapLink href="/category/handheld">📟 Handheld Devices</SitemapLink></li>
                    <li><SitemapLink href="/category/wearables">⌚ Wearables</SitemapLink></li>
                    <li><SitemapLink href="/category/digital-disks">💿 Digital Disks</SitemapLink></li>
                    <li><SitemapLink href="/category/telephones">☎️ Telephones</SitemapLink></li>
                    <li><SitemapLink href="/category/samsung">📱 Samsung</SitemapLink></li>
                    <li><SitemapLink href="/category/japanese-electronics">🇯🇵 Japanese Electronics</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🐾 Animals & Nature</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/mammals">🦁 Mammals</SitemapLink></li>
                    <li><SitemapLink href="/category/birds">🦅 Birds</SitemapLink></li>
                    <li><SitemapLink href="/category/reptiles">🦎 Reptiles</SitemapLink></li>
                    <li><SitemapLink href="/category/amphibians">🐸 Amphibians</SitemapLink></li>
                    <li><SitemapLink href="/category/fish">🐟 Fish</SitemapLink></li>
                    <li><SitemapLink href="/category/invertebrates">🦋 Invertebrates</SitemapLink></li>
                    <li><SitemapLink href="/category/pets">🐕 Pets</SitemapLink></li>
                    <li><SitemapLink href="/category/dinosaurs">🦖 Dinosaurs</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🌿 Plants & Botany</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/roses-flowers">🌹 Roses & Flowers</SitemapLink></li>
                    <li><SitemapLink href="/category/evergreen-trees">🌲 Evergreen Trees</SitemapLink></li>
                    <li><SitemapLink href="/category/underwater-plants">🌿 Underwater Plants</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🚗 Transportation</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/automobiles">🚗 Automobiles</SitemapLink></li>
                    <li><SitemapLink href="/category/automakers">🏭 Automakers</SitemapLink></li>
                    <li><SitemapLink href="/category/motorcycles">🏍️ Motorcycles</SitemapLink></li>
                    <li><SitemapLink href="/category/aviation">✈️ Aviation</SitemapLink></li>
                    <li><SitemapLink href="/category/airlines">🛫 Airlines</SitemapLink></li>
                    <li><SitemapLink href="/category/trains">🚂 Trains</SitemapLink></li>
                    <li><SitemapLink href="/category/bicycles">🚲 Bicycles</SitemapLink></li>
                    <li><SitemapLink href="/category/electric-vehicles">⚡ Electric Vehicles</SitemapLink></li>
                    <li><SitemapLink href="/category/micromobility">🛴 Micromobility</SitemapLink></li>
                    <li><SitemapLink href="/category/commercial">🚛 Commercial Vehicles</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>📡 Communications</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/communications">📡 Communications</SitemapLink></li>
                    <li><SitemapLink href="/category/internet">🌐 Internet</SitemapLink></li>
                    <li><SitemapLink href="/category/it">💻 IT</SitemapLink></li>
                    <li><SitemapLink href="/category/social-media">📱 Social Media</SitemapLink></li>
                    <li><SitemapLink href="/category/broadcasting">📺 Broadcasting</SitemapLink></li>
                    <li><SitemapLink href="/category/newspapers">📰 Newspapers</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🎵 Music & Entertainment</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/music">🎵 Music</SitemapLink></li>
                    <li><SitemapLink href="/category/musical-instruments">🎸 Musical Instruments</SitemapLink></li>
                    <li><SitemapLink href="/category/acoustic-instruments">🎻 Acoustic Instruments</SitemapLink></li>
                    <li><SitemapLink href="/category/movies">🎬 Movies</SitemapLink></li>
                    <li><SitemapLink href="/category/video-games">🎮 Video Games</SitemapLink></li>
                    <li><SitemapLink href="/category/dance">💃 Dance</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🏠 Home & Lifestyle</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/housing">🏠 Housing</SitemapLink></li>
                    <li><SitemapLink href="/category/real-estate">🏡 Real Estate</SitemapLink></li>
                    <li><SitemapLink href="/category/food">🍔 Food</SitemapLink></li>
                    <li><SitemapLink href="/category/cuisine">🍽️ Cuisine</SitemapLink></li>
                    <li><SitemapLink href="/category/fashion">👗 Fashion</SitemapLink></li>
                    <li><SitemapLink href="/category/shoes">👟 Shoes</SitemapLink></li>
                    <li><SitemapLink href="/category/jewelry">💎 Jewelry</SitemapLink></li>
                    <li><SitemapLink href="/category/watches">⌚ Watches</SitemapLink></li>
                    <li><SitemapLink href="/category/travel">✈️ Travel</SitemapLink></li>
                    <li><SitemapLink href="/category/sports">⚽ Sports</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🎨 Arts & Culture</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/art">🎨 Art</SitemapLink></li>
                    <li><SitemapLink href="/category/literature">📚 Literature</SitemapLink></li>
                    <li><SitemapLink href="/category/museums">🏛️ Museums</SitemapLink></li>
                    <li><SitemapLink href="/category/philosophy">🤔 Philosophy</SitemapLink></li>
                    <li><SitemapLink href="/category/religion">⛪ Religion</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🔬 Science & Technology</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/science">🔬 Science</SitemapLink></li>
                    <li><SitemapLink href="/category/laws-of-physics">⚛️ Laws of Physics</SitemapLink></li>
                    <li><SitemapLink href="/category/physics">⚛️ Physics</SitemapLink></li>
                    <li><SitemapLink href="/category/chemistry">🧪 Chemistry</SitemapLink></li>
                    <li><SitemapLink href="/category/biology">🧬 Biology</SitemapLink></li>
                    <li><SitemapLink href="/category/biology-dna">🧬 Biology & Human DNA</SitemapLink></li>
                    <li><SitemapLink href="/category/mathematics">📐 Mathematics</SitemapLink></li>
                    <li><SitemapLink href="/category/medicine">💊 Medicine</SitemapLink></li>
                    <li><SitemapLink href="/category/healthcare">🏥 Healthcare</SitemapLink></li>
                    <li><SitemapLink href="/category/education">🎓 Education</SitemapLink></li>
                    <li><SitemapLink href="/category/artificial-intelligence">🤖 Artificial Intelligence</SitemapLink></li>
                    <li><SitemapLink href="/category/robotics">🦾 Robotics</SitemapLink></li>
                    <li><SitemapLink href="/category/inventors">💡 Inventors & Scientists</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🚀 Space & Astronomy</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/astronomy">🔭 Astronomy</SitemapLink></li>
                    <li><SitemapLink href="/category/universe">🌌 The Universe</SitemapLink></li>
                    <li><SitemapLink href="/category/space-exploration">🚀 Space Exploration</SitemapLink></li>
                    <li><SitemapLink href="/category/nasa">🚀 NASA</SitemapLink></li>
                    <li><SitemapLink href="/category/spacex-blue-origin">🚀 SpaceX & Blue Origin</SitemapLink></li>
                    <li><SitemapLink href="/category/telescopes">🔭 Telescopes</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🌍 Geography & Continents</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/continents">🌍 The Continents</SitemapLink></li>
                    <li><SitemapLink href="/category/africa">🌍 Africa</SitemapLink></li>
                    <li><SitemapLink href="/category/asia">🏯 Asia</SitemapLink></li>
                    <li><SitemapLink href="/category/europe">🏰 Europe</SitemapLink></li>
                    <li><SitemapLink href="/category/north-america">🗽 North America</SitemapLink></li>
                    <li><SitemapLink href="/category/south-america">🌎 South America</SitemapLink></li>
                    <li><SitemapLink href="/category/australia-oceania">🦘 Australia/Oceania</SitemapLink></li>
                    <li><SitemapLink href="/category/antarctica">🐧 Antarctica</SitemapLink></li>
                    <li><SitemapLink href="/category/oceans">🌊 The Oceans</SitemapLink></li>
                    <li><SitemapLink href="/category/mountains">🏔️ Mountains</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🌦️ Earth Science</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/earth">🌍 The Earth</SitemapLink></li>
                    <li><SitemapLink href="/category/weather">🌦️ Weather & Climate</SitemapLink></li>
                    <li><SitemapLink href="/category/volcanoes">🌋 Volcanoes</SitemapLink></li>
                    <li><SitemapLink href="/category/environment">🌱 Environment</SitemapLink></li>
                    <li><SitemapLink href="/category/renewable-energy">♻️ Renewable Energy</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>📜 History</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/american-history">🦅 American History</SitemapLink></li>
                    <li><SitemapLink href="/category/international-history">🌐 International History</SitemapLink></li>
                    <li><SitemapLink href="/category/greek-history">🏛️ Greek History</SitemapLink></li>
                    <li><SitemapLink href="/category/european-history">🏰 European History</SitemapLink></li>
                    <li><SitemapLink href="/category/oriental-history">🏯 Oriental History</SitemapLink></li>
                    <li><SitemapLink href="/category/russian-history">🪆 Russian History</SitemapLink></li>
                    <li><SitemapLink href="/category/natural-history">🦣 Natural History</SitemapLink></li>
                    <li><SitemapLink href="/category/civilizations">🏺 Civilizations</SitemapLink></li>
                    <li><SitemapLink href="/category/wars">⚔️ Wars</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>✊ Civil & Human Rights</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/civil-rights">✊ Civil Rights</SitemapLink></li>
                    <li><SitemapLink href="/category/human-rights">🌍 Human Rights</SitemapLink></li>
                    <li><SitemapLink href="/category/voting-rights">🗳️ Voting Rights</SitemapLink></li>
                    <li><SitemapLink href="/category/lgbtq-history">🏳️‍🌈 Gays & LGBTQ+</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🏢 Corporations & Business</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/corporations">🏢 Corporations</SitemapLink></li>
                    <li><SitemapLink href="/category/tech-giants">💻 Tech Giants</SitemapLink></li>
                    <li><SitemapLink href="/category/forbes500">📈 Forbes 500</SitemapLink></li>
                    <li><SitemapLink href="/category/wallstreet">🏛️ Wall Street</SitemapLink></li>
                    <li><SitemapLink href="/category/markets">🌍 International Markets</SitemapLink></li>
                    <li><SitemapLink href="/category/banks">🏦 Banks</SitemapLink></li>
                    <li><SitemapLink href="/category/cryptocurrency">₿ Cryptocurrency</SitemapLink></li>
                    <li><SitemapLink href="/category/finance">💰 Money & Finance</SitemapLink></li>
                    <li><SitemapLink href="/category/raw-materials">⛏️ Raw Materials</SitemapLink></li>
                    <li><SitemapLink href="/category/executives">👔 Executives & Leaders</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>🏛️ Government & Politics</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/presidents">🇺🇸 Presidents</SitemapLink></li>
                    <li><SitemapLink href="/category/federal-govt">🏛️ Federal Government</SitemapLink></li>
                    <li><SitemapLink href="/category/us-government">🏛️ US Government</SitemapLink></li>
                    <li><SitemapLink href="/category/states">🗺️ States</SitemapLink></li>
                    <li><SitemapLink href="/category/congress">⚖️ Congress</SitemapLink></li>
                    <li><SitemapLink href="/category/house-reps">👥 House of Representatives</SitemapLink></li>
                    <li><SitemapLink href="/category/laws">📜 Laws</SitemapLink></li>
                    <li><SitemapLink href="/category/fbi">🔍 FBI</SitemapLink></li>
                    <li><SitemapLink href="/category/atf">🔫 ATF</SitemapLink></li>
                    <li><SitemapLink href="/category/immigration">🛂 Immigration</SitemapLink></li>
                    <li><SitemapLink href="/category/world-governments">🌍 World Governments</SitemapLink></li>
                    <li><SitemapLink href="/category/weapons">⚔️ Weapons & Defense</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>⚖️ Legal & Professional Services</SectionTitle>
                <LinkList>
                    <li><SitemapLink href="/category/attorneys">⚖️ Types of Attorneys</SitemapLink></li>
                    <li><SitemapLink href="/category/injury-law">🏥 Injury, Accident, Financial & Criminal</SitemapLink></li>
                    <li><SitemapLink href="/category/cpa">📊 CPA</SitemapLink></li>
                    <li><SitemapLink href="/category/accountants">🧮 Accountants</SitemapLink></li>
                    <li><SitemapLink href="/category/filings">📁 State and Federal Filings</SitemapLink></li>
                    <li><SitemapLink href="/category/patent">📜 Patent</SitemapLink></li>
                    <li><SitemapLink href="/category/trademark">™️ Trademark</SitemapLink></li>
                    <li><SitemapLink href="/category/copyright">©️ Copyright</SitemapLink></li>
                </LinkList>
            </Section>

            <Section>
                <SectionTitle>Legal & Information</SectionTitle>
                <LinkList>
                    <li><ExternalLink href="https://www.OpticalAutomation.com/terms-of-use" target="_blank" rel="noopener noreferrer">Terms of Usage</ExternalLink></li>
                    <li><ExternalLink href="https://www.OpticalAutomation.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</ExternalLink></li>
                    <li><ExternalLink href="https://www.OpticalAutomation.com/content-policy" target="_blank" rel="noopener noreferrer">Content Policy</ExternalLink></li>
                    <li><ExternalLink href="https://www.OpticalAutomation.com/cookie-policy" target="_blank" rel="noopener noreferrer">Cookie Policy</ExternalLink></li>
                    <li><SitemapLink href="/sitemap">Site Map</SitemapLink></li>
                </LinkList>
            </Section>
        </PageContainer>
    );
}
