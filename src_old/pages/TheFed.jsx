import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import TechnologyCard from '../components/TechnologyCard';
import YouTubeEmbed from '../components/YouTubeEmbed';
import Timeline from '../components/Timeline';

const PageContainer = styled.div`
  max-width: 1800px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.header)`
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22);
  border-radius: 1rem;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 1rem;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 800px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const TheFed = () => {
    const timelineEvents = [
        {
            year: '1907',
            title: 'Bank Panic of 1907',
            description: 'Financial crisis convinced many Americans of the need for banking and monetary reform.'
        },
        {
            year: '1910',
            title: 'Jekyll Island Meeting',
            description: 'Secret meeting of financiers and politicians laid groundwork for Federal Reserve System.'
        },
        {
            year: '1913',
            title: 'Federal Reserve Act',
            description: 'President Woodrow Wilson signed the Federal Reserve Act, creating the Federal Reserve System.'
        },
        {
            year: '1929-1933',
            title: 'Great Depression',
            description: 'Fed criticized for not preventing the depression and failing to stop bank collapses.'
        },
        {
            year: '1951',
            title: 'Treasury-Fed Accord',
            description: 'Agreement restored Fed\'s independence from Treasury Department control.'
        },
        {
            year: '1977',
            title: 'Dual Mandate',
            description: 'Congress established Fed\'s dual mandate: maximum employment and price stability.'
        },
        {
            year: '2008-2009',
            title: 'Financial Crisis Response',
            description: 'Fed implemented quantitative easing and emergency lending to stabilize financial system.'
        },
        {
            year: '2020',
            title: 'COVID-19 Response',
            description: 'Fed lowered interest rates to near-zero and launched massive bond-buying program.'
        }
    ];

    return (
        <PageContainer>
            <SEO
                title="The Federal Reserve"
                description="Explore the history of the Federal Reserve System, America's central bank"
                keywords="federal reserve, the fed, central bank, monetary policy, interest rates, federal reserve history"
            />

            <Header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Title>The Federal Reserve</Title>
                <Subtitle>
                    America's central banking system, established to provide the nation with a safer,
                    more flexible, and more stable monetary and financial system.
                </Subtitle>
            </Header>

            <Grid>
                <TechnologyCard
                    title="Federal Reserve System"
                    year="1913-Present"
                    description="Central banking system of the United States, consisting of Board of Governors and 12 regional Reserve Banks."
                    inventor="U.S. Congress"
                />

                <TechnologyCard
                    title="Monetary Policy"
                    year="Core Function"
                    description="Fed controls money supply and interest rates to promote maximum employment and stable prices."
                    inventor="Federal Reserve Board"
                />

                <TechnologyCard
                    title="Banking Supervision"
                    year="Regulatory Role"
                    description="Fed supervises and regulates banks to ensure safety and soundness of the banking system."
                    inventor="Federal Reserve System"
                />

                <TechnologyCard
                    title="Federal Open Market Committee"
                    year="1933-Present"
                    description="Committee that sets monetary policy and decides on interest rate changes."
                    inventor="Federal Reserve"
                />

                <TechnologyCard
                    title="Quantitative Easing"
                    year="2008-Present"
                    description="Fed buys government bonds and other securities to inject money into the economy."
                    inventor="Federal Reserve"
                />
            </Grid>

            <YouTubeEmbed
                videoId="yQz2D4WMymM"
                title="Money for Nothing: Inside the Federal Reserve"
            />

            <Timeline events={timelineEvents} title="Federal Reserve History Timeline" />
        </PageContainer>
    );
};

export default TheFed;
