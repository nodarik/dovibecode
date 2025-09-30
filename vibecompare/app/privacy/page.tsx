export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto prose prose-gray dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>Introduction</h2>
        <p>
          VibeCompare (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy 
          explains how we collect, use, disclose, and safeguard your information when you visit our website 
          and use our services.
        </p>

        <h2>Information We Collect</h2>
        
        <h3>Information You Provide</h3>
        <ul>
          <li>Account information (name, email address) when you sign up</li>
          <li>Profile information you choose to provide</li>
          <li>Comments, votes, and favorites you submit</li>
          <li>Messages you send through our contact form</li>
        </ul>

        <h3>Information We Collect Automatically</h3>
        <ul>
          <li>Usage data and analytics</li>
          <li>Device and browser information</li>
          <li>IP address and location data</li>
          <li>Cookies and similar tracking technologies</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide and maintain our services</li>
          <li>Authenticate users and prevent fraud</li>
          <li>Send you important updates and notifications</li>
          <li>Improve our website and user experience</li>
          <li>Analyze usage patterns and trends</li>
        </ul>

        <h2>Information Sharing</h2>
        <p>We do not sell, trade, or otherwise transfer your personal information to third parties except:</p>
        <ul>
          <li>With your explicit consent</li>
          <li>To trusted service providers who assist in operating our website</li>
          <li>When required by law or to protect our rights</li>
          <li>In connection with a business transfer or merger</li>
        </ul>

        <h2>Data Security</h2>
        <p>
          We implement appropriate security measures to protect your personal information against unauthorized 
          access, alteration, disclosure, or destruction. However, no method of transmission over the internet 
          is 100% secure.
        </p>

        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access and update your personal information</li>
          <li>Delete your account and associated data</li>
          <li>Opt out of non-essential communications</li>
          <li>Request a copy of your data</li>
        </ul>

        <h2>Cookies</h2>
        <p>
          We use cookies to enhance your experience, analyze site usage, and assist in our marketing efforts. 
          You can control cookie preferences through your browser settings.
        </p>

        <h2>Third-Party Services</h2>
        <p>Our website may contain links to third-party sites. We are not responsible for their privacy practices.</p>

        <h2>Children&apos;s Privacy</h2>
        <p>
          Our service is not intended for children under 13. We do not knowingly collect personal information 
          from children under 13.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
          the new policy on this page with an updated date.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at{" "}
          <a href="mailto:privacy@vibecompare.com">privacy@vibecompare.com</a>.
        </p>
      </div>
    </div>
  )
}