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

const ContentPolicy = () => {
    return (
        <PageContainer>
            <SEO
                title="Content Policy"
                description="Content Policy for Technology And Times website"
            />

            <Title>Content Policy</Title>
            <LastUpdated>Last Updated: December 2025</LastUpdated>

            <Section>
                <SectionTitle>1. Our Mission</SectionTitle>
                <Text>
                    Technology And Times is dedicated to providing accurate, educational content about the history and evolution of technology. Our content aims to inform, educate, and inspire curiosity about technological innovation.
                </Text>
            </Section>

            <Section>
                <SectionTitle>2. Content Standards</SectionTitle>
                <Text>
                    All content on Technology And Times adheres to the following standards:
                </Text>
                <List>
                    <li>Accuracy: We strive for factual accuracy in all historical information</li>
                    <li>Educational Value: Content is designed to inform and educate</li>
                    <li>Respectful Presentation: We present information in a respectful, unbiased manner</li>
                    <li>Attribution: We credit inventors, innovators, and sources appropriately</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>3. User-Generated Content</SectionTitle>
                <Text>
                    While this website currently does not support user-generated content, any future user contributions must:
                </Text>
                <List>
                    <li>Be relevant to technology history and innovation</li>
                    <li>Respect intellectual property rights</li>
                    <li>Avoid spam, harassment, or offensive material</li>
                    <li>Provide accurate information with proper citations</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>4. Third-Party Content</SectionTitle>
                <Text>
                    We may embed content from third-party sources such as YouTube videos. These materials are used for educational purposes and remain the property of their respective owners.
                </Text>
            </Section>

            <Section>
                <SectionTitle>5. Corrections and Updates</SectionTitle>
                <Text>
                    We are committed to maintaining accurate information. If you notice any errors or have suggestions for improvements, please contact us. We regularly review and update our content to ensure accuracy.
                </Text>
            </Section>

            <Section>
                <SectionTitle>6. Prohibited Content</SectionTitle>
                <Text>
                    The following types of content are not permitted on Technology And Times:
                </Text>
                <List>
                    <li>Misleading or false information</li>
                    <li>Spam or commercial solicitation</li>
                    <li>Offensive, hateful, or discriminatory material</li>
                    <li>Content that violates intellectual property rights</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>7. Enforcement</SectionTitle>
                <Text>
                    We reserve the right to remove any content that violates this policy and to suspend or terminate accounts that repeatedly violate these guidelines.
                </Text>
            </Section>
        </PageContainer>
    );
};

export default ContentPolicy;
