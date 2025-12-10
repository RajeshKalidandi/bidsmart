import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, X, Zap, HelpCircle } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for trying out BidSmart',
    features: [
      { name: '5 analyses per month', included: true },
      { name: 'Basic price predictions', included: true },
      { name: 'eBay integration only', included: true },
      { name: 'Email support', included: true },
      { name: 'Comparable sales data', included: false },
      { name: 'Bidding strategies', included: false },
      { name: 'All platform integrations', included: false },
      { name: 'Inventory management', included: false },
      { name: 'Price alerts', included: false },
      { name: 'API access', included: false },
    ],
    cta: 'Get Started Free',
    popular: false,
    href: '/signup'
  },
  {
    name: 'Collector',
    price: '$29',
    period: '/month',
    description: 'For serious collectors who want an edge',
    features: [
      { name: '100 analyses per month', included: true },
      { name: 'Advanced price predictions', included: true },
      { name: 'All platform integrations', included: true },
      { name: 'Priority support', included: true },
      { name: 'Comparable sales data', included: true },
      { name: 'Bidding strategies', included: true },
      { name: 'Confidence intervals', included: true },
      { name: 'Inventory management', included: false },
      { name: 'Price alerts', included: false },
      { name: 'API access', included: false },
    ],
    cta: 'Start Free Trial',
    popular: true,
    href: '/signup?plan=collector'
  },
  {
    name: 'Pro',
    price: '$99',
    period: '/month',
    description: 'For professional resellers and dealers',
    features: [
      { name: 'Unlimited analyses', included: true },
      { name: 'Advanced price predictions', included: true },
      { name: 'All platform integrations', included: true },
      { name: 'Dedicated support', included: true },
      { name: 'Comparable sales data', included: true },
      { name: 'Bidding strategies', included: true },
      { name: 'Inventory management', included: true },
      { name: 'Profit tracking & tax reports', included: true },
      { name: 'Underpriced item alerts', included: true },
      { name: 'Full API access', included: true },
    ],
    cta: 'Start Free Trial',
    popular: false,
    href: '/signup?plan=pro'
  }
]

const faqs = [
  {
    question: 'How does the free trial work?',
    answer: 'You get 14 days of full access to the Collector or Pro plan features. No credit card required to start. If you don\'t upgrade, you\'ll automatically be moved to the Free plan.'
  },
  {
    question: 'Can I change plans anytime?',
    answer: 'Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect immediately, and we\'ll prorate any charges.'
  },
  {
    question: 'What platforms do you support?',
    answer: 'We currently support eBay, Heritage Auctions, and LiveAuctioneers. Catawiki, Sotheby\'s, and Christie\'s are coming soon. Free users only have access to eBay.'
  },
  {
    question: 'How accurate are the predictions?',
    answer: 'Our predictions are based on analysis of millions of completed auctions. On average, our predictions fall within 10-15% of the final sale price, with an 87% confidence rate for items with sufficient comparable data.'
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with BidSmart for any reason, contact us for a full refund.'
  },
  {
    question: 'Is there a discount for annual billing?',
    answer: 'Yes! Annual billing saves you 20%. Collector is $278/year ($23/mo) and Pro is $950/year ($79/mo).'
  }
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="success" className="mb-6">
            <Zap className="w-3 h-3 mr-1" />
            14-day free trial on all paid plans
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your collecting or reselling needs. 
            All plans include core features to help you win more auctions.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative ${plan.popular ? 'border-primary glow scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge>Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature.name} className="flex items-center gap-3 text-sm">
                        {feature.included ? (
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        )}
                        <span className={feature.included ? '' : 'text-muted-foreground'}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link href={plan.href} className="block">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? 'default' : 'outline'}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Enterprise & White-Label</h3>
                  <p className="text-muted-foreground">
                    Custom solutions for auction houses and large-scale resellers. 
                    White-label options, API integrations, and dedicated support.
                  </p>
                </div>
                <Link href="mailto:enterprise@bidsmart.com">
                  <Button size="lg" variant="outline">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Everything you need to know about BidSmart pricing
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index}>
                <h4 className="font-semibold mb-2 flex items-start gap-2">
                  <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h4>
                <p className="text-sm text-muted-foreground pl-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Stop Losing Money at Auctions?</h2>
          <p className="text-muted-foreground mb-8">
            Start your free trial today. No credit card required.
          </p>
          <Link href="/signup">
            <Button size="lg">Start Free Trial</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
