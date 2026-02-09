import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { GlobalStyles } from './styles/GlobalStyles';
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import MasterTimeline from './pages/MasterTimeline';

// Era Pages
import Era1800s from './pages/Era1800s';
import Era1900 from './pages/Era1900';
import Era1950 from './pages/Era1950';
import Era1990 from './pages/Era1990';
import Era2010 from './pages/Era2010';

// Category Pages - Electronics
import Computers from './pages/Computers';
import Cameras from './pages/Cameras';
import Telephones from './pages/Telephones';
import CellPhones from './pages/CellPhones';
import HandheldElectronics from './pages/HandheldElectronics';
import Wearables from './pages/Wearables';
import Televisions from './pages/Televisions';
import AudioVideo from './pages/AudioVideo';
import DigitalDisks from './pages/DigitalDisks';
import Sony from './pages/Sony';
import Matsushita from './pages/Matsushita';
import Mitsubishi from './pages/Mitsubishi';
import Toshiba from './pages/Toshiba';
import Samsung from './pages/Samsung';
import Hitachi from './pages/Hitachi';
import Fujitsu from './pages/Fujitsu';
import NEC from './pages/NEC';
import Murata from './pages/Murata';
import TokyoElectron from './pages/TokyoElectron';
import SumitomoElectric from './pages/SumitomoElectric';
import JapaneseElectronics from './pages/JapaneseElectronics';
import Software from './pages/Software';

// Category Pages - Transportation
import Automobiles from './pages/Automobiles';
import Motorcycles from './pages/Motorcycles';
import Bicycles from './pages/Bicycles';
import Trains from './pages/Trains';
import Aviation from './pages/Aviation';
import CommercialVehicles from './pages/CommercialVehicles';
import MicroMobility from './pages/MicroMobility';
import Airlines from './pages/Airlines';

// Category Pages - Medicine, Fashion, Sports, Housing, Food
import Medicine from './pages/Medicine';
import Fashion from './pages/Fashion';
import Sports from './pages/Sports';
import Olympics from './pages/Olympics';
import Housing from './pages/Housing';
import Food from './pages/Food';
import InformationTechnology from './pages/InformationTechnology';
import Music from './pages/Music';
import MusicalInstruments from './pages/MusicalInstruments';
import AcousticInstruments from './pages/AcousticInstruments';
import Communications from './pages/Communications';
import Literature from './pages/Literature';
import Movies from './pages/Movies';
import HomeLifestyle from './pages/HomeLifestyle';
import Museums from './pages/Museums';
import Clothing from './pages/Clothing';
import Shoes from './pages/Shoes';
import Jewelry from './pages/Jewelry';
import Watches from './pages/Watches';
import DanceChoreography from './pages/DanceChoreography';
import RealEstate from './pages/RealEstate';

// Category Pages - Corporations & Business
import Corporations from './pages/Corporations';
import Executives from './pages/Executives';
import Forbes500 from './pages/Forbes500';
import WallStreet from './pages/WallStreet';
import InternationalMarkets from './pages/InternationalMarkets';
import MoneyFinance from './pages/MoneyFinance';
import Cryptocurrency from './pages/Cryptocurrency';
import Newspapers from './pages/Newspapers';
import Broadcasting from './pages/Broadcasting';
import RawMaterials from './pages/RawMaterials';

// Animals & Plants Pages
import Pets from './pages/Pets';
import Lizard from './pages/Lizard';
import Lions from './pages/Lions';
import Gorillas from './pages/Gorillas';
import EvergreenTrees from './pages/EvergreenTrees';
import RosesAndFlowers from './pages/RosesAndFlowers';
import UnderwaterPlants from './pages/UnderwaterPlants';
import BeginningOfTime from './pages/BeginningOfTime';
import Mammals from './pages/Mammals';
import Birds from './pages/Birds';
import Reptiles from './pages/Reptiles';
import Amphibians from './pages/Amphibians';
import Fish from './pages/Fish';
import Invertebrates from './pages/Invertebrates';

// Geography Pages
import Continents from './pages/Continents';
import Oceans from './pages/Oceans';
import NorthernHemisphere from './pages/NorthernHemisphere';
import SouthernHemisphere from './pages/SouthernHemisphere';
import Africa from './pages/Africa';
import Asia from './pages/Asia';
import Europe from './pages/Europe';
import NorthAmerica from './pages/NorthAmerica';
import SouthAmerica from './pages/SouthAmerica';
import AustraliaOceania from './pages/AustraliaOceania';
import Antarctica from './pages/Antarctica';
import Weather from './pages/Weather';

// Science & Physics Pages
import LawsOfPhysics from './pages/LawsOfPhysics';
import TheUniverse from './pages/TheUniverse';
import Telescopes from './pages/Telescopes';
import TheOcean from './pages/TheOcean';
import Volcanoes from './pages/Volcanoes';
import Sciences from './pages/Sciences';
import DNA from './pages/DNA';
import TheEarth from './pages/TheEarth';
import Planets from './pages/Planets';
import TheSun from './pages/TheSun';
import Energy from './pages/Energy';
import WaterAndSteam from './pages/WaterAndSteam';
import Inventors from './pages/Inventors';
import NASA from './pages/NASA';
import SpaceXBlueOrigin from './pages/SpaceXBlueOrigin';

// History & Civil Rights Pages
import VotingRights from './pages/VotingRights';
import LGBTQHistory from './pages/LGBTQHistory';
import TransgenderHistory from './pages/TransgenderHistory';
import AmericanHistory from './pages/AmericanHistory';
import Immigration from './pages/Immigration';
import GreekHistory from './pages/GreekHistory';
import EuropeanHistory from './pages/EuropeanHistory';
import OrientalHistory from './pages/OrientalHistory';
import InternationalHistory from './pages/InternationalHistory';
import RussianHistory from './pages/RussianHistory';
import SexualRevolution from './pages/SexualRevolution';

// Government & Politics Pages
import Presidents from './pages/Presidents';
import FederalGovernment from './pages/FederalGovernment';
import States from './pages/States';
import Congress from './pages/Congress';
import HouseOfRepresentatives from './pages/HouseOfRepresentatives';
import Laws from './pages/Laws';
import FBI from './pages/FBI';
import ATF from './pages/ATF';
import AttorneyTypes from './pages/AttorneyTypes';
import InjuryAccident from './pages/InjuryAccident';
import CPA from './pages/CPA';
import StateFederalFilings from './pages/StateFederalFilings';
import Accountants from './pages/Accountants';
import Patent from './pages/Patent';
import Trademark from './pages/Trademark';
import Copyright from './pages/Copyright';


// Policy Pages
import TermsOfUse from './pages/TermsOfUse';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ContentPolicy from './pages/ContentPolicy';
import SiteMap from './pages/SiteMap';
import Suggestions from './pages/Suggestions';
import PlaceholderPage from './pages/PlaceholderPage';

import ScrollToTop from './components/ScrollToTop';
import { SidebarProvider } from './context/SidebarContext';

const AppContent = () => {
  const { theme } = useTheme();

  return (
    <StyledThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <SidebarProvider>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="login" element={<Login />} />
              <Route path="timeline" element={<MasterTimeline />} />

              {/* Era Routes */}
              <Route path="era/1800s" element={<Era1800s />} />
              <Route path="era/1900" element={<Era1900 />} />
              <Route path="era/1950" element={<Era1950 />} />
              <Route path="era/1990" element={<Era1990 />} />
              <Route path="era/2010" element={<Era2010 />} />

              {/* Category Routes - Animals & Plants */}
              <Route path="category/pets" element={<Pets />} />
              <Route path="category/lizard" element={<Lizard />} />
              <Route path="category/lions" element={<Lions />} />
              <Route path="category/gorillas" element={<Gorillas />} />
              <Route path="category/evergreen-trees" element={<EvergreenTrees />} />
              <Route path="category/roses-flowers" element={<RosesAndFlowers />} />
              <Route path="category/underwater-plants" element={<UnderwaterPlants />} />
              <Route path="category/beginning-time" element={<BeginningOfTime />} />
              <Route path="category/mammals" element={<Mammals />} />
              <Route path="category/birds" element={<Birds />} />
              <Route path="category/reptiles" element={<Reptiles />} />
              <Route path="category/amphibians" element={<Amphibians />} />
              <Route path="category/fish" element={<Fish />} />
              <Route path="category/invertebrates" element={<Invertebrates />} />

              {/* Category Routes - Geography */}
              <Route path="category/continents" element={<Continents />} />
              <Route path="category/africa" element={<Africa />} />
              <Route path="category/asia" element={<Asia />} />
              <Route path="category/europe" element={<Europe />} />
              <Route path="category/north-america" element={<NorthAmerica />} />
              <Route path="category/south-america" element={<SouthAmerica />} />
              <Route path="category/australia-oceania" element={<AustraliaOceania />} />
              <Route path="category/antarctica" element={<Antarctica />} />
              <Route path="category/oceans" element={<Oceans />} />
              <Route path="category/northern-hemisphere" element={<NorthernHemisphere />} />
              <Route path="category/southern-hemisphere" element={<SouthernHemisphere />} />
              <Route path="category/weather" element={<Weather />} />

              {/* Category Routes - Science & Physics */}
              <Route path="category/physics-laws" element={<LawsOfPhysics />} />
              <Route path="category/universe" element={<TheUniverse />} />
              <Route path="category/telescopes" element={<Telescopes />} />
              <Route path="category/ocean" element={<TheOcean />} />
              <Route path="category/volcanoes" element={<Volcanoes />} />
              <Route path="category/sciences" element={<Sciences />} />
              <Route path="category/dna" element={<DNA />} />
              <Route path="category/earth" element={<TheEarth />} />
              <Route path="category/planets" element={<Planets />} />
              <Route path="category/sun" element={<TheSun />} />
              <Route path="category/energy" element={<Energy />} />
              <Route path="category/water-steam" element={<WaterAndSteam />} />
              <Route path="category/inventors" element={<Inventors />} />
              <Route path="category/nasa" element={<NASA />} />
              <Route path="category/spacex-blue-origin" element={<SpaceXBlueOrigin />} />

              {/* Category Routes - Electronics */}
              <Route path="category/computers" element={<Computers />} />
              <Route path="category/cameras" element={<Cameras />} />
              <Route path="category/telephones" element={<Telephones />} />
              <Route path="category/cellphones" element={<CellPhones />} />
              <Route path="category/handheld" element={<HandheldElectronics />} />
              <Route path="category/wearables" element={<Wearables />} />
              <Route path="category/televisions" element={<Televisions />} />
              <Route path="category/audiovideo" element={<AudioVideo />} />
              <Route path="category/digital-disks" element={<DigitalDisks />} />
              <Route path="category/sony" element={<Sony />} />
              <Route path="category/matsushita" element={<Matsushita />} />
              <Route path="category/mitsubishi" element={<Mitsubishi />} />
              <Route path="category/toshiba" element={<Toshiba />} />
              <Route path="category/samsung" element={<Samsung />} />
              <Route path="category/hitachi" element={<Hitachi />} />
              <Route path="category/fujitsu" element={<Fujitsu />} />
              <Route path="category/nec" element={<NEC />} />
              <Route path="category/murata" element={<Murata />} />
              <Route path="category/tokyo-electron" element={<TokyoElectron />} />
              <Route path="category/sumitomo-electric" element={<SumitomoElectric />} />
              <Route path="category/japanese-electronics" element={<JapaneseElectronics />} />
              <Route path="category/software" element={<Software />} />

              {/* Category Routes - Transportation */}
              <Route path="category/automobiles" element={<Automobiles />} />
              <Route path="category/motorcycles" element={<Motorcycles />} />
              <Route path="category/bicycles" element={<Bicycles />} />
              <Route path="category/trains" element={<Trains />} />
              <Route path="category/aviation" element={<Aviation />} />
              <Route path="category/airlines" element={<Airlines />} />
              <Route path="category/commercial" element={<CommercialVehicles />} />
              <Route path="category/micromobility" element={<MicroMobility />} />

              {/* Category Routes - Other */}
              <Route path="category/medicine" element={<Medicine />} />
              <Route path="category/fashion" element={<Fashion />} />
              <Route path="category/sports" element={<Sports />} />
              <Route path="category/olympics" element={<Olympics />} />
              <Route path="category/housing" element={<Housing />} />
              <Route path="category/food" element={<Food />} />
              <Route path="category/it" element={<InformationTechnology />} />
              <Route path="category/music" element={<Music />} />
              <Route path="category/musical-instruments" element={<MusicalInstruments />} />
              <Route path="category/acoustic-instruments" element={<AcousticInstruments />} />
              <Route path="category/communications" element={<Communications />} />
              <Route path="category/literature" element={<Literature />} />
              <Route path="category/movies" element={<Movies />} />
              <Route path="category/homelifestyle" element={<HomeLifestyle />} />
              <Route path="category/clothing" element={<Clothing />} />
              <Route path="category/shoes" element={<Shoes />} />
              <Route path="category/jewelry" element={<Jewelry />} />
              <Route path="category/watches" element={<Watches />} />
              <Route path="category/dance" element={<DanceChoreography />} />
              <Route path="category/museums" element={<Museums />} />
              <Route path="category/real-estate" element={<RealEstate />} />

              {/* Corporations & Business */}
              <Route path="category/corporations" element={<Corporations />} />
              <Route path="category/executives" element={<Executives />} />
              <Route path="category/forbes500" element={<Forbes500 />} />
              <Route path="category/wallstreet" element={<WallStreet />} />
              <Route path="category/markets" element={<InternationalMarkets />} />
              <Route path="category/finance" element={<MoneyFinance />} />
              <Route path="category/cryptocurrency" element={<Cryptocurrency />} />
              <Route path="category/newspapers" element={<Newspapers />} />
              <Route path="category/broadcasting" element={<Broadcasting />} />
              <Route path="category/raw-materials" element={<RawMaterials />} />

              {/* Government & Politics */}
              <Route path="category/presidents" element={<Presidents />} />
              <Route path="category/federal-govt" element={<FederalGovernment />} />
              <Route path="category/states" element={<States />} />
              <Route path="category/congress" element={<Congress />} />
              <Route path="category/house-reps" element={<HouseOfRepresentatives />} />
              <Route path="category/laws" element={<Laws />} />
              <Route path="category/fbi" element={<FBI />} />
              <Route path="category/atf" element={<ATF />} />
              <Route path="category/attorney-types" element={<AttorneyTypes />} />
              <Route path="category/injury-accident" element={<InjuryAccident />} />
              <Route path="category/cpa" element={<CPA />} />
              <Route path="category/state-federal-filings" element={<StateFederalFilings />} />
              <Route path="category/accountants" element={<Accountants />} />
              <Route path="category/patent" element={<Patent />} />
              <Route path="category/trademark" element={<Trademark />} />
              <Route path="category/copyright" element={<Copyright />} />

              {/* History & Civilizations */}
              <Route path="category/american-history" element={<AmericanHistory />} />
              <Route path="category/immigration" element={<Immigration />} />
              <Route path="category/international-history" element={<InternationalHistory />} />
              <Route path="category/greek-history" element={<GreekHistory />} />
              <Route path="category/european-history" element={<EuropeanHistory />} />
              <Route path="category/oriental-history" element={<OrientalHistory />} />
              <Route path="category/russian-history" element={<RussianHistory />} />

              {/* Society & Civil Rights */}
              <Route path="category/voting-rights" element={<VotingRights />} />
              <Route path="category/sexual-revolution" element={<SexualRevolution />} />
              <Route path="category/lgbtq-history" element={<LGBTQHistory />} />
              <Route path="category/transgender-history" element={<TransgenderHistory />} />

              {/* Policy Routes */}
              <Route path="terms" element={<TermsOfUse />} />
              <Route path="privacy" element={<PrivacyPolicy />} />
              <Route path="content-policy" element={<ContentPolicy />} />
              <Route path="sitemap" element={<SiteMap />} />
              <Route path="suggestions" element={<Suggestions />} />
            </Route>
          </Routes>
        </SidebarProvider>
      </Router>
    </StyledThemeProvider>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
