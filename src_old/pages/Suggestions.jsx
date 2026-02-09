import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const PageContainer = styled.div`max-width: 800px; margin: 0 auto; padding: 2rem; @media (max-width: 768px) { padding: 1rem; }`;
const Header = styled(motion.header)`text-align: center; margin-bottom: 3rem; padding: 2rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}22, ${({ theme }) => theme.colors.secondary}22); border-radius: 1rem;`;
const Title = styled.h1`font-size: clamp(2rem, 5vw, 3rem); margin-bottom: 1rem; background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;`;
const Subtitle = styled.p`font-size: 1.25rem; color: ${({ theme }) => theme.colors.textSecondary}; max-width: 600px; margin: 0 auto;`;

const FormContainer = styled(motion.div)`
    background: ${({ theme }) => theme.colors.cardBackground};
    border-radius: 1rem;
    padding: 2rem;
    box-shadow: ${({ theme }) => theme.shadows.lg};
`;

const FormGroup = styled.div`margin-bottom: 1.5rem;`;
const Label = styled.label`display: block; color: ${({ theme }) => theme.colors.text}; font-weight: 600; margin-bottom: 0.5rem;`;

const Input = styled.input`
    width: 100%;
    padding: 1rem;
    border: 2px solid ${({ theme }) => theme.colors.primary}33;
    border-radius: 0.5rem;
    font-size: 1rem;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    transition: border-color 0.3s;
    &:focus { outline: none; border-color: ${({ theme }) => theme.colors.primary}; }
`;

const TextArea = styled.textarea`
    width: 100%;
    padding: 1rem;
    border: 2px solid ${({ theme }) => theme.colors.primary}33;
    border-radius: 0.5rem;
    font-size: 1rem;
    min-height: 150px;
    resize: vertical;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    transition: border-color 0.3s;
    &:focus { outline: none; border-color: ${({ theme }) => theme.colors.primary}; }
`;

const ButtonGroup = styled.div`
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 1rem;
`;

const EmailButton = styled.button`
    flex: 1;
    min-width: 120px;
    padding: 1rem 1.5rem;
    border-radius: 0.75rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    &:hover { transform: translateY(-2px); }
    &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
`;

const GmailButton = styled(EmailButton)`
    background: linear-gradient(135deg, #ea4335, #fbbc05);
    color: white;
    &:hover { box-shadow: 0 4px 20px rgba(234, 67, 53, 0.4); }
`;

const YahooButton = styled(EmailButton)`
    background: linear-gradient(135deg, #6001d2, #a855f7);
    color: white;
    &:hover { box-shadow: 0 4px 20px rgba(150, 0, 178, 0.4); }
`;

const SystemButton = styled(EmailButton)`
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    color: white;
    &:hover { box-shadow: ${({ theme }) => theme.shadows.lg}; }
`;

const SuccessMessage = styled(motion.div)`
    background: #10b98122;
    border: 2px solid #10b981;
    color: #10b981;
    padding: 1.5rem;
    border-radius: 0.75rem;
    text-align: center;
    font-weight: 600;
    margin-top: 1rem;
`;

const InfoBox = styled.div`
    background: ${({ theme }) => theme.colors.primary}11;
    border-radius: 0.75rem;
    padding: 1.5rem;
    margin-top: 2rem;
    text-align: center;
`;

const InfoTitle = styled.h3`color: ${({ theme }) => theme.colors.primary}; margin-bottom: 0.5rem;`;
const InfoText = styled.p`color: ${({ theme }) => theme.colors.textSecondary};`;

const Suggestions = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const buildEmailContent = () => {
        const subject = encodeURIComponent(formData.subject || 'Suggestion from Tech N Times');
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        return { subject, body };
    };

    const handleGmail = () => {
        const { subject, body } = buildEmailContent();
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=JamesAvakian62@yahoo.com&su=${subject}&body=${body}`, '_blank');
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleYahoo = () => {
        const { subject, body } = buildEmailContent();
        window.open(`https://compose.mail.yahoo.com/?to=JamesAvakian62@yahoo.com&subject=${subject}&body=${body}`, '_blank');
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleSystem = () => {
        const { subject, body } = buildEmailContent();
        window.location.href = `mailto:JamesAvakian62@yahoo.com?subject=${subject}&body=${body}`;
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const isFormValid = formData.name && formData.email && formData.message;

    return (
        <PageContainer>
            <SEO
                title="Suggestions - Technology And Times"
                description="Share your suggestions and feedback with us"
                keywords="suggestions, feedback, contact, technology and times"
            />
            <Header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <Title>💡 Suggestions</Title>
                <Subtitle>We value your feedback! Share your ideas, suggestions, or report any issues.</Subtitle>
            </Header>

            <FormContainer initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <FormGroup>
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label htmlFor="email">Your Email</Label>
                    <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What is this about?"
                    />
                </FormGroup>

                <FormGroup>
                    <Label htmlFor="message">Your Message</Label>
                    <TextArea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your suggestions, feedback, or ideas..."
                        required
                    />
                </FormGroup>

                <Label>📧 Choose how to send your suggestion:</Label>
                <ButtonGroup>
                    <GmailButton onClick={handleGmail} disabled={!isFormValid}>
                        📧 Gmail
                    </GmailButton>
                    <YahooButton onClick={handleYahoo} disabled={!isFormValid}>
                        📨 Yahoo Mail
                    </YahooButton>
                    <SystemButton onClick={handleSystem} disabled={!isFormValid}>
                        💻 System Email
                    </SystemButton>
                </ButtonGroup>

                {submitStatus === 'success' && (
                    <SuccessMessage initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                        ✅ Your email client should open with your message. Please click send to complete!
                    </SuccessMessage>
                )}
            </FormContainer>

            <InfoBox>
                <InfoTitle>📬 Contact Us Directly</InfoTitle>
                <InfoText>
                    You can also email us directly at: <strong><a href="mailto:JamesAvakian62@yahoo.com" style={{ color: 'inherit' }}>JamesAvakian62@yahoo.com</a></strong>
                </InfoText>
            </InfoBox>
        </PageContainer>
    );
};

export default Suggestions;
