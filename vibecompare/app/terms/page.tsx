export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto prose prose-gray dark:prose-invert">
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>Acceptance of Terms</h2>
        <p>
          By accessing and using VibeCompare, you accept and agree to be bound by the terms and provision 
          of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>

        <h2>Description of Service</h2>
        <p>
          VibeCompare is a platform for discovering, comparing, and reviewing coding tools and development 
          environments. We provide a community-driven database where users can vote, comment, and favorite 
          various development tools.
        </p>

        <h2>User Accounts</h2>
        <h3>Registration</h3>
        <ul>
          <li>You must provide accurate and complete information when creating an account</li>
          <li>You are responsible for maintaining the security of your account</li>
          <li>You must be at least 13 years old to create an account</li>
        </ul>

        <h3>Account Responsibilities</h3>
        <ul>
          <li>You are responsible for all activities that occur under your account</li>
          <li>You must notify us immediately of any unauthorized use of your account</li>
          <li>We reserve the right to suspend or terminate accounts that violate these terms</li>
        </ul>

        <h2>User Content</h2>
        <h3>Content Guidelines</h3>
        <p>When posting content (comments, reviews, etc.), you agree to:</p>
        <ul>
          <li>Provide honest and accurate information</li>
          <li>Respect other users and maintain a professional tone</li>
          <li>Not post spam, promotional content, or irrelevant material</li>
          <li>Not violate any laws or infringe on others&apos; rights</li>
        </ul>

        <h3>Content Ownership</h3>
        <ul>
          <li>You retain ownership of content you submit</li>
          <li>You grant us a license to use, display, and distribute your content on our platform</li>
          <li>We may remove content that violates our guidelines</li>
        </ul>

        <h2>Voting and Reviews</h2>
        <ul>
          <li>Votes and reviews should reflect your genuine opinion</li>
          <li>Manipulation of voting systems is prohibited</li>
          <li>We reserve the right to remove fraudulent votes or reviews</li>
        </ul>

        <h2>Prohibited Uses</h2>
        <p>You may not use our service to:</p>
        <ul>
          <li>Violate any applicable laws or regulations</li>
          <li>Transmit malicious code or engage in hacking activities</li>
          <li>Impersonate others or provide false information</li>
          <li>Spam or harass other users</li>
          <li>Scrape or automatically collect data from our site</li>
        </ul>

        <h2>Intellectual Property</h2>
        <ul>
          <li>Our website design, logo, and original content are protected by copyright</li>
          <li>Tool logos and trademarks belong to their respective owners</li>
          <li>You may not use our intellectual property without permission</li>
        </ul>

        <h2>Privacy</h2>
        <p>
          Your privacy is important to us. Please review our Privacy Policy, which also governs your use 
          of the service, to understand our practices.
        </p>

        <h2>Disclaimers</h2>
        <ul>
          <li>Our service is provided &quot;as is&quot; without warranties of any kind</li>
          <li>We do not guarantee the accuracy of user-generated content</li>
          <li>Tool information may become outdated; always verify with official sources</li>
        </ul>

        <h2>Limitation of Liability</h2>
        <p>
          VibeCompare shall not be liable for any indirect, incidental, special, consequential, or punitive 
          damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
        </p>

        <h2>Termination</h2>
        <p>
          We may terminate or suspend your account and bar access to the service immediately, without prior 
          notice or liability, for any reason whatsoever, including breach of the Terms.
        </p>

        <h2>Changes to Terms</h2>
        <p>
          We reserve the right to modify or replace these Terms at any time. If a revision is material, we 
          will try to provide at least 30 days notice prior to any new terms taking effect.
        </p>

        <h2>Governing Law</h2>
        <p>
          These Terms shall be interpreted and governed by the laws of the jurisdiction in which VibeCompare 
          operates, without regard to its conflict of law provisions.
        </p>

        <h2>Contact Information</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us at{" "}
          <a href="mailto:legal@vibecompare.com">legal@vibecompare.com</a>.
        </p>
      </div>
    </div>
  )
}