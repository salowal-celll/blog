import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | Salowal Blog',
    description: 'Terms of service governing the use of the Salowal Limited blog, research publications, and advertising disclosures.',
};

export default function TermsPage() {
    return (
        <section className="section-white" style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ maxWidth: '780px', margin: '0 auto' }}>
                    <h1>Terms of Service</h1>
                    <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
                        <strong>Last updated:</strong> 25 August 2026
                    </p>

                    <h2>1. Introduction</h2>
                    <p>
                        These Terms of Service (&quot;Terms&quot;) govern your access to and use of the website, articles, and content provided by Salowal Limited (&quot;Salowal&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;), a company registered in England and Wales under company number <strong>13402620</strong>. By accessing or using our website, you agree to be bound by these Terms and our <a href="/privacy">Privacy Policy</a>. If you do not agree, please do not use our website.
                    </p>

                    <h2>2. Blog Content & Information Disclaimer</h2>
                    <p>
                        The articles, research papers, clinical guides, and insights published on this blog are provided for general educational and informational purposes only. They do not constitute formal medical, clinical, or therapeutic advice or diagnosis. Always seek the advice of a qualified healthcare professional for specific personal health concerns.
                    </p>

                    <h2>3. Eligibility</h2>
                    <p>
                        You must be at least 18 years of age to submit forms or subscribe to newsletters on our blog.
                    </p>

                    <h2>4. Acceptable Use of Website</h2>
                    <p>You agree to use our website only for lawful purposes. You strictly agree not to:</p>
                    <ul>
                        <li>Infringe upon the intellectual property or privacy rights of Salowal or any third party.</li>
                        <li>Engage in automated scraping, data harvesting, bot traffic generation, or invalid ad clicks.</li>
                        <li>Attempt unauthorized access to website infrastructure or connected systems.</li>
                        <li>Transmit malicious software, scripts, or code.</li>
                    </ul>

                    <h2>5. Third-Party Advertisements & Google AdSense</h2>
                    <p>
                        Our website displays third-party advertisements served by Google AdSense and its advertising partners.
                    </p>
                    <ul>
                        <li>
                            <strong>Disclaimer of Ad Endorsement:</strong> Salowal Limited does not endorse, guarantee, or verify the products, services, or claims made in third-party advertisements.
                        </li>
                        <li>
                            <strong>Third-Party Deals:</strong> Any dealings or transactions made with third-party advertisers found on or through our website are solely between you and the advertiser. Salowal Limited accepts no responsibility or liability for third-party ad interactions.
                        </li>
                        <li>
                            <strong>Ad Integrity:</strong> Users are prohibited from clicking on advertisements falsely or using automated systems to generate invalid impressions.
                        </li>
                    </ul>

                    <h2>6. Intellectual Property Rights</h2>
                    <p>
                        All articles, guides, research papers, visual designs, logos, and graphics published on this blog are the exclusive intellectual property of Salowal Limited unless otherwise stated. Reproduction or redistribution without prior written consent is strictly prohibited.
                    </p>

                    <h2>7. External Links Disclaimer</h2>
                    <p>
                        Our blog contains links to external third-party websites. Salowal Limited is not responsible for the privacy practices, content, or safety of external sites.
                    </p>

                    <h2>8. Limitation of Liability</h2>
                    <p>
                        To the fullest extent permitted by law, Salowal Limited shall not be liable for any indirect, incidental, consequential, or punitive damages arising out of your access to, use of, or inability to use our blog or content.
                    </p>

                    <h2>9. Governing Law and Jurisdiction</h2>
                    <p>
                        These Terms are governed by the laws of England and Wales. Any disputes arising hereunder shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                    </p>

                    <h2>10. Contact Us</h2>
                    <p>If you have questions regarding these Terms, contact us:</p>
                    <ul>
                        <li><strong>Email:</strong> <a href="mailto:admin@salowal.com">admin@salowal.com</a></li>
                        <li><strong>Company:</strong> Salowal Limited, Company No. 13402620, registered in England and Wales.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
