'use client';

import React, { createContext, useContext, useState, useCallback, useLayoutEffect, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface SidebarSections {
    timeline: boolean;
    animals: boolean;
    electronics: boolean;
    transportation: boolean;
    communications: boolean;
    homeLifestyle: boolean;
    corporations: boolean;
    government: boolean;
    history: boolean;
    society: boolean;
    geography: boolean;
    science: boolean;
    attorney: boolean;
    info: boolean;
}

interface SidebarContextType {
    openSections: SidebarSections;
    openSection: (sectionKey: keyof SidebarSections) => void;
    closeAllSections: () => void;
    toggleSection: (sectionKey: keyof SidebarSections) => void;
    routeToSection: Record<string, keyof SidebarSections>;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// Mapping of routes to their parent sidebar sections
const routeToSection: Record<string, keyof SidebarSections> = {
    // Timeline
    '/era/1800s': 'timeline',
    '/era/1900': 'timeline',
    '/era/1950': 'timeline',
    '/era/1990': 'timeline',
    '/era/2010': 'timeline',

    // Animals & Nature
    '/category/mammals': 'animals',
    '/category/birds': 'animals',
    '/category/reptiles': 'animals',
    '/category/amphibians': 'animals',
    '/category/fish': 'animals',
    '/category/invertebrates': 'animals',
    '/category/pets': 'animals',
    '/category/evergreen-trees': 'animals',
    '/category/roses-flowers': 'animals',
    '/category/underwater-plants': 'animals',

    // Electronics
    '/category/computers': 'electronics',
    '/category/software': 'electronics',
    '/category/cameras': 'electronics',
    '/category/telephones': 'electronics',
    '/category/cellphones': 'electronics',
    '/category/handheld': 'electronics',
    '/category/televisions': 'electronics',
    '/category/audiovideo': 'electronics',
    '/category/digital-disks': 'electronics',
    '/category/samsung': 'electronics',
    '/category/japanese-electronics': 'electronics',
    '/category/sony': 'electronics',
    '/category/matsushita': 'electronics',
    '/category/mitsubishi': 'electronics',
    '/category/toshiba': 'electronics',
    '/category/hitachi': 'electronics',
    '/category/fujitsu': 'electronics',
    '/category/nec': 'electronics',
    '/category/murata': 'electronics',
    '/category/tokyo-electron': 'electronics',
    '/category/sumitomo-electric': 'electronics',

    // Transportation
    '/category/automobiles': 'transportation',
    '/category/motorcycles': 'transportation',
    '/category/bicycles': 'transportation',
    '/category/trains': 'transportation',
    '/category/aviation': 'transportation',
    '/category/airlines': 'transportation',
    '/category/commercial': 'transportation',
    '/category/micromobility': 'transportation',

    // Communications
    '/category/it': 'communications',
    '/category/music': 'communications',
    '/category/musical-instruments': 'communications',
    '/category/communications': 'communications',
    '/category/literature': 'communications',
    '/category/movies': 'communications',

    // Home & Lifestyle
    '/category/medicine': 'homeLifestyle',
    '/category/fashion': 'homeLifestyle',
    '/category/clothing': 'homeLifestyle',
    '/category/shoes': 'homeLifestyle',
    '/category/jewelry': 'homeLifestyle',
    '/category/watches': 'homeLifestyle',
    '/category/dance': 'homeLifestyle',
    '/category/sports': 'homeLifestyle',
    '/category/housing': 'homeLifestyle',
    '/category/food': 'homeLifestyle',
    '/category/museums': 'homeLifestyle',
    '/category/acoustic-instruments': 'homeLifestyle',

    // Corporations & Business
    '/category/corporations': 'corporations',
    '/category/raw-materials': 'corporations',
    '/category/executives': 'corporations',
    '/category/forbes500': 'corporations',
    '/category/wallstreet': 'corporations',
    '/category/markets': 'corporations',
    '/category/finance': 'corporations',
    '/category/cryptocurrency': 'corporations',
    '/category/newspapers': 'corporations',
    '/category/broadcasting': 'corporations',

    // Government & Politics
    '/category/presidents': 'government',
    '/category/federal-govt': 'government',
    '/category/states': 'government',
    '/category/congress': 'government',
    '/category/house-reps': 'government',
    '/category/laws': 'government',
    '/category/fbi': 'government',
    '/category/atf': 'government',
    '/category/immigration': 'government',

    // History & Civilizations
    '/category/american-history': 'history',
    '/category/international-history': 'history',
    '/category/greek-history': 'history',
    '/category/european-history': 'history',
    '/category/oriental-history': 'history',
    '/category/russian-history': 'history',

    // Society & Civil Rights
    '/category/voting-rights': 'society',
    '/category/sexual-revolution': 'society',
    '/category/lgbtq-history': 'society',
    '/category/transgender-history': 'society',

    // Geography
    '/category/continents': 'geography',
    '/category/africa': 'geography',
    '/category/asia': 'geography',
    '/category/europe': 'geography',
    '/category/north-america': 'geography',
    '/category/south-america': 'geography',
    '/category/australia-oceania': 'geography',
    '/category/antarctica': 'geography',
    '/category/oceans': 'geography',
    '/category/northern-hemisphere': 'geography',
    '/category/southern-hemisphere': 'geography',
    '/category/weather': 'geography',

    // Science and Physics
    '/category/physics-laws': 'science',
    '/category/universe': 'science',
    '/category/telescopes': 'science',
    '/category/ocean': 'science',
    '/category/volcanoes': 'science',
    '/category/sciences': 'science',
    '/category/dna': 'science',
    '/category/earth': 'science',
    '/category/inventors': 'science',
    '/category/nasa': 'science',
    '/category/spacex-blue-origin': 'science',
    '/category/planets': 'science',
    '/category/sun': 'science',
    '/category/energy': 'science',
    '/category/water-steam': 'science',

    // Attorney and CPAs
    '/category/attorney-types': 'attorney',
    '/category/injury-accident': 'attorney',
    '/category/cpa': 'attorney',
    '/category/accountants': 'attorney',
    '/category/state-federal-filings': 'attorney',
    '/category/patent': 'attorney',
    '/category/trademark': 'attorney',
    '/category/copyright': 'attorney',

    // Account & Info
    '/suggestions': 'info',
    '/sitemap': 'info',
    '/terms': 'info',
    '/privacy': 'info',
    '/content-policy': 'info',
};

const defaultSections: SidebarSections = {
    timeline: true,
    animals: false,
    electronics: true,
    transportation: false,
    communications: false,
    homeLifestyle: false,
    corporations: false,
    government: false,
    history: false,
    society: false,
    geography: false,
    science: false,
    attorney: false,
    info: false,
};

export const SidebarProvider = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const [openSections, setOpenSections] = useState<SidebarSections>(defaultSections);
    const prevPathnameRef = useRef(pathname);

    // Initialize based on current path
    useEffect(() => {
        const section = routeToSection[pathname];
        if (section) {
            setOpenSections(prev => ({
                ...prev,
                [section]: true,
            }));
        }
    }, []);

    const openSection = useCallback((sectionKey: keyof SidebarSections) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionKey]: true,
        }));
    }, []);

    const closeAllSections = useCallback(() => {
        setOpenSections({
            timeline: false,
            animals: false,
            electronics: false,
            transportation: false,
            communications: false,
            homeLifestyle: false,
            corporations: false,
            government: false,
            history: false,
            society: false,
            geography: false,
            science: false,
            attorney: false,
            info: false,
        });
    }, []);

    const toggleSection = useCallback((sectionKey: keyof SidebarSections) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionKey]: !prev[sectionKey],
        }));
    }, []);

    // Automatically open section when navigating
    useEffect(() => {
        if (prevPathnameRef.current !== pathname) {
            const section = routeToSection[pathname];
            if (section) {
                setOpenSections(prev => ({
                    ...prev,
                    [section]: true,
                }));
            }
            prevPathnameRef.current = pathname;
        }
    }, [pathname]);

    return (
        <SidebarContext.Provider value={{
            openSections,
            openSection,
            closeAllSections,
            toggleSection,
            routeToSection,
        }}>
            {children}
        </SidebarContext.Provider>
    );
};

export const useSidebar = () => {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error('useSidebar must be used within a SidebarProvider');
    }
    return context;
};

export default SidebarContext;
