import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground mb-8">Last updated: December 10, 2024</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using BidSmart, you agree to be bound by these Terms of Service. If you do not 
                agree to these terms, do not use our service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground">
                BidSmart provides auction price predictions, bidding strategies, and related tools to help users 
                make informed decisions at online auctions. Our predictions are based on historical data and 
                machine learning algorithms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. No Guarantee of Results</h2>
              <p className="text-muted-foreground">
                <strong>Important:</strong> BidSmart provides predictions and recommendations only. We do not 
                guarantee the accuracy of our predictions or that you will win auctions or make profits. Auction 
                outcomes depend on many factors beyond our control. Use our service as one tool among many in 
                your decision-making process.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. User Accounts</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>You must provide accurate information when creating an account</li>
                <li>You are responsible for maintaining the security of your account</li>
                <li>You must be at least 18 years old to use BidSmart</li>
                <li>One account per person; account sharing is prohibited</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Subscription and Billing</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Paid subscriptions are billed monthly or annually in advance</li>
                <li>You can cancel anytime; access continues until the end of the billing period</li>
                <li>Refunds are available within 30 days of initial purchase</li>
                <li>We may change pricing with 30 days notice</li>
                <li>Failed payments may result in service suspension</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Acceptable Use</h2>
              <p className="text-muted-foreground mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Use BidSmart for any illegal purpose</li>
                <li>Attempt to reverse engineer our algorithms</li>
                <li>Scrape or automate access beyond API limits</li>
                <li>Share your account credentials</li>
                <li>Resell or redistribute our data without permission</li>
                <li>Interfere with or disrupt our services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Intellectual Property</h2>
              <p className="text-muted-foreground">
                BidSmart and its content, features, and functionality are owned by us and protected by copyright, 
                trademark, and other laws. You may not copy, modify, or distribute our content without permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, BidSmart shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages, including lost profits, arising from your use of the 
                service. Our total liability shall not exceed the amount you paid us in the 12 months preceding 
                the claim.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground">
                BidSmart is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not 
                warrant that the service will be uninterrupted, error-free, or that our predictions will be accurate.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">10. Termination</h2>
              <p className="text-muted-foreground">
                We may terminate or suspend your account at any time for violation of these terms. You may 
                terminate your account at any time through your account settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">11. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may modify these terms at any time. We will notify you of significant changes via email 
                or through our service. Continued use after changes constitutes acceptance.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">12. Governing Law</h2>
              <p className="text-muted-foreground">
                These terms are governed by the laws of the State of California, without regard to conflict 
                of law principles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">13. Contact</h2>
              <p className="text-muted-foreground">
                For questions about these terms, contact us at:<br />
                Email: legal@bidsmart.com<br />
                Address: 123 Auction Lane, San Francisco, CA 94102
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
