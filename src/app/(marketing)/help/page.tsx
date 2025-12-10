'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Search, 
  HelpCircle, 
  CreditCard, 
  Settings, 
  BarChart3,
  Bell,
  Package,
  Zap,
  MessageCircle,
  Mail,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react'

const categories = [
  {
    icon: Zap,
    title: 'Getting Started',
    description: 'New to BidSmart? Start here.',
    articles: [
      'How to create your account',
      'Understanding price predictions',
      'Your first auction analysis',
      'Setting up your profile'
    ]
  },
  {
    icon: BarChart3,
    title: 'Price Predictions',
    description: 'Learn how our predictions work.',
    articles: [
      'How we calculate predictions',
      'Understanding confidence intervals',
      'Why predictions may vary',
      'Comparable sales explained'
    ]
  },
  {
    icon: CreditCard,
    title: 'Billing & Subscriptions',
    description: 'Manage your subscription.',
    articles: [
      'Changing your plan',
      'Canceling your subscription',
      'Refund policy',
      'Payment methods'
    ]
  },
  {
    icon: Package,
    title: 'Inventory (Pro)',
    description: 'Track your purchases and profits.',
    articles: [
      'Adding items to inventory',
      'Tracking sales and profits',
      'Exporting for taxes',
      'Inventory best practices'
    ]
  },
  {
    icon: Bell,
    title: 'Alerts (Pro)',
    description: 'Set up price alerts.',
    articles: [
      'Creating your first alert',
      'Alert keywords and filters',
      'Managing notifications',
      'Alert best practices'
    ]
  },
  {
    icon: Settings,
    title: 'Account Settings',
    description: 'Manage your account.',
    articles: [
      'Updating your profile',
      'Changing your password',
      'Two-factor authentication',
      'Deleting your account'
    ]
  }
]

const faqs = [
  {
    question: 'How accurate are the price predictions?',
    answer: 'Our predictions are based on analysis of over 50 million completed auctions. On average, our predictions fall within 10-15% of the final sale price, with an 87% confidence rate for items with sufficient comparable data. Accuracy varies by category and available data.'
  },
  {
    question: 'Which auction platforms do you support?',
    answer: 'We currently support eBay, Heritage Auctions, and LiveAuctioneers. Catawiki, Sotheby\'s, and Christie\'s are coming soon. Free users only have access to eBay; paid plans include all platforms.'
  },
  {
    question: 'Can I get a refund if the predictions are wrong?',
    answer: 'We offer a 30-day money-back guarantee for new subscribers. However, please understand that predictions are estimates based on historical data—we cannot guarantee specific outcomes. Auction results depend on many factors beyond our control.'
  },
  {
    question: 'How do I cancel my subscription?',
    answer: 'Go to Settings > Subscription and click "Manage Subscription" to access the billing portal. You can cancel anytime, and your access continues until the end of your billing period.'
  },
  {
    question: 'What\'s the difference between Collector and Pro plans?',
    answer: 'Collector gives you 100 analyses/month with all prediction features. Pro adds unlimited analyses, inventory management, underpriced item alerts, tax reports, and API access. See our pricing page for full details.'
  },
  {
    question: 'How do I analyze an auction?',
    answer: 'Go to the Analyze page, paste any auction URL (eBay, Heritage, etc.) or upload an image of the item. Our AI will identify the item and provide price predictions, comparable sales, and bidding strategies within seconds.'
  }
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero with Search */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-card border-b border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">How can we help?</h1>
          <p className="text-muted-foreground mb-8">
            Search our knowledge base or browse categories below
          </p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Card key={category.title} className="hover:border-primary/50 transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.articles.map((article) => (
                      <li key={article}>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                          {article}
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary transition-colors"
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-muted-foreground">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
            <p className="text-muted-foreground">
              Our support team is here to help you succeed
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Live Chat</h3>
                    <p className="text-sm text-muted-foreground">Chat with our team in real-time</p>
                  </div>
                  <Button>Start Chat</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Available Mon-Fri, 9am-6pm PST
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">Email Support</h3>
                    <p className="text-sm text-muted-foreground">We&apos;ll respond within 24 hours</p>
                  </div>
                  <Link href="mailto:support@bidsmart.com">
                    <Button variant="outline">Send Email</Button>
                  </Link>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  support@bidsmart.com
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
