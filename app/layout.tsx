import type { Metadata } from 'next';
import { ThemeProvider } from '@/contexts/ThemeContext';
import StyledComponentsRegistry from '@/lib/registry';
import ClientLayout from '@/components/ClientLayout';

export const metadata: Metadata = {
    title: 'Technology And Times',
    description: 'Exploring the evolution of world sciences, financials, governments, and technology from the beginning to present day.',
    keywords: 'technology, history, science, electronics, transportation, government, nature, animals',
    authors: [{ name: 'Optical Automation' }],
    openGraph: {
        title: 'Technology And Times',
        description: 'Exploring the evolution of world sciences, financials, governments, and technology.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>
                <StyledComponentsRegistry>
                    <ThemeProvider>
                        <ClientLayout>{children}</ClientLayout>
                    </ThemeProvider>
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
