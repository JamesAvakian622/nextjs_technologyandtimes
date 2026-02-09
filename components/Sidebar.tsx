'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled, { css, keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useSidebar } from '@/contexts/SidebarContext';

// TypeScript interfaces for styled component props
interface IsOpenProps {
    $isOpen?: boolean;
}

interface IsActiveProps {
    $isActive?: boolean;
    $shouldHighlight?: boolean;
}

// Configure shouldForwardProp to prevent transient props from being passed to DOM
const shouldForwardProp = (prop: string) => !prop.startsWith('$');

const SidebarContainer = styled.aside.withConfig({
    shouldForwardProp,
}) <IsOpenProps>`
  background-color: ${({ theme }) => theme.colors.surface};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: 2rem 1rem;
  min-width: 280px;
  height: calc(100vh - 73px);
  position: sticky;
  top: 73px;
  overflow-y: auto;

  @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
    position: fixed;
    left: 0;
    top: 73px;
    width: 280px;
    z-index: 999;
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }
`;

const SidebarSection = styled.div`
  margin-bottom: 0.75rem;
`;

const AccordionHeader = styled.button.withConfig({
    shouldForwardProp,
}) <IsOpenProps>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.75rem;
  background-color: ${({ theme, $isOpen }) =>
        $isOpen ? theme.colors.hover : 'transparent'};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 0.25rem;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const AccordionIcon = styled.span.withConfig({
    shouldForwardProp,
}) <IsOpenProps>`
  transition: transform 0.2s ease;
  transform: ${({ $isOpen }) => ($isOpen ? 'rotate(90deg)' : 'rotate(0deg)')};
`;

const AccordionContent = styled(motion.div)`
  overflow: hidden;
`;

const pulseAnimation = keyframes`
  0%, 100% { 
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
  }
  50% { 
    box-shadow: 0 0 0 8px rgba(59, 130, 246, 0);
  }
`;

const SidebarLink = styled(Link).withConfig({
    shouldForwardProp,
}) <IsActiveProps>`
  display: block;
  padding: 0.35rem 0.75rem 0.35rem 1.25rem;
  color: ${({ theme, $isActive }) =>
        $isActive ? theme.colors.primary : theme.colors.text};
  background-color: ${({ theme, $isActive }) =>
        $isActive ? theme.colors.hover : 'transparent'};
  border-left: 3px solid ${({ theme, $isActive }) =>
        $isActive ? theme.colors.primary : 'transparent'};
  margin-bottom: 0.1rem;
  font-weight: ${({ $isActive }) => ($isActive ? '600' : '400')};
  font-size: 0.9rem;
  transition: all 0.2s ease;

  ${({ $isActive, $shouldHighlight }) =>
        $isActive && $shouldHighlight &&
        css`
      animation: ${pulseAnimation} 1s ease-in-out 3;
    `}

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

const ExternalSidebarLink = styled.a`
  display: block;
  padding: 0.35rem 0.75rem 0.35rem 1.25rem;
  color: ${({ theme }) => theme.colors.text};
  background-color: transparent;
  border-left: 3px solid transparent;
  margin-bottom: 0.1rem;
  font-weight: 400;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  text-decoration: none;

  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

const CloseAllButton = styled.button`
  width: 100%;
  padding: 0.4rem 0.75rem;
  background-color: ${({ theme }) => theme.colors.primary};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 0;
  margin-bottom: 0.5rem;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

interface SidebarProps {
    isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
    const location = { pathname: usePathname() };
    const { openSections, toggleSection, closeAllSections } = useSidebar();
    const activeLinkRef = useRef<HTMLAnchorElement | null>(null);

    const isActive = (path: string): boolean => location.pathname === path;

    // Scroll to active link when section opens
    useEffect(() => {
        if (activeLinkRef.current) {
            const timer = setTimeout(() => {
                if (activeLinkRef.current) {
                    activeLinkRef.current.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                    });
                }
            }, 350); // Wait for accordion animation
            return () => clearTimeout(timer);
        }
    }, [location.pathname]);

    return (
        <SidebarContainer $isOpen={isOpen}>
            <CloseAllButton onClick={closeAllSections}>
                ✕ Close All Sections
            </CloseAllButton>

            {/* Timeline Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('timeline')}
                    $isOpen={openSections.timeline}
                >
                    <span>📅 Timeline</span>
                    <AccordionIcon $isOpen={openSections.timeline}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.timeline && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink
                                href="/era/1800s"
                                $isActive={isActive('/era/1800s')}
                                $shouldHighlight={isActive('/era/1800s')}
                                ref={isActive('/era/1800s') ? activeLinkRef : null}
                            >
                                1800s Era
                            </SidebarLink>
                            <SidebarLink
                                href="/era/1900"
                                $isActive={isActive('/era/1900')}
                                $shouldHighlight={isActive('/era/1900')}
                                ref={isActive('/era/1900') ? activeLinkRef : null}
                            >
                                1900-1950
                            </SidebarLink>
                            <SidebarLink
                                href="/era/1950"
                                $isActive={isActive('/era/1950')}
                                $shouldHighlight={isActive('/era/1950')}
                                ref={isActive('/era/1950') ? activeLinkRef : null}
                            >
                                1950-1990
                            </SidebarLink>
                            <SidebarLink
                                href="/era/1990"
                                $isActive={isActive('/era/1990')}
                                $shouldHighlight={isActive('/era/1990')}
                                ref={isActive('/era/1990') ? activeLinkRef : null}
                            >
                                1990-2010
                            </SidebarLink>
                            <SidebarLink
                                href="/era/2010"
                                $isActive={isActive('/era/2010')}
                                $shouldHighlight={isActive('/era/2010')}
                                ref={isActive('/era/2010') ? activeLinkRef : null}
                            >
                                2010-Present
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Animals & Nature Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('animals')}
                    $isOpen={openSections.animals}
                >
                    <span>🐾 Animals & Nature</span>
                    <AccordionIcon $isOpen={openSections.animals}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.animals && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/mammals" $isActive={isActive('/category/mammals')} $shouldHighlight={isActive('/category/mammals')} ref={isActive('/category/mammals') ? activeLinkRef : null}>
                                🦁 Mammals
                            </SidebarLink>
                            <SidebarLink href="/category/birds" $isActive={isActive('/category/birds')} $shouldHighlight={isActive('/category/birds')} ref={isActive('/category/birds') ? activeLinkRef : null}>
                                🦅 Birds
                            </SidebarLink>
                            <SidebarLink href="/category/reptiles" $isActive={isActive('/category/reptiles')} $shouldHighlight={isActive('/category/reptiles')} ref={isActive('/category/reptiles') ? activeLinkRef : null}>
                                🦎 Reptiles
                            </SidebarLink>
                            <SidebarLink href="/category/amphibians" $isActive={isActive('/category/amphibians')} $shouldHighlight={isActive('/category/amphibians')} ref={isActive('/category/amphibians') ? activeLinkRef : null}>
                                🐸 Amphibians
                            </SidebarLink>
                            <SidebarLink href="/category/fish" $isActive={isActive('/category/fish')} $shouldHighlight={isActive('/category/fish')} ref={isActive('/category/fish') ? activeLinkRef : null}>
                                🐟 Fish
                            </SidebarLink>
                            <SidebarLink href="/category/invertebrates" $isActive={isActive('/category/invertebrates')} $shouldHighlight={isActive('/category/invertebrates')} ref={isActive('/category/invertebrates') ? activeLinkRef : null}>
                                🦋 Invertebrates
                            </SidebarLink>
                            <SidebarLink href="/category/pets" $isActive={isActive('/category/pets')} $shouldHighlight={isActive('/category/pets')} ref={isActive('/category/pets') ? activeLinkRef : null}>
                                🐕 Pets
                            </SidebarLink>
                            <SidebarLink href="/category/evergreen-trees" $isActive={isActive('/category/evergreen-trees')} $shouldHighlight={isActive('/category/evergreen-trees')} ref={isActive('/category/evergreen-trees') ? activeLinkRef : null}>
                                🌲 Plants & Trees
                            </SidebarLink>
                            <SidebarLink href="/category/roses-flowers" $isActive={isActive('/category/roses-flowers')} $shouldHighlight={isActive('/category/roses-flowers')} ref={isActive('/category/roses-flowers') ? activeLinkRef : null}>
                                🌹 Flowers
                            </SidebarLink>
                            <SidebarLink href="/category/underwater-plants" $isActive={isActive('/category/underwater-plants')} $shouldHighlight={isActive('/category/underwater-plants')} ref={isActive('/category/underwater-plants') ? activeLinkRef : null}>
                                🪸 Marine Life
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Electronics Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('electronics')}
                    $isOpen={openSections.electronics}
                >
                    <span>⚡ Electronics</span>
                    <AccordionIcon $isOpen={openSections.electronics}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.electronics && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/computers" $isActive={isActive('/category/computers')} $shouldHighlight={isActive('/category/computers')} ref={isActive('/category/computers') ? activeLinkRef : null}>
                                💻 Computers
                            </SidebarLink>
                            <SidebarLink href="/category/software" $isActive={isActive('/category/software')} $shouldHighlight={isActive('/category/software')} ref={isActive('/category/software') ? activeLinkRef : null}>
                                💿 Software
                            </SidebarLink>
                            <SidebarLink href="/category/cameras" $isActive={isActive('/category/cameras')} $shouldHighlight={isActive('/category/cameras')} ref={isActive('/category/cameras') ? activeLinkRef : null}>
                                📷 Cameras
                            </SidebarLink>
                            <SidebarLink href="/category/telephones" $isActive={isActive('/category/telephones')} $shouldHighlight={isActive('/category/telephones')} ref={isActive('/category/telephones') ? activeLinkRef : null}>
                                ☎️ Telephones
                            </SidebarLink>
                            <SidebarLink href="/category/cellphones" $isActive={isActive('/category/cellphones')} $shouldHighlight={isActive('/category/cellphones')} ref={isActive('/category/cellphones') ? activeLinkRef : null}>
                                📱 Cell Phones
                            </SidebarLink>
                            <SidebarLink href="/category/handheld" $isActive={isActive('/category/handheld')} $shouldHighlight={isActive('/category/handheld')} ref={isActive('/category/handheld') ? activeLinkRef : null}>
                                🎮 Handheld Electronics
                            </SidebarLink>
                            <SidebarLink href="/category/wearables" $isActive={isActive('/category/wearables')} $shouldHighlight={isActive('/category/wearables')} ref={isActive('/category/wearables') ? activeLinkRef : null}>
                                ⌚ Wearables
                            </SidebarLink>
                            <SidebarLink href="/category/televisions" $isActive={isActive('/category/televisions')} $shouldHighlight={isActive('/category/televisions')} ref={isActive('/category/televisions') ? activeLinkRef : null}>
                                📺 Televisions
                            </SidebarLink>
                            <SidebarLink href="/category/audiovideo" $isActive={isActive('/category/audiovideo')} $shouldHighlight={isActive('/category/audiovideo')} ref={isActive('/category/audiovideo') ? activeLinkRef : null}>
                                🎵 Audio & Video
                            </SidebarLink>
                            <SidebarLink href="/category/digital-disks" $isActive={isActive('/category/digital-disks')} $shouldHighlight={isActive('/category/digital-disks')} ref={isActive('/category/digital-disks') ? activeLinkRef : null}>
                                💾 Digital Disks & Storage
                            </SidebarLink>
                            <SidebarLink href="/category/samsung" $isActive={isActive('/category/samsung')} $shouldHighlight={isActive('/category/samsung')} ref={isActive('/category/samsung') ? activeLinkRef : null}>
                                📱 Samsung (Korea)
                            </SidebarLink>
                            <SidebarLink href="/category/japanese-electronics" $isActive={isActive('/category/japanese-electronics')} $shouldHighlight={isActive('/category/japanese-electronics')} ref={isActive('/category/japanese-electronics') ? activeLinkRef : null}>
                                🇯🇵 Japanese Electronics
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Transportation Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('transportation')}
                    $isOpen={openSections.transportation}
                >
                    <span>🚗 Transportation</span>
                    <AccordionIcon $isOpen={openSections.transportation}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.transportation && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/automobiles" $isActive={isActive('/category/automobiles')} $shouldHighlight={isActive('/category/automobiles')} ref={isActive('/category/automobiles') ? activeLinkRef : null}>
                                🚙 Automobiles
                            </SidebarLink>
                            <SidebarLink href="/category/motorcycles" $isActive={isActive('/category/motorcycles')} $shouldHighlight={isActive('/category/motorcycles')} ref={isActive('/category/motorcycles') ? activeLinkRef : null}>
                                🏍️ Motorcycles
                            </SidebarLink>
                            <SidebarLink href="/category/bicycles" $isActive={isActive('/category/bicycles')} $shouldHighlight={isActive('/category/bicycles')} ref={isActive('/category/bicycles') ? activeLinkRef : null}>
                                🚴 Bicycles
                            </SidebarLink>
                            <SidebarLink href="/category/trains" $isActive={isActive('/category/trains')} $shouldHighlight={isActive('/category/trains')} ref={isActive('/category/trains') ? activeLinkRef : null}>
                                🚂 Trains & Railways
                            </SidebarLink>
                            <SidebarLink href="/category/aviation" $isActive={isActive('/category/aviation')} $shouldHighlight={isActive('/category/aviation')} ref={isActive('/category/aviation') ? activeLinkRef : null}>
                                ✈️ Aviation & Helicopters
                            </SidebarLink>
                            <SidebarLink href="/category/airlines" $isActive={isActive('/category/airlines')} $shouldHighlight={isActive('/category/airlines')} ref={isActive('/category/airlines') ? activeLinkRef : null}>
                                🛫 Airlines
                            </SidebarLink>
                            <SidebarLink href="/category/commercial" $isActive={isActive('/category/commercial')} $shouldHighlight={isActive('/category/commercial')} ref={isActive('/category/commercial') ? activeLinkRef : null}>
                                🚚 Buses, Trucks & Vans
                            </SidebarLink>
                            <SidebarLink href="/category/micromobility" $isActive={isActive('/category/micromobility')} $shouldHighlight={isActive('/category/micromobility')} ref={isActive('/category/micromobility') ? activeLinkRef : null}>
                                🛴 Scooters & Micro-Mobility
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Communications Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('communications')}
                    $isOpen={openSections.communications}
                >
                    <span>📡 Communications</span>
                    <AccordionIcon $isOpen={openSections.communications}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.communications && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/it" $isActive={isActive('/category/it')} $shouldHighlight={isActive('/category/it')} ref={isActive('/category/it') ? activeLinkRef : null}>
                                💻 Information Technology
                            </SidebarLink>
                            <SidebarLink href="/category/music" $isActive={isActive('/category/music')} $shouldHighlight={isActive('/category/music')} ref={isActive('/category/music') ? activeLinkRef : null}>
                                🎸 Music & Artists
                            </SidebarLink>
                            <SidebarLink href="/category/musical-instruments" $isActive={isActive('/category/musical-instruments')} $shouldHighlight={isActive('/category/musical-instruments')} ref={isActive('/category/musical-instruments') ? activeLinkRef : null}>
                                🎹 Musical Instruments
                            </SidebarLink>
                            <SidebarLink href="/category/communications" $isActive={isActive('/category/communications')} $shouldHighlight={isActive('/category/communications')} ref={isActive('/category/communications') ? activeLinkRef : null}>
                                📡 Communications & Media
                            </SidebarLink>
                            <SidebarLink href="/category/literature" $isActive={isActive('/category/literature')} $shouldHighlight={isActive('/category/literature')} ref={isActive('/category/literature') ? activeLinkRef : null}>
                                📚 Literature & Writers
                            </SidebarLink>
                            <SidebarLink href="/category/movies" $isActive={isActive('/category/movies')} $shouldHighlight={isActive('/category/movies')} ref={isActive('/category/movies') ? activeLinkRef : null}>
                                🎬 Movies & Actors
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Home & Lifestyle Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('homeLifestyle')}
                    $isOpen={openSections.homeLifestyle}
                >
                    <span>🏠 Home & Lifestyle</span>
                    <AccordionIcon $isOpen={openSections.homeLifestyle}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.homeLifestyle && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/medicine" $isActive={isActive('/category/medicine')} $shouldHighlight={isActive('/category/medicine')} ref={isActive('/category/medicine') ? activeLinkRef : null}>
                                💊 Medicine & Healthcare
                            </SidebarLink>
                            <SidebarLink href="/category/fashion" $isActive={isActive('/category/fashion')} $shouldHighlight={isActive('/category/fashion')} ref={isActive('/category/fashion') ? activeLinkRef : null}>
                                👗 Fashion & Clothing
                            </SidebarLink>
                            <SidebarLink href="/category/shoes" $isActive={isActive('/category/shoes')} $shouldHighlight={isActive('/category/shoes')} ref={isActive('/category/shoes') ? activeLinkRef : null}>
                                👟 Shoes & Footwear
                            </SidebarLink>
                            <SidebarLink href="/category/jewelry" $isActive={isActive('/category/jewelry')} $shouldHighlight={isActive('/category/jewelry')} ref={isActive('/category/jewelry') ? activeLinkRef : null}>
                                💎 Jewelry & Gems
                            </SidebarLink>
                            <SidebarLink href="/category/watches" $isActive={isActive('/category/watches')} $shouldHighlight={isActive('/category/watches')} ref={isActive('/category/watches') ? activeLinkRef : null}>
                                ⌚ Watches & Timepieces
                            </SidebarLink>
                            <SidebarLink href="/category/dance" $isActive={isActive('/category/dance')} $shouldHighlight={isActive('/category/dance')} ref={isActive('/category/dance') ? activeLinkRef : null}>
                                💃 Dance & Choreography
                            </SidebarLink>
                            <SidebarLink href="/category/sports" $isActive={isActive('/category/sports')} $shouldHighlight={isActive('/category/sports')} ref={isActive('/category/sports') ? activeLinkRef : null}>
                                ⚽ Sports & Fitness
                            </SidebarLink>
                            <SidebarLink href="/category/housing" $isActive={isActive('/category/housing')} $shouldHighlight={isActive('/category/housing')} ref={isActive('/category/housing') ? activeLinkRef : null}>
                                🏡 Housing & Architecture
                            </SidebarLink>
                            <SidebarLink href="/category/food" $isActive={isActive('/category/food')} $shouldHighlight={isActive('/category/food')} ref={isActive('/category/food') ? activeLinkRef : null}>
                                🍔 Food & Agriculture
                            </SidebarLink>
                            <SidebarLink href="/category/museums" $isActive={isActive('/category/museums')} $shouldHighlight={isActive('/category/museums')} ref={isActive('/category/museums') ? activeLinkRef : null}>
                                🏛️ Museums
                            </SidebarLink>
                            <SidebarLink href="/category/real-estate" $isActive={isActive('/category/real-estate')} $shouldHighlight={isActive('/category/real-estate')} ref={isActive('/category/real-estate') ? activeLinkRef : null}>
                                🏠 Real Estate & Homes
                            </SidebarLink>
                            <SidebarLink href="/category/music" $isActive={isActive('/category/music')} $shouldHighlight={isActive('/category/music')} ref={isActive('/category/music') ? activeLinkRef : null}>
                                🎸 Music & Artists
                            </SidebarLink>
                            <SidebarLink href="/category/musical-instruments" $isActive={isActive('/category/musical-instruments')} $shouldHighlight={isActive('/category/musical-instruments')} ref={isActive('/category/musical-instruments') ? activeLinkRef : null}>
                                🎹 Musical Instruments
                            </SidebarLink>
                            <SidebarLink href="/category/acoustic-instruments" $isActive={isActive('/category/acoustic-instruments')} $shouldHighlight={isActive('/category/acoustic-instruments')} ref={isActive('/category/acoustic-instruments') ? activeLinkRef : null}>
                                🎻 Acoustic & Orchestral
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Corporations & Business Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('corporations')}
                    $isOpen={openSections.corporations}
                >
                    <span>🏢 Corporations & Business</span>
                    <AccordionIcon $isOpen={openSections.corporations}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.corporations && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/corporations" $isActive={isActive('/category/corporations')} $shouldHighlight={isActive('/category/corporations')} ref={isActive('/category/corporations') ? activeLinkRef : null}>
                                🏢 Corporations
                            </SidebarLink>
                            <SidebarLink href="/category/raw-materials" $isActive={isActive('/category/raw-materials')} $shouldHighlight={isActive('/category/raw-materials')} ref={isActive('/category/raw-materials') ? activeLinkRef : null}>
                                ⛏️ Raw Materials
                            </SidebarLink>
                            <SidebarLink href="/category/executives" $isActive={isActive('/category/executives')} $shouldHighlight={isActive('/category/executives')} ref={isActive('/category/executives') ? activeLinkRef : null}>
                                👔 Executives & Leaders
                            </SidebarLink>
                            <SidebarLink href="/category/forbes500" $isActive={isActive('/category/forbes500')} $shouldHighlight={isActive('/category/forbes500')} ref={isActive('/category/forbes500') ? activeLinkRef : null}>
                                📈 Forbes 500
                            </SidebarLink>
                            <SidebarLink href="/category/wallstreet" $isActive={isActive('/category/wallstreet')} $shouldHighlight={isActive('/category/wallstreet')} ref={isActive('/category/wallstreet') ? activeLinkRef : null}>
                                🏛️ Wall Street
                            </SidebarLink>
                            <SidebarLink href="/category/markets" $isActive={isActive('/category/markets')} $shouldHighlight={isActive('/category/markets')} ref={isActive('/category/markets') ? activeLinkRef : null}>
                                🌍 International Markets
                            </SidebarLink>
                            <SidebarLink href="/category/finance" $isActive={isActive('/category/finance')} $shouldHighlight={isActive('/category/finance')} ref={isActive('/category/finance') ? activeLinkRef : null}>
                                💰 Money & Finance
                            </SidebarLink>
                            <SidebarLink href="/category/cryptocurrency" $isActive={isActive('/category/cryptocurrency')} $shouldHighlight={isActive('/category/cryptocurrency')} ref={isActive('/category/cryptocurrency') ? activeLinkRef : null}>
                                ₿ Cryptocurrency
                            </SidebarLink>
                            <SidebarLink href="/category/newspapers" $isActive={isActive('/category/newspapers')} $shouldHighlight={isActive('/category/newspapers')} ref={isActive('/category/newspapers') ? activeLinkRef : null}>
                                📰 Newspapers & Journalism
                            </SidebarLink>
                            <SidebarLink href="/category/broadcasting" $isActive={isActive('/category/broadcasting')} $shouldHighlight={isActive('/category/broadcasting')} ref={isActive('/category/broadcasting') ? activeLinkRef : null}>
                                📡 Broadcasting & Media
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Government & Politics Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('government')}
                    $isOpen={openSections.government}
                >
                    <span>🏛️ Government & Politics</span>
                    <AccordionIcon $isOpen={openSections.government}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.government && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/presidents" $isActive={isActive('/category/presidents')} $shouldHighlight={isActive('/category/presidents')} ref={isActive('/category/presidents') ? activeLinkRef : null}>
                                🇺🇸 Presidents
                            </SidebarLink>
                            <SidebarLink href="/category/federal-govt" $isActive={isActive('/category/federal-govt')} $shouldHighlight={isActive('/category/federal-govt')} ref={isActive('/category/federal-govt') ? activeLinkRef : null}>
                                🏛️ Federal Government
                            </SidebarLink>
                            <SidebarLink href="/category/states" $isActive={isActive('/category/states')} $shouldHighlight={isActive('/category/states')} ref={isActive('/category/states') ? activeLinkRef : null}>
                                🗺️ States
                            </SidebarLink>
                            <SidebarLink href="/category/congress" $isActive={isActive('/category/congress')} $shouldHighlight={isActive('/category/congress')} ref={isActive('/category/congress') ? activeLinkRef : null}>
                                ⚖️ Congress
                            </SidebarLink>
                            <SidebarLink href="/category/house-reps" $isActive={isActive('/category/house-reps')} $shouldHighlight={isActive('/category/house-reps')} ref={isActive('/category/house-reps') ? activeLinkRef : null}>
                                👥 House of Reps
                            </SidebarLink>
                            <SidebarLink href="/category/laws" $isActive={isActive('/category/laws')} $shouldHighlight={isActive('/category/laws')} ref={isActive('/category/laws') ? activeLinkRef : null}>
                                📜 Laws
                            </SidebarLink>
                            <SidebarLink href="/category/fbi" $isActive={isActive('/category/fbi')} $shouldHighlight={isActive('/category/fbi')} ref={isActive('/category/fbi') ? activeLinkRef : null}>
                                🔍 FBI
                            </SidebarLink>
                            <SidebarLink href="/category/atf" $isActive={isActive('/category/atf')} $shouldHighlight={isActive('/category/atf')} ref={isActive('/category/atf') ? activeLinkRef : null}>
                                🔫 Firearms, Tobacco & Alcohol (ATF)
                            </SidebarLink>
                            <SidebarLink href="/category/immigration" $isActive={isActive('/category/immigration')} $shouldHighlight={isActive('/category/immigration')} ref={isActive('/category/immigration') ? activeLinkRef : null}>
                                🛂 Immigration
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* History & Civilizations Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('history')}
                    $isOpen={openSections.history}
                >
                    <span>📜 History & Civilizations</span>
                    <AccordionIcon $isOpen={openSections.history}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.history && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/american-history" $isActive={isActive('/category/american-history')} $shouldHighlight={isActive('/category/american-history')} ref={isActive('/category/american-history') ? activeLinkRef : null}>
                                🦅 American History
                            </SidebarLink>
                            <SidebarLink href="/category/international-history" $isActive={isActive('/category/international-history')} $shouldHighlight={isActive('/category/international-history')} ref={isActive('/category/international-history') ? activeLinkRef : null}>
                                🌍 International History
                            </SidebarLink>
                            <SidebarLink href="/category/greek-history" $isActive={isActive('/category/greek-history')} $shouldHighlight={isActive('/category/greek-history')} ref={isActive('/category/greek-history') ? activeLinkRef : null}>
                                🏛️ Greek History
                            </SidebarLink>
                            <SidebarLink href="/category/european-history" $isActive={isActive('/category/european-history')} $shouldHighlight={isActive('/category/european-history')} ref={isActive('/category/european-history') ? activeLinkRef : null}>
                                🏰 European History
                            </SidebarLink>
                            <SidebarLink href="/category/oriental-history" $isActive={isActive('/category/oriental-history')} $shouldHighlight={isActive('/category/oriental-history')} ref={isActive('/category/oriental-history') ? activeLinkRef : null}>
                                🏯 Oriental History
                            </SidebarLink>
                            <SidebarLink href="/category/russian-history" $isActive={isActive('/category/russian-history')} $shouldHighlight={isActive('/category/russian-history')} ref={isActive('/category/russian-history') ? activeLinkRef : null}>
                                💂 Russian History
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Society & Civil Rights Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('society')}
                    $isOpen={openSections.society}
                >
                    <span>⚖️ Society & Civil Rights</span>
                    <AccordionIcon $isOpen={openSections.society}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.society && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/voting-rights" $isActive={isActive('/category/voting-rights')} $shouldHighlight={isActive('/category/voting-rights')} ref={isActive('/category/voting-rights') ? activeLinkRef : null}>
                                🗳️ Voting Rights
                            </SidebarLink>
                            <SidebarLink href="/category/sexual-revolution" $isActive={isActive('/category/sexual-revolution')} $shouldHighlight={isActive('/category/sexual-revolution')} ref={isActive('/category/sexual-revolution') ? activeLinkRef : null}>
                                ☮️ Sexual Revolution
                            </SidebarLink>
                            <SidebarLink href="/category/lgbtq-history" $isActive={isActive('/category/lgbtq-history')} $shouldHighlight={isActive('/category/lgbtq-history')} ref={isActive('/category/lgbtq-history') ? activeLinkRef : null}>
                                🏳️‍🌈 Gays & LGBTQ+
                            </SidebarLink>
                            <SidebarLink href="/category/transgender-history" $isActive={isActive('/category/transgender-history')} $shouldHighlight={isActive('/category/transgender-history')} ref={isActive('/category/transgender-history') ? activeLinkRef : null}>
                                ⚧ Transgender History
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Geography Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('geography')}
                    $isOpen={openSections.geography}
                >
                    <span>🌍 Geography</span>
                    <AccordionIcon $isOpen={openSections.geography}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.geography && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/continents" $isActive={isActive('/category/continents')} $shouldHighlight={isActive('/category/continents')} ref={isActive('/category/continents') ? activeLinkRef : null}>
                                🌎 The Continents
                            </SidebarLink>
                            <SidebarLink href="/category/africa" $isActive={isActive('/category/africa')} $shouldHighlight={isActive('/category/africa')} ref={isActive('/category/africa') ? activeLinkRef : null}>
                                🦁 Africa
                            </SidebarLink>
                            <SidebarLink href="/category/asia" $isActive={isActive('/category/asia')} $shouldHighlight={isActive('/category/asia')} ref={isActive('/category/asia') ? activeLinkRef : null}>
                                🏯 Asia
                            </SidebarLink>
                            <SidebarLink href="/category/europe" $isActive={isActive('/category/europe')} $shouldHighlight={isActive('/category/europe')} ref={isActive('/category/europe') ? activeLinkRef : null}>
                                🏰 Europe
                            </SidebarLink>
                            <SidebarLink href="/category/north-america" $isActive={isActive('/category/north-america')} $shouldHighlight={isActive('/category/north-america')} ref={isActive('/category/north-america') ? activeLinkRef : null}>
                                🗽 North America
                            </SidebarLink>
                            <SidebarLink href="/category/south-america" $isActive={isActive('/category/south-america')} $shouldHighlight={isActive('/category/south-america')} ref={isActive('/category/south-america') ? activeLinkRef : null}>
                                🌴 South America
                            </SidebarLink>
                            <SidebarLink href="/category/australia-oceania" $isActive={isActive('/category/australia-oceania')} $shouldHighlight={isActive('/category/australia-oceania')} ref={isActive('/category/australia-oceania') ? activeLinkRef : null}>
                                🦘 Australia/Oceania
                            </SidebarLink>
                            <SidebarLink href="/category/antarctica" $isActive={isActive('/category/antarctica')} $shouldHighlight={isActive('/category/antarctica')} ref={isActive('/category/antarctica') ? activeLinkRef : null}>
                                🐧 Antarctica
                            </SidebarLink>
                            <SidebarLink href="/category/oceans" $isActive={isActive('/category/oceans')} $shouldHighlight={isActive('/category/oceans')} ref={isActive('/category/oceans') ? activeLinkRef : null}>
                                🌊 The Oceans
                            </SidebarLink>
                            <SidebarLink href="/category/northern-hemisphere" $isActive={isActive('/category/northern-hemisphere')} $shouldHighlight={isActive('/category/northern-hemisphere')} ref={isActive('/category/northern-hemisphere') ? activeLinkRef : null}>
                                🧭 Northern Hemisphere
                            </SidebarLink>
                            <SidebarLink href="/category/southern-hemisphere" $isActive={isActive('/category/southern-hemisphere')} $shouldHighlight={isActive('/category/southern-hemisphere')} ref={isActive('/category/southern-hemisphere') ? activeLinkRef : null}>
                                🗺️ Southern Hemisphere
                            </SidebarLink>
                            <SidebarLink href="/category/weather" $isActive={isActive('/category/weather')} $shouldHighlight={isActive('/category/weather')} ref={isActive('/category/weather') ? activeLinkRef : null}>
                                ⛈️ Weather & Climate
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Science and Physics Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('science')}
                    $isOpen={openSections.science}
                >
                    <span>🔬 Science and Physics</span>
                    <AccordionIcon $isOpen={openSections.science}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.science && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/laws-of-physics" $isActive={isActive('/category/laws-of-physics')} $shouldHighlight={isActive('/category/laws-of-physics')} ref={isActive('/category/laws-of-physics') ? activeLinkRef : null}>
                                ⚛️ Laws of Physics
                            </SidebarLink>
                            <SidebarLink href="/category/universe" $isActive={isActive('/category/universe')} $shouldHighlight={isActive('/category/universe')} ref={isActive('/category/universe') ? activeLinkRef : null}>
                                🌌 The Universe
                            </SidebarLink>
                            <SidebarLink href="/category/telescopes" $isActive={isActive('/category/telescopes')} $shouldHighlight={isActive('/category/telescopes')} ref={isActive('/category/telescopes') ? activeLinkRef : null}>
                                🔭 Telescopes
                            </SidebarLink>
                            <SidebarLink href="/category/oceans" $isActive={isActive('/category/oceans')} $shouldHighlight={isActive('/category/oceans')} ref={isActive('/category/oceans') ? activeLinkRef : null}>
                                🌊 The Ocean
                            </SidebarLink>
                            <SidebarLink href="/category/volcanoes" $isActive={isActive('/category/volcanoes')} $shouldHighlight={isActive('/category/volcanoes')} ref={isActive('/category/volcanoes') ? activeLinkRef : null}>
                                🌋 Volcanoes
                            </SidebarLink>
                            <SidebarLink href="/category/science" $isActive={isActive('/category/science')} $shouldHighlight={isActive('/category/science')} ref={isActive('/category/science') ? activeLinkRef : null}>
                                🧪 Science
                            </SidebarLink>
                            <SidebarLink href="/category/biology-dna" $isActive={isActive('/category/biology-dna')} $shouldHighlight={isActive('/category/biology-dna')} ref={isActive('/category/biology-dna') ? activeLinkRef : null}>
                                🧬 Biology & Human DNA
                            </SidebarLink>
                            <SidebarLink href="/category/earth" $isActive={isActive('/category/earth')} $shouldHighlight={isActive('/category/earth')} ref={isActive('/category/earth') ? activeLinkRef : null}>
                                🌍 The Earth
                            </SidebarLink>
                            <SidebarLink href="/category/inventors" $isActive={isActive('/category/inventors')} $shouldHighlight={isActive('/category/inventors')} ref={isActive('/category/inventors') ? activeLinkRef : null}>
                                💡 Inventors & Scientists
                            </SidebarLink>
                            <SidebarLink href="/category/nasa" $isActive={isActive('/category/nasa')} $shouldHighlight={isActive('/category/nasa')} ref={isActive('/category/nasa') ? activeLinkRef : null}>
                                🚀 NASA
                            </SidebarLink>
                            <SidebarLink href="/category/spacex-blue-origin" $isActive={isActive('/category/spacex-blue-origin')} $shouldHighlight={isActive('/category/spacex-blue-origin')} ref={isActive('/category/spacex-blue-origin') ? activeLinkRef : null}>
                                🛰️ SpaceX & Blue Origin
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Attorney and CPAs Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('attorney')}
                    $isOpen={openSections.attorney}
                >
                    <span>⚖️ Attorney and CPAs</span>
                    <AccordionIcon $isOpen={openSections.attorney}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.attorney && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/category/attorneys" $isActive={isActive('/category/attorneys')} $shouldHighlight={isActive('/category/attorneys')} ref={isActive('/category/attorneys') ? activeLinkRef : null}>
                                ⚖️ Types of Attorneys
                            </SidebarLink>
                            <SidebarLink href="/category/injury-law" $isActive={isActive('/category/injury-law')} $shouldHighlight={isActive('/category/injury-law')} ref={isActive('/category/injury-law') ? activeLinkRef : null}>
                                🚨 Injury, Accident, Financial & Criminal
                            </SidebarLink>
                            <SidebarLink href="/category/cpa" $isActive={isActive('/category/cpa')} $shouldHighlight={isActive('/category/cpa')} ref={isActive('/category/cpa') ? activeLinkRef : null}>
                                📊 CPA
                            </SidebarLink>
                            <SidebarLink href="/category/accountants" $isActive={isActive('/category/accountants')} $shouldHighlight={isActive('/category/accountants')} ref={isActive('/category/accountants') ? activeLinkRef : null}>
                                🧮 Accountants
                            </SidebarLink>
                            <SidebarLink href="/category/filings" $isActive={isActive('/category/filings')} $shouldHighlight={isActive('/category/filings')} ref={isActive('/category/filings') ? activeLinkRef : null}>
                                📋 State and Federal Filings
                            </SidebarLink>
                            <SidebarLink href="/category/patent" $isActive={isActive('/category/patent')} $shouldHighlight={isActive('/category/patent')} ref={isActive('/category/patent') ? activeLinkRef : null}>
                                📜 Patent
                            </SidebarLink>
                            <SidebarLink href="/category/trademark" $isActive={isActive('/category/trademark')} $shouldHighlight={isActive('/category/trademark')} ref={isActive('/category/trademark') ? activeLinkRef : null}>
                                ™️ Trademark
                            </SidebarLink>
                            <SidebarLink href="/category/copyright" $isActive={isActive('/category/copyright')} $shouldHighlight={isActive('/category/copyright')} ref={isActive('/category/copyright') ? activeLinkRef : null}>
                                ©️ Copyright
                            </SidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>

            {/* Account & Info Section */}
            <SidebarSection>
                <AccordionHeader
                    onClick={() => toggleSection('info')}
                    $isOpen={openSections.info}
                >
                    <span>ℹ️ Account & Info</span>
                    <AccordionIcon $isOpen={openSections.info}>▶</AccordionIcon>
                </AccordionHeader>
                <AnimatePresence>
                    {openSections.info && (
                        <AccordionContent
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <SidebarLink href="/suggestions" $isActive={isActive('/suggestions')} $shouldHighlight={isActive('/suggestions')} ref={isActive('/suggestions') ? activeLinkRef : null}>
                                💡 Suggestions
                            </SidebarLink>
                            <SidebarLink href="/sitemap" $isActive={isActive('/sitemap')} $shouldHighlight={isActive('/sitemap')} ref={isActive('/sitemap') ? activeLinkRef : null}>
                                Site Map
                            </SidebarLink>
                            <ExternalSidebarLink href="https://www.OpticalAutomation.com/terms-of-use" target="_blank" rel="noopener noreferrer">
                                Terms of Usage
                            </ExternalSidebarLink>
                            <ExternalSidebarLink href="https://www.OpticalAutomation.com/privacy-policy" target="_blank" rel="noopener noreferrer">
                                Privacy Policy
                            </ExternalSidebarLink>
                            <ExternalSidebarLink href="https://www.OpticalAutomation.com/content-policy" target="_blank" rel="noopener noreferrer">
                                Content Policy
                            </ExternalSidebarLink>
                            <ExternalSidebarLink href="https://www.OpticalAutomation.com/cookie-policy" target="_blank" rel="noopener noreferrer">
                                Cookie Policy
                            </ExternalSidebarLink>
                        </AccordionContent>
                    )}
                </AnimatePresence>
            </SidebarSection>
        </SidebarContainer>
    );
};

export default Sidebar;
