import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';
import PhotoAlbum from '../components/PhotoAlbum';
import ImageCarousel from '../components/ImageCarousel';

const PageContainer = styled.div`max-width: 1800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 800px; margin: 0 auto;`;
const Grid = styled.div`display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem; @media (max-width: 768px) { grid-template-columns: 1fr; gap: 1.5rem; }`;
const ButtonGroup = styled.div`display: flex; gap: 1rem; justify-content: center; margin-bottom: 3rem; flex-wrap: wrap;`;
const ActionButton = styled.button`background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); color: white; padding: 1rem 2rem; border-radius: 0.75rem; font-size: 1.1rem; font-weight: 600; transition: all 0.3s; box-shadow: ${({ theme }) => theme.shadows.md}; &:hover { transform: translateY(-2px); box-shadow: ${({ theme }) => theme.shadows.lg}; }`;

const Sciences = () => {
    const [isAlbumOpen, setIsAlbumOpen] = useState(false);
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Science',
        description: 'Explore the major branches of science',
        author: { '@type': 'Organization', name: 'Technology And Times' },
        about: [{ '@type': 'Thing', name: 'Science' }, { '@type': 'Thing', name: 'Physics' }]
    };

    const albumPhotos = [
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800', title: 'Laboratory', description: 'Science lab' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800', title: 'DNA', description: 'Genetics research' },
        { url: 'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?w=800', title: 'Chemistry', description: 'Chemical experiments' },
        { url: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=800', title: 'Microscope', description: 'Research equipment' },
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800', title: 'Physics', description: 'Particle physics' },
        { url: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800', title: 'Research', description: 'Scientific study' },
        { url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800', title: 'Biology', description: 'Life sciences' },
        { url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800', title: 'Atoms', description: 'Molecular structure' }
    ];

    const carouselImages = [
        { url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200', title: 'Ancient', description: 'Greeks begin scientific inquiry' },
        { url: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=1200', title: 'Scientific Revolution', description: '1500s-1600s - Modern science born' },
        { url: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=1200', title: 'DNA Discovery', description: '1953 - Structure revealed' },
        { url: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1200', title: 'Particle Physics', description: '2012 - Higgs boson found' },
        { url: 'https://images.unsplash.com/photo-1576319155264-99536e0be1ee?w=1200', title: 'Modern Era', description: 'Present - AI and quantum computing' }
    ];

    const timelineEvents = [
        { year: '300 BCE', title: 'Aristotle & Greek Philosophy', description: 'Systematic study of biology, physics, logic begins.' },
        { year: '240 BCE', title: 'Archimedes', description: 'Mathematics, physics, engineering principles.' },
        { year: '150 CE', title: 'Ptolemy - Astronomy', description: 'Geocentric model of the universe.' },
        { year: '1543', title: 'Copernicus - Cosmology', description: 'Heliocentric model proposed.' },
        { year: '1609', title: 'Galileo - Physics/Astronomy', description: 'Telescope observations, motion laws.' },
        { year: '1628', title: 'Harvey - Cardiology', description: 'Blood circulation discovered.' },
        { year: '1665', title: 'Hooke - Cytology', description: 'First observation of cells.' },
        { year: '1687', title: 'Newton - Physics', description: 'Laws of motion and gravity.' },
        { year: '1735', title: 'Linnaeus - Taxonomy', description: 'Classification of species.' },
        { year: '1789', title: 'Lavoisier - Chemistry', description: 'Modern chemistry founded.' },
        { year: '1831', title: 'Faraday - Electromagnetism', description: 'Electromagnetic induction.' },
        { year: '1859', title: 'Darwin - Biology', description: 'Theory of evolution published.' },
        { year: '1869', title: 'Mendeleev - Chemistry', description: 'Periodic table created.' },
        { year: '1895', title: 'Röntgen - Radiology', description: 'X-rays discovered.' },
        { year: '1898', title: 'Curie - Radiochemistry', description: 'Radioactivity research, radium.' },
        { year: '1905', title: 'Einstein - Physics', description: 'Special relativity, E=mc².' },
        { year: '1913', title: 'Bohr - Quantum Physics', description: 'Atomic model proposed.' },
        { year: '1928', title: 'Fleming - Bacteriology', description: 'Penicillin discovered.' },
        { year: '1953', title: 'Watson & Crick - Genetics', description: 'DNA structure discovered.' },
        { year: '1969', title: 'Virology/Immunology', description: 'First vaccine for rubella.' },
        { year: '1990', title: 'Genetics', description: 'Human Genome Project begins.' },
        { year: '1996', title: 'Genetics', description: 'Dolly the sheep cloned.' },
        { year: '2012', title: 'Particle Physics', description: 'Higgs boson discovered at CERN.' },
        { year: '2019', title: 'Astronomy', description: 'First black hole image captured.' },
        { year: '2020', title: 'Virology/Immunology', description: 'COVID-19 mRNA vaccines developed.' },
        { year: '2023', title: 'AI & Informatics', description: 'Large language models revolutionize science.' }
    ];

    return (
        <PageContainer>
            <SEO title="Science" description="Explore the branches of science" keywords="science, physics, chemistry, biology, research" jsonLd={jsonLd} />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>Science</Title>
                <Subtitle>From physics to biology, chemistry to astronomy, science reveals the fundamental laws of nature.</Subtitle>
            </Header>
            <ButtonGroup>
                <ActionButton onClick={() => setIsAlbumOpen(true)}>📸 View Photo Album</ActionButton>
                <ActionButton onClick={() => setIsCarouselOpen(true)}>🎬 View Image Carousel</ActionButton>
            </ButtonGroup>
            <Grid>
                {/* A */}
                <TechnologyCard title="Abiology" year="A" description="Study of nonliving things and inanimate matter." inventor="Physical Sciences" />
                <TechnologyCard title="Acarology" year="A" description="Study of ticks and mites (Acari)." inventor="Biology" />
                <TechnologyCard title="Actinobiology" year="A" description="Study of radiation effects on living organisms." inventor="Radiobiology" />
                <TechnologyCard title="Aerobiology" year="A" description="Study of airborne organisms and particles." inventor="Biology" />
                <TechnologyCard title="Agrology" year="A" description="Study of soil science and agricultural land." inventor="Earth Science" />
                <TechnologyCard title="Anthropology" year="A" description="Study of humans, cultures, and societies." inventor="Social Science" />

                {/* B */}
                <TechnologyCard title="Bacteriology" year="B" description="Study of bacteria and bacterial diseases." inventor="Microbiology" />
                <TechnologyCard title="Biochemistry" year="B" description="Study of chemical processes in living organisms." inventor="Chemistry/Biology" />
                <TechnologyCard title="Biology" year="B" description="Study of living organisms and life processes." inventor="Life Sciences" />
                <TechnologyCard title="Botany" year="B" description="Study of plants and plant life." inventor="Life Sciences" />
                <TechnologyCard title="Bryology" year="B" description="Study of mosses and liverworts." inventor="Botany" />

                {/* C */}
                <TechnologyCard title="Cardiology" year="C" description="Study of the heart and cardiovascular system." inventor="Medicine" />
                <TechnologyCard title="Climatology" year="C" description="Study of climate and weather patterns." inventor="Earth Science" />
                <TechnologyCard title="Cosmology" year="C" description="Study of the origin and structure of the universe." inventor="Physics/Astronomy" />
                <TechnologyCard title="Criminology" year="C" description="Study of crime, criminals, and criminal behavior." inventor="Social Science" />
                <TechnologyCard title="Cytology" year="C" description="Study of cells and cell structure." inventor="Biology" />

                {/* D */}
                <TechnologyCard title="Demography" year="D" description="Study of populations and their dynamics." inventor="Social Science" />
                <TechnologyCard title="Dendrology" year="D" description="Study of trees and woody plants." inventor="Botany" />
                <TechnologyCard title="Dermatology" year="D" description="Study of skin and skin diseases." inventor="Medicine" />
                <TechnologyCard title="Dipterology" year="D" description="Study of flies (Diptera order)." inventor="Entomology" />

                {/* E */}
                <TechnologyCard title="Ecology" year="E" description="Study of organisms and their environments." inventor="Biology" />
                <TechnologyCard title="Endocrinology" year="E" description="Study of hormones and endocrine system." inventor="Medicine" />
                <TechnologyCard title="Entomology" year="E" description="Study of insects." inventor="Biology" />
                <TechnologyCard title="Epidemiology" year="E" description="Study of disease spread and patterns." inventor="Medicine" />
                <TechnologyCard title="Ethnology" year="E" description="Study of cultures and ethnic groups." inventor="Anthropology" />

                {/* F */}
                <TechnologyCard title="Fluid Dynamics" year="F" description="Study of fluids in motion." inventor="Physics" />
                <TechnologyCard title="Forensic Science" year="F" description="Application of science to legal matters." inventor="Applied Science" />
                <TechnologyCard title="Forestry" year="F" description="Study of forest management and conservation." inventor="Environmental Science" />
                <TechnologyCard title="Futurism" year="F" description="Study of future trends and possibilities." inventor="Social Science" />

                {/* G */}
                <TechnologyCard title="Genetics" year="G" description="Study of genes, heredity, and variation." inventor="Biology" />
                <TechnologyCard title="Geology" year="G" description="Study of Earth, rocks, and minerals." inventor="Earth Science" />
                <TechnologyCard title="Gerontology" year="G" description="Study of aging and elderly populations." inventor="Medicine/Social Science" />
                <TechnologyCard title="Gynecology" year="G" description="Study of female reproductive health." inventor="Medicine" />

                {/* H */}
                <TechnologyCard title="Hematology" year="H" description="Study of blood and blood diseases." inventor="Medicine" />
                <TechnologyCard title="Herpetology" year="H" description="Study of reptiles and amphibians." inventor="Biology" />
                <TechnologyCard title="Histology" year="H" description="Study of tissues and their structure." inventor="Biology" />
                <TechnologyCard title="Hydrology" year="H" description="Study of water and the water cycle." inventor="Earth Science" />

                {/* I */}
                <TechnologyCard title="Ichthyology" year="I" description="Study of fish." inventor="Biology" />
                <TechnologyCard title="Ichnology" year="I" description="Study of fossil tracks and traces." inventor="Paleontology" />
                <TechnologyCard title="Immunology" year="I" description="Study of the immune system." inventor="Medicine" />
                <TechnologyCard title="Informatics" year="I" description="Study of information processing and systems." inventor="Computer Science" />

                {/* J */}
                <TechnologyCard title="Journalism Studies" year="J" description="Study of news media and reporting." inventor="Social Science" />
                <TechnologyCard title="Jurisprudence" year="J" description="Study of law as a social science." inventor="Social Science" />

                {/* K */}
                <TechnologyCard title="Kalology" year="K" description="Study of beauty and aesthetics." inventor="Philosophy" />
                <TechnologyCard title="Kinesiology" year="K" description="Study of body movement and mechanics." inventor="Health Science" />

                {/* L */}
                <TechnologyCard title="Lepidopterology" year="L" description="Study of butterflies and moths." inventor="Entomology" />
                <TechnologyCard title="Limnology" year="L" description="Study of freshwater ecosystems." inventor="Biology" />
                <TechnologyCard title="Linguistics" year="L" description="Study of language and its structure." inventor="Social Science" />
                <TechnologyCard title="Logic" year="L" description="Study of valid reasoning and inference." inventor="Philosophy/Math" />

                {/* M */}
                <TechnologyCard title="Meteorology" year="M" description="Study of weather and atmosphere." inventor="Earth Science" />
                <TechnologyCard title="Microbiology" year="M" description="Study of microscopic organisms." inventor="Biology" />
                <TechnologyCard title="Mineralogy" year="M" description="Study of minerals and their properties." inventor="Geology" />
                <TechnologyCard title="Mycology" year="M" description="Study of fungi." inventor="Biology" />

                {/* N */}
                <TechnologyCard title="Nanotechnology" year="N" description="Study of matter at nanoscale." inventor="Physics/Chemistry" />
                <TechnologyCard title="Nephrology" year="N" description="Study of kidneys and kidney diseases." inventor="Medicine" />
                <TechnologyCard title="Neurology" year="N" description="Study of the nervous system." inventor="Medicine" />
                <TechnologyCard title="Nutrition Science" year="N" description="Study of nutrients and diet." inventor="Health Science" />

                {/* O */}
                <TechnologyCard title="Oceanography" year="O" description="Study of oceans and marine systems." inventor="Earth Science" />
                <TechnologyCard title="Oncology" year="O" description="Study of cancer and tumors." inventor="Medicine" />
                <TechnologyCard title="Ophthalmology" year="O" description="Study of eyes and vision." inventor="Medicine" />
                <TechnologyCard title="Ornithology" year="O" description="Study of birds." inventor="Biology" />

                {/* P */}
                <TechnologyCard title="Paleontology" year="P" description="Study of fossils and ancient life." inventor="Biology/Geology" />
                <TechnologyCard title="Pathology" year="P" description="Study of disease causes and effects." inventor="Medicine" />
                <TechnologyCard title="Pharmacology" year="P" description="Study of drugs and their effects." inventor="Medicine" />
                <TechnologyCard title="Physics" year="P" description="Study of matter, energy, and forces." inventor="Physical Science" />
                <TechnologyCard title="Psychology" year="P" description="Study of mind and behavior." inventor="Social Science" />

                {/* Q */}
                <TechnologyCard title="Quantum Physics" year="Q" description="Study of subatomic particles and quantum mechanics." inventor="Physics" />
                <TechnologyCard title="Quaternary Science" year="Q" description="Study of recent geological past (2.6M years)." inventor="Geology" />

                {/* R */}
                <TechnologyCard title="Radiochemistry" year="R" description="Study of radioactive materials chemistry." inventor="Chemistry" />
                <TechnologyCard title="Radiology" year="R" description="Study of medical imaging and radiation." inventor="Medicine" />
                <TechnologyCard title="Rheumatology" year="R" description="Study of joints and autoimmune diseases." inventor="Medicine" />
                <TechnologyCard title="Robotics" year="R" description="Study of robots and automated systems." inventor="Engineering" />

                {/* S */}
                <TechnologyCard title="Seismology" year="S" description="Study of earthquakes and seismic waves." inventor="Earth Science" />
                <TechnologyCard title="Sociology" year="S" description="Study of society and social behavior." inventor="Social Science" />
                <TechnologyCard title="Speleology" year="S" description="Study of caves and cave systems." inventor="Earth Science" />
                <TechnologyCard title="Statistics" year="S" description="Study of data collection and analysis." inventor="Mathematics" />

                {/* T */}
                <TechnologyCard title="Theology" year="T" description="Study of religion and religious beliefs." inventor="Humanities" />
                <TechnologyCard title="Thermodynamics" year="T" description="Study of heat and energy transfer." inventor="Physics" />
                <TechnologyCard title="Toxicology" year="T" description="Study of poisons and their effects." inventor="Medicine" />

                {/* U */}
                <TechnologyCard title="Ufology" year="U" description="Study of UFOs and unexplained phenomena (fringe)." inventor="Fringe Science" />
                <TechnologyCard title="Urban Studies" year="U" description="Study of cities and urban environments." inventor="Social Science" />
                <TechnologyCard title="Urology" year="U" description="Study of urinary system and male reproduction." inventor="Medicine" />

                {/* V */}
                <TechnologyCard title="Veterinary Science" year="V" description="Study of animal health and medicine." inventor="Medicine" />
                <TechnologyCard title="Virology" year="V" description="Study of viruses and viral diseases." inventor="Microbiology" />
                <TechnologyCard title="Volcanology" year="V" description="Study of volcanoes and volcanic activity." inventor="Geology" />

                {/* W */}
                <TechnologyCard title="Wildlife Biology" year="W" description="Study of wild animals and ecosystems." inventor="Biology" />
                <TechnologyCard title="Wood Science" year="W" description="Study of wood properties and uses." inventor="Materials Science" />

                {/* X */}
                <TechnologyCard title="Xenobiology" year="X" description="Study of extraterrestrial life possibilities." inventor="Astrobiology" />
                <TechnologyCard title="Xylology" year="X" description="Study of wood structure and composition." inventor="Botany" />

                {/* Y */}
                <TechnologyCard title="Youth Studies" year="Y" description="Study of young people and youth culture." inventor="Social Science" />
                <TechnologyCard title="Yttrium Chemistry" year="Y" description="Study of rare earth elements and chemistry." inventor="Chemistry" />

                {/* Z */}
                <TechnologyCard title="Zoogeography" year="Z" description="Study of animal geographical distribution." inventor="Biology" />
                <TechnologyCard title="Zoology" year="Z" description="Study of animals and animal life." inventor="Biology" />
                <TechnologyCard title="Zymology" year="Z" description="Study of fermentation processes." inventor="Biochemistry" />
            </Grid>
            <YouTubeEmbed videoId="YvtCLceNf30" title="Sciences" />
            <Timeline events={timelineEvents} title="Science History" />
            <PhotoAlbum isOpen={isAlbumOpen} onClose={() => setIsAlbumOpen(false)} title="Sciences" photos={albumPhotos} />
            <ImageCarousel isOpen={isCarouselOpen} onClose={() => setIsCarouselOpen(false)} title="Sciences" images={carouselImages} />
        </PageContainer>
    );
};

export default Sciences;
