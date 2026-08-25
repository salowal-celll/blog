import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy | Salowal Blog',
    description: 'Salowal Limited privacy policy – how we collect, use, store, and protect your personal data, and Google AdSense disclosures.',
};

export default function PrivacyPage() {
    return (
        <section className="section-white" style={{ paddingTop: '6rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div style={{ maxWidth: '780px', margin: '0 auto' }}>
                    <h1>Privacy Policy</h1>
                    <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
                        <strong>Last updated:</strong> 25 August 2026
                    </p>

                    <h2>1. Who We Are</h2>
                    <p>
                        Salowal Limited (&quot;Salowal&quot;, &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a company registered in England
                        and Wales under company number <strong>13402620</strong>. We publish research papers, clinical guides, and insights on culturally sensitive therapy, trauma-informed care, EDI, and workplace wellbeing. Our registered contact email is <a href="mailto:admin@salowal.com">admin@salowal.com</a>.
                    </p>

                    <h2>2. What Information We Collect</h2>
                    <p>We may collect the following categories of personal data:</p>
                    <ul>
                        <li><strong>Identity & Contact data:</strong> first name, last name, and email address (when submitting enquiry forms or subscribing to research updates).</li>
                        <li><strong>Technical data:</strong> IP address, browser type and version, time zone, operating system, device identifiers, and platform – collected automatically through cookies and analytics tools.</li>
                        <li><strong>Usage data:</strong> article views, reading time, click patterns, and navigation paths.</li>
                    </ul>

                    <h2>3. How We Collect Your Data</h2>
                    <p>We collect data through:</p>
                    <ul>
                        <li>Contact forms and newsletter subscription forms on our blog.</li>
                        <li>Direct email correspondence.</li>
                        <li>Cookies, web beacons, and similar tracking technologies (see Section 6 below).</li>
                    </ul>

                    <h2>4. How We Use Your Information</h2>
                    <p>We use your personal data for the following purposes:</p>
                    <ul>
                        <li>To respond to reader enquiries and provide access to resources.</li>
                        <li>To distribute research articles or newsletters where you have opted in.</li>
                        <li>To analyze readership trends, article engagement, and website usability.</li>
                        <li>To display non-intrusive advertisements and measure ad performance via Google AdSense.</li>
                        <li>To comply with legal obligations.</li>
                    </ul>

                    <h2>5. Legal Basis for Processing</h2>
                    <p>Under the UK General Data Protection Regulation (UK GDPR) and Data Protection Act 2018, we process your data on the following legal bases:</p>
                    <ul>
                        <li><strong>Consent:</strong> where you have given clear affirmative consent (e.g. submitting a contact form or accepting advertising cookies).</li>
                        <li><strong>Legitimate interests:</strong> where processing is necessary for our legitimate business operations (e.g. site optimization, analytics, ad delivery), provided your fundamental rights do not override those interests.</li>
                        <li><strong>Legal obligation:</strong> where required by law.</li>
                    </ul>

                    <h2>6. Google AdSense & Third-Party Advertising Disclosures</h2>
                    <p>
                        Our website displays third-party advertisements served by Google AdSense, an advertising service provided by Google LLC (&quot;Google&quot;) and its partner network.
                    </p>
                    <ul>
                        <li>
                            <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies, web beacons, and similar tracking technologies to serve ads based on your prior visits to our website or other websites on the Internet.
                        </li>
                        <li>
                            <strong>Advertising Cookies & DoubleClick DART:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve ads to our visitors based on their visit to our website and/or other sites on the Internet.
                        </li>
                        <li>
                            <strong>Personalized Advertising Opt-Out:</strong> Users may opt out of personalized advertising at any time by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
                        </li>
                        <li>
                            <strong>Third-Party Ad Network Opt-Out:</strong> Alternatively, you can opt out of third-party vendor cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> or <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer">optout.networkadvertising.org</a>.
                        </li>
                    </ul>

                    <h2>7. Cookies and Tracking Technologies</h2>
                    <p>
                        We use essential cookies (required for site operation), analytics cookies (to measure traffic), and advertising cookies (served by Google AdSense). You can adjust your browser settings to refuse or manage cookies at any time.
                    </p>

                    <h2>8. Data Sharing and Service Providers</h2>
                    <p>
                        We do not sell your personal data. We share data with trusted third-party service providers who assist us in operating our blog, processing communications, or managing advertising (e.g., hosting providers, email platforms, analytics services, Google AdSense). All providers are contractually required to maintain data confidentiality in compliance with UK GDPR.
                    </p>

                    <h2>9. Data Retention</h2>
                    <p>
                        We retain personal data only as long as necessary to fulfill the purposes for which it was collected. Contact form submissions are retained for up to 24 months unless earlier erasure is requested.
                    </p>

                    <h2>10. Data Security</h2>
                    <p>
                        We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, loss, or disclosure, including SSL/TLS encryption across all pages.
                    </p>

                    <h2>11. Your Data Protection Rights</h2>
                    <p>Under UK GDPR, you have the right to access, rectify, or erase your personal data, restrict or object to processing, request data portability, and withdraw consent. Contact <a href="mailto:admin@salowal.com">admin@salowal.com</a> to exercise your rights.</p>

                    <h2>12. Third-Party Links</h2>
                    <p>
                        Our blog contains links to external websites. We are not responsible for the privacy practices or content of third-party sites.
                    </p>

                    <h2>13. US Privacy Rights Addendum (CCPA / CPRA)</h2>
                    <p>
                        Salowal Limited complies with applicable US state privacy laws. We do not sell personal information to third parties and support consumer rights to access, deletion, and ad tracking opt-outs.
                    </p>

                    <h2>14. Changes to This Policy</h2>
                    <p>
                        We reserve the right to update this Privacy Policy. Any changes will be posted on this page with a revised &quot;Last updated&quot; date.
                    </p>

                    <h2>15. Contact Us & ICO Rights</h2>
                    <p>
                        For privacy enquiries, email us at <a href="mailto:admin@salowal.com">admin@salowal.com</a>. You also have the right to lodge a complaint with the Information Commissioner&apos;s Office at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
                    </p>
                </div>
            </div>
        </section>
    );
}
