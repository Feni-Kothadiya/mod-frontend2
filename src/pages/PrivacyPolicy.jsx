import React from 'react';

const Section = ({ number, title, children }) => (
    <section style={{ marginBottom: 40 }}>
        <h2 style={{
            fontSize: 18, fontWeight: 700, color: '#00C896',
            marginBottom: 16, paddingBottom: 10,
            borderBottom: '1px solid #1A2940',
            display: 'flex', alignItems: 'center', gap: 10,
        }}>
            <span style={{
                background: 'rgba(0,200,150,0.15)', color: '#00C896',
                borderRadius: 8, padding: '2px 10px', fontSize: 13,
                fontWeight: 800,
            }}>{number}</span>
            {title}
        </h2>
        <div style={{ color: '#CBD5E1', lineHeight: 1.8, fontSize: 15 }}>
            {children}
        </div>
    </section>
);

const SubSection = ({ title, children }) => (
    <div style={{ marginTop: 16 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#E8F4F8', marginBottom: 8 }}>{title}</h3>
        {children}
    </div>
);

const BulletList = ({ items }) => (
    <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {items.map((item, i) => (
            <li key={i} style={{ color: '#CBD5E1' }}>{item}</li>
        ))}
    </ul>
);

const ExternalLink = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer"
        style={{ color: '#00C896', textDecoration: 'underline', wordBreak: 'break-all' }}>
        {children || href}
    </a>
);

export default function PrivacyPolicy() {
    return (
        <div style={{ minHeight: '100vh', background: '#0F1923', padding: '40px 20px 80px' }}>
            {/* Header */}
            <div style={{ maxWidth: 780, margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>⛏️</div>
                    <h1 style={{
                        fontSize: 32, fontWeight: 800, color: '#E8F4F8',
                        marginBottom: 10, letterSpacing: '-0.5px',
                    }}>Privacy Policy</h1>
                    <p style={{ color: '#94A3B8', fontSize: 14 }}>
                        Mods &amp; Addons for Minecraft PE
                    </p>
                    <div style={{
                        display: 'inline-block', marginTop: 12,
                        background: 'rgba(0,200,150,0.1)', border: '1px solid rgba(0,200,150,0.25)',
                        borderRadius: 8, padding: '6px 16px', fontSize: 12, color: '#00C896', fontWeight: 600,
                    }}>
                        Last updated: June 2026
                    </div>
                </div>

                {/* Intro card */}
                <div style={{
                    background: '#1A2940', border: '1px solid #2D3748', borderRadius: 14,
                    padding: '20px 24px', marginBottom: 40, color: '#CBD5E1',
                    lineHeight: 1.8, fontSize: 15,
                }}>
                    This Privacy Policy describes how we collect, use, and share information when you use the{' '}
                    <strong style={{ color: '#E8F4F8' }}>Mods &amp; Addons for Minecraft PE</strong> mobile
                    application (the "App"). By downloading or using the App, you agree to this Privacy Policy.
                    If you do not agree, please do not use the App.
                </div>

                {/* Sections */}
                <Section number="1" title="Not Affiliated With Mojang or Microsoft">
                    <p>
                        Mods &amp; Addons for Minecraft PE is an unofficial, fan-made application. It is{' '}
                        <em>not</em> affiliated with, endorsed by, sponsored by, or associated with Mojang
                        Studios, Microsoft, or "Minecraft." "Minecraft" is a trademark of Mojang Synergies AB.
                        All mods, add-ons, maps, skins, and other content are created by their respective owners
                        and are provided for use with a legally owned copy of Minecraft.
                    </p>
                </Section>

                <Section number="2" title="Information We Collect">
                    <p style={{ marginBottom: 16 }}>
                        We designed the App to work without requiring you to create a traditional account.
                        We collect the following:
                    </p>

                    <SubSection title="a) Information collected automatically">
                        <BulletList items={[
                            'Device identifier – a unique device ID used to recognize your device, save your preferences, and track rewarded unlocks.',
                            'Device & technical data – IP address, user agent, device language, app version, and general usage activity (e.g., screens viewed, downloads, search terms, streak/activity timestamps).',
                            'Advertising identifier – a resettable advertising ID (e.g., Google Advertising ID) used by our advertising partners to serve and measure ads.',
                        ]} />
                    </SubSection>

                    <SubSection title="b) Information you provide">
                        <BulletList items={[
                            'Email address (optional) – only if you choose to provide it.',
                            'Favorites, searches, and preferences – content you save or search for within the App.',
                        ]} />
                    </SubSection>

                    <SubSection title="c) Push notification token">
                        <p>
                            If you allow notifications, we store a push token (via Firebase Cloud Messaging) so
                            we can send you updates about new mods and content.
                        </p>
                    </SubSection>

                    <p style={{ marginTop: 16, background: 'rgba(0,200,150,0.07)', borderRadius: 8, padding: '10px 14px', borderLeft: '3px solid #00C896' }}>
                        We do <strong>not</strong> collect your name, precise GPS location, contacts, photos, or
                        payment card details.
                    </p>
                </Section>

                <Section number="3" title="How We Use Information">
                    <BulletList items={[
                        'Provide and operate the App and deliver mod content;',
                        'Remember your preferences, language, favorites, and rewarded unlocks;',
                        'Send push notifications you have opted into;',
                        'Display and measure advertising;',
                        'Analyze usage to improve performance, security, and features;',
                        'Detect, prevent, and address fraud, abuse, or technical issues;',
                        'Comply with legal obligations.',
                    ]} />
                </Section>

                <Section number="4" title="Advertising">
                    <p style={{ marginBottom: 16 }}>
                        The App is supported by advertising delivered through{' '}
                        <strong style={{ color: '#E8F4F8' }}>Google AdMob</strong>, provided by Google LLC.
                        AdMob and its partners may collect and use your advertising identifier and related data
                        to serve personalized or non-personalized ads and to measure ad performance.
                    </p>
                    <BulletList items={[
                        <>Google's Privacy Policy: <ExternalLink href="https://policies.google.com/privacy" /></>,
                        <>Google's Partner Sites: <ExternalLink href="https://policies.google.com/technologies/partner-sites" /></>,
                        <>Manage ad settings: <ExternalLink href="https://adssettings.google.com" /></>,
                    ]} />

                    <SubSection title="Consent (EEA, UK, and other regions)">
                        <p>
                            Where required by law (for example under the EU/UK GDPR), we request your consent
                            before serving personalized ads using Google's Consent Management Platform (UMP /
                            consent form). You may withdraw or change your consent at any time within the App.
                        </p>
                    </SubSection>

                    <SubSection title="California / U.S. residents">
                        <p>
                            We do not "sell" personal information for money. Some sharing of advertising
                            identifiers for targeted advertising may be considered a "sale" or "sharing" under
                            certain U.S. state laws. You may opt out of personalized advertising using the device
                            and Google controls described above.
                        </p>
                    </SubSection>
                </Section>

                <Section number="5" title="Third-Party Services">
                    <p style={{ marginBottom: 16 }}>
                        We rely on the following service providers, each with its own privacy policy:
                    </p>
                    {[
                        { name: 'Google AdMob / Google AdSense', desc: 'advertising', url: 'https://policies.google.com/privacy' },
                        { name: 'Google Firebase (Cloud Messaging)', desc: 'push notifications', url: 'https://firebase.google.com/support/privacy' },
                        { name: 'Render', desc: 'backend hosting', url: 'https://render.com/privacy' },
                        { name: 'Neon', desc: 'database hosting', url: 'https://neon.tech/privacy-policy' },
                        { name: 'Netlify', desc: 'web hosting', url: 'https://www.netlify.com/privacy/' },
                    ].map(({ name, desc, url }) => (
                        <div key={name} style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '10px 14px', marginBottom: 6,
                            background: '#0F1923', borderRadius: 8, border: '1px solid #2D3748',
                            flexWrap: 'wrap', gap: 6,
                        }}>
                            <div>
                                <span style={{ fontWeight: 600, color: '#E8F4F8', fontSize: 14 }}>{name}</span>
                                <span style={{ color: '#94A3B8', fontSize: 13, marginLeft: 8 }}>– {desc}</span>
                            </div>
                            <ExternalLink href={url}>Privacy Policy ↗</ExternalLink>
                        </div>
                    ))}
                    <p style={{ marginTop: 14, fontSize: 13, color: '#94A3B8' }}>
                        These providers may process data on our behalf and may store data on servers located
                        outside your country.
                    </p>
                </Section>

                <Section number="6" title="Data Retention">
                    <p>
                        We retain information for as long as needed to provide the App and for legitimate
                        business or legal purposes. Logs (such as download and ad-event records) are kept for
                        a limited period and then deleted or anonymized.
                    </p>
                </Section>

                <Section number="7" title="Children's Privacy">
                    <div style={{
                        background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)',
                        borderRadius: 10, padding: '14px 18px', color: '#CBD5E1',
                    }}>
                        The App is intended for a <strong style={{ color: '#E8F4F8' }}>general audience and
                            is not directed to children under the age of 13</strong> (or the minimum age required
                        in your country). We do not knowingly collect personal information from children under
                        that age. If you believe a child has provided us personal information, contact us at{' '}
                        <a href="mailto:shrutmakadiya37@gmail.com" style={{ color: '#00C896' }}>
                            shrutmakadiya37@gmail.com
                        </a>{' '}
                        and we will delete it.
                    </div>
                </Section>

                <Section number="8" title="Your Rights">
                    <p>
                        Depending on where you live, you may have the right to access, correct, delete, or
                        restrict processing of your personal information, and to object to certain processing
                        or withdraw consent. To exercise these rights, contact us at{' '}
                        <a href="mailto:shrutmakadiya37@gmail.com" style={{ color: '#00C896' }}>
                            shrutmakadiya37@gmail.com
                        </a>
                        . You may also delete your local data by uninstalling the App.
                    </p>
                </Section>

                <Section number="9" title="Data Security">
                    <p>
                        We use reasonable technical and organizational measures (including HTTPS encryption in
                        transit, access controls, and rate limiting) to protect your information. However, no
                        method of transmission or storage is completely secure.
                    </p>
                </Section>

                <Section number="10" title="International Data Transfers">
                    <p>
                        Your information may be transferred to and processed in countries other than your own,
                        including where our service providers operate. We take steps to ensure such transfers
                        comply with applicable law.
                    </p>
                </Section>

                <Section number="11" title="Changes to This Policy">
                    <p>
                        We may update this Privacy Policy from time to time. We will post the updated version
                        with a new "Last updated" date. Continued use of the App after changes means you accept
                        the updated policy.
                    </p>
                </Section>

                <Section number="12" title="Contact Us">
                    <div style={{
                        background: '#1A2940', border: '1px solid #2D3748', borderRadius: 12,
                        padding: '20px 24px', display: 'flex', alignItems: 'center',
                        gap: 16, flexWrap: 'wrap',
                    }}>
                        <div style={{
                            width: 44, height: 44, background: 'rgba(0,200,150,0.15)',
                            borderRadius: 10, display: 'flex', alignItems: 'center',
                            justifyContent: 'center', fontSize: 20, flexShrink: 0,
                        }}>✉️</div>
                        <div>
                            <p style={{ color: '#94A3B8', fontSize: 13, marginBottom: 4 }}>
                                If you have questions about this Privacy Policy, reach us at:
                            </p>
                            <a href="mailto:shrutmakadiya37@gmail.com"
                                style={{ color: '#00C896', fontWeight: 600, fontSize: 15 }}>
                                shrutmakadiya37@gmail.com
                            </a>
                        </div>
                    </div>
                </Section>

                {/* Footer */}
                <div style={{ textAlign: 'center', marginTop: 48, color: '#4A5568', fontSize: 13 }}>
                    © 2026 Mods &amp; Addons for Minecraft PE. All rights reserved.
                </div>
            </div>
        </div>
    );
}
