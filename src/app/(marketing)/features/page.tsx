import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  TrendingUp, 
  Clock, 
  Target, 
  BarChart3, 
  Shield, 
  Zap,
  Upload,
  Link as LinkIcon,
  Bell,
  Package,
  DollarSign,
  FileText,
  Globe,
  Cpu,
  LineChart,
  Users,
  ArrowRight
} from 'lucide-react'

const mainFeatures = [
  {
    icon: TrendingUp,
    title: 'AI Price Predictions',
    description: 'Our machine learning models analyze millions of completed auctions to predict what items will actually sell for, with confidence intervals so you know how certain the prediction is.',
    details: [
      'Predictions based on 50M+ completed auctions',
      'Confidence intervals (low, median, high)',
      '87% accuracy within 15% of final price',
      'Real-time market adjustments'
    ]
  },
  {
    icon: Target,
    title: 'Smart Bidding Strategies',
    description: 'Get personalized bidding strategies for every auction. Know exactly when to bid, how much to offer, and when to walk away.',
    details: [
      'Optimal bid timing recommendations',
      'Maximum bid calculations',
      'Win probability estimates',
      'Profit margin analysis'
    ]
  },
  {
    icon: BarChart3,
    title: 'Comparable Sales Data',
    description: 'See recent sales of similar items across all major auction platforms. Never guess what something is worth again.',
    details: [
      'Cross-platform sales history',
      'Condition-adjusted comparisons',
      'Price trend analysis',
      'Seasonal patterns'
    ]
  },
  {
    icon: Bell,
    title: 'Underpriced Item Alerts',
    description: 'Set up alerts for items you\'re interested in and get notified instantly when something hits the market below its value.',
    details: [
      'Keyword-based alerts',
      'Price threshold triggers',
      'Multi-platform monitoring',
      'Instant notifications'
    ],
    badge: 'Pro'
  },
  {
    icon: Package,
    title: 'Inventory Management',
    description: 'Track everything you buy and sell. Automatically calculate profits, fees, and shipping costs. Export for tax season.',
    details: [
      'Purchase tracking',
      'Automatic profit calculation',
      'Platform fee tracking',
      'Tax-ready reports'
    ],
    badge: 'Pro'
  },
  {
    icon: Cpu,
    title: 'API Access',
    description: 'Build your own tools on top of BidSmart. Full API access for custom integrations and automated workflows.',
    details: [
      'RESTful API',
      'Webhook support',
      'Bulk analysis endpoints',
      'Rate limits up to 10k/day'
    ],
    badge: 'Pro'
  }
]

const platforms = [
  { name: 'eBay', description: 'Full integration with buy-it-now and auction listings', status: 'Live' },
  { name: 'Heritage Auctions', description: 'Coins, comics, sports memorabilia, and more', status: 'Live' },
  { name: 'LiveAuctioneers', description: 'Art, antiques, and fine collectibles', status: 'Live' },
  { name: 'Catawiki', description: 'European auction marketplace', status: 'Coming Soon' },
  { name: 'Sotheby\'s', description: 'Fine art and luxury items', status: 'Coming Soon' },
  { name: 'Christie\'s', description: 'Premium auction house', status: 'Coming Soon' },
]

const howItWorks = [
  {
    step: 1,
    icon: Upload,
    title: 'Upload or Paste',
    description: 'Drop a photo of an item or paste any auction URL. Our AI identifies the item in seconds.'
  },
  {
    step: 2,
    icon: Cpu,
    title: 'AI Analysis',
    description: 'We analyze the item against millions of comparable sales and current market conditions.'
  },
  {
    step: 3,
    icon: LineChart,
    title: 'Get Predictions',
    description: 'Receive price predictions with confidence intervals and see what similar items sold for.'
  },
  {
    step: 4,
    icon: Target,
    title: 'Win Smart',
    description: 'Follow your custom bidding strategy to maximize wins and profits.'
  }
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="success" className="mb-6">
            <Zap className="w-3 h-3 mr-1" />
            Powered by AI trained on 50M+ auctions
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Everything You Need to
            <span className="gradient-text block mt-2">Win More Auctions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            BidSmart gives you the data-driven edge that professional dealers have used for years. 
            Stop guessing and start winning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How BidSmart Works</h2>
            <p className="text-muted-foreground">Four simple steps to auction success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="absolute top-8 left-1/2 w-full h-0.5 bg-border -z-10 hidden md:block" 
                     style={{ display: item.step === 4 ? 'none' : undefined }} />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to make smarter bids and bigger profits
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainFeatures.map((feature) => (
              <Card key={feature.title} className="relative">
                {feature.badge && (
                  <Badge className="absolute top-4 right-4">{feature.badge}</Badge>
                )}
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Supported Platforms</h2>
            <p className="text-muted-foreground">
              Works with all major auction platforms worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform) => (
              <div key={platform.name} className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                  <Globe className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{platform.name}</p>
                    <Badge variant={platform.status === 'Live' ? 'success' : 'secondary'} className="text-xs">
                      {platform.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{platform.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary">50M+</p>
              <p className="text-muted-foreground">Auctions Analyzed</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">87%</p>
              <p className="text-muted-foreground">Prediction Accuracy</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">$2.4M</p>
              <p className="text-muted-foreground">Saved by Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary">15K+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Win Smarter?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of collectors and resellers who never overpay at auctions.
          </p>
          <Link href="/signup">
            <Button size="lg">
              Start Your Free Trial
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
