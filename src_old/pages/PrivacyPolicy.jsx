import React from 'react';
import styled from 'styled-components';
import SEO from '../components/SEO';

const PageContainer = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

const LastUpdated = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 2rem;
  font-style: italic;
`;

const Section = styled.section`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.8;
  margin-bottom: 1rem;
`;

const List = styled.ul`
  margin-left: 2rem;
  margin-bottom: 1rem;

  li {
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.8;
    margin-bottom: 0.5rem;
  }
`;

const PrivacyPolicy = () => {
    return (
        <PageContainer>
            <SEO
                title="Privacy Policy"
                description="Privacy Policy for Technology And Times website"
            />

            <Title>Privacy Policy</Title>
            <LastUpdated>Last Updated: December 2025</LastUpdated>

            <Section>
                <SectionTitle>1. Information We Collect</SectionTitle>
                <Text>
                    When you create an account on Technology And Times, we collect information that you provide directly to us, including:
                </Text>
                <List>
                    <li>Username and email address</li>
                    <li>Account preferences and settings</li>
                    <li>Information stored in your browser's local storage</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>2. How We Use Your Information</SectionTitle>
                <Text>
                    We use the information we collect to:
                </Text>
                <List>
                    <li>Provide, maintain, and improve our services</li>
                    <li>Personalize your experience on the website</li>
                    <li>Remember your preferences and settings</li>
                    <li>Communicate with you about updates and features</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>3. Data Storage</SectionTitle>
                <Text>
                    For demonstration purposes, this website stores user data locally in your browser using localStorage. This means:
                </Text>
                <List>
                    <li>Your data is stored only on your device</li>
                    <li>We do not transmit your data to external servers</li>
                    <li>Clearing your browser data will remove your account information</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>4. Cookies and Tracking</SectionTitle>
                <Text>
                    We use browser storage to remember your theme preferences and login status. We do not use third-party tracking cookies or analytics.
                </Text>
            </Section>

            <Section>
                <SectionTitle>5. Third-Party Services</SectionTitle>
                <Text>
                    Our website may embed content from third-party services such as YouTube. These services may collect data according to their own privacy policies.
                </Text>
            </Section>

            <Section>
                <SectionTitle>6. Your Rights</SectionTitle>
                <Text>
                    You have the right to:
                </Text>
                <List>
                    <li>Access your personal information</li>
                    <li>Delete your account and associated data</li>
                    <li>Opt out of communications</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>7. Changes to This Policy</SectionTitle>
                <Text>
                    We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
                </Text>
            </Section>

            <Section>
                <SectionTitle>8. Contact Us</SectionTitle>
                <Text>
                    If you have any questions about this Privacy Policy, please contact us through the website.
                </Text>
            </Section>
        </PageContainer>
    );
};

export default PrivacyPolicy;
