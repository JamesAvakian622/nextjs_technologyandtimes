import React, { useEffect } from 'react';

const SEO = ({ title, description, keywords, jsonLd }) => {
    useEffect(() => {
        // Set title
        document.title = title ? `${title} | Technology And Times` : 'Technology And Times';

        // Set meta description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }
        metaDescription.content = description || 'Explore the evolution of technology from the 1800s to present day';

        // Set meta keywords
        if (keywords) {
            let metaKeywords = document.querySelector('meta[name="keywords"]');
            if (!metaKeywords) {
                metaKeywords = document.createElement('meta');
                metaKeywords.name = 'keywords';
                document.head.appendChild(metaKeywords);
            }
            metaKeywords.content = keywords;
        }

        // Set Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        ogTitle.content = title || 'Technology And Times';
        if (!document.querySelector('meta[property="og:title"]')) {
            document.head.appendChild(ogTitle);
        }

        const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
        ogDescription.setAttribute('property', 'og:description');
        ogDescription.content = description || 'Explore the evolution of technology';
        if (!document.querySelector('meta[property="og:description"]')) {
            document.head.appendChild(ogDescription);
        }

        // Add JSON-LD structured data
        if (jsonLd) {
            let script = document.querySelector('script[type="application/ld+json"]');
            if (!script) {
                script = document.createElement('script');
                script.type = 'application/ld+json';
                document.head.appendChild(script);
            }
            script.textContent = JSON.stringify(jsonLd);
        }
    }, [title, description, keywords, jsonLd]);

    return null;
};

export default SEO;
