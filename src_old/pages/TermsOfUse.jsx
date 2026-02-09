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

const TermsOfUse = () => {
    return (
        <PageContainer>
            <SEO
                title="Terms of Use"
                description="Terms of Use for Technology And Times website"
            />

            <Title>Terms of Use</Title>
            <LastUpdated>Last Updated: December 2025</LastUpdated>

            <Section>
                <SectionTitle>1. Acceptance of Terms</SectionTitle>
                <Text>
                    By accessing and using Technology And Times ("the Website"), you accept and agree to be bound by the terms and provision of this agreement.
                </Text>
            </Section>

            <Section>
                <SectionTitle>2. Use License</SectionTitle>
                <Text>
                    Permission is granted to temporarily access the materials (information or software) on Technology And Times for personal, non-commercial transitory viewing only.
                </Text>
                <Text>This is the grant of a license, not a transfer of title, and under this license you may not:</Text>
                <List>
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to reverse engineer any software contained on the Website</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                </List>
            </Section>

            <Section>
                <SectionTitle>3. User Accounts</SectionTitle>
                <Text>
                    When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms.
                </Text>
                <Text>
                    You are responsible for safeguarding the password that you use to access the Website and for any activities or actions under your password.
                </Text>
            </Section>

            <Section>
                <SectionTitle>4. Disclaimer</SectionTitle>
                <Text>
                    The materials on Technology And Times are provided on an 'as is' basis. Technology And Times makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </Text>
            </Section>

            <Section>
                <SectionTitle>5. Limitations</SectionTitle>
                <Text>
                    In no event shall Technology And Times or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Technology And Times.
                </Text>
            </Section>

            <Section>
                <SectionTitle>6. Revisions</SectionTitle>
                <Text>
                    The materials appearing on Technology And Times could include technical, typographical, or photographic errors. Technology And Times does not warrant that any of the materials on its website are accurate, complete, or current.
                </Text>
            </Section>

            <Section>
                <SectionTitle>7. Contact Information</SectionTitle>
                <Text>
                    If you have any questions about these Terms of Use, please contact us through the website.
                </Text>
            </Section>
        </PageContainer>
    );
};

export default TermsOfUse;
