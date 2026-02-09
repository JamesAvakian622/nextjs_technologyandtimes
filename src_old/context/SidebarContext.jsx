import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';

const SidebarContext = createContext();

// Mapping of routes to their parent sidebar sections
const routeToSection = {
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

export const SidebarProvider = ({ children }) => {
    const location = useLocation();
    const [openSections, setOpenSections] = useState(() => {
        // Initialize with the section for the current path open
        const section = routeToSection[location.pathname];
        const initialState = {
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
        if (section) {
            initialState[section] = true;
        }
        return initialState;
    });

    // Track the previous pathname to detect navigation
    const prevPathnameRef = React.useRef(location.pathname);

    // Function to open a specific section
    const openSection = useCallback((sectionKey) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionKey]: true,
        }));
    }, []);

    // Function to close all sections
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

    // Function to toggle a section
    const toggleSection = useCallback((sectionKey) => {
        setOpenSections(prev => ({
            ...prev,
            [sectionKey]: !prev[sectionKey],
        }));
    }, []);

    // Automatically open the section when navigating to a page
    // Using a layout effect to ensure the section opens before paint
    React.useLayoutEffect(() => {
        if (prevPathnameRef.current !== location.pathname) {
            const section = routeToSection[location.pathname];
            if (section) {
                setOpenSections(prev => ({
                    ...prev,
                    [section]: true,
                }));
            }
            prevPathnameRef.current = location.pathname;
        }
    }, [location.pathname]);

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
