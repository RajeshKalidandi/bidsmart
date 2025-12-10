import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Gavel, 
  TrendingUp, 
  Clock, 
  Zap, 
  BarChart3, 
  Shield, 
  Target,
  DollarSign,
  Bell,
  Package,
  CheckCircle,
  ArrowRight,
  Star
} from 'lucide-react'

const features = [
  {
    icon: TrendingUp,
    title: 'Price Predictions',
    description: 'AI-powered predictions with confidence intervals based on thousands of completed auctions.'
  },
  {
    icon: Clock,
    title: 'Perfect Timing',
    description: 'Know exactly when to bid for maximum impact. Our algorithm tells you the optimal moment.'
  },
  {
    icon: Zap,
    title: 'Unfair Advantage',
    description: 'See what items will actually sell for before anyone else. Stop bidding blind.'
  },
  {
    icon: BarChart3,
    title: 'Comparable Sales',
    description: 'Instant access to similar items that sold recently with prices and conditions.'
  },
  {
    icon: Shield,
    title: 'Risk Assessment',
    description: 'Know your profit margins before you bid. Never overpay again.'
  },
  {
    icon: Target,
    title: 'Smart Strategies',
    description: 'Custom bidding strategies for each auction based on competition and timing.'
  }
]

const platforms = [
  { name: 'eBay', status: 'Live' },
  { name: 'Heritage Auctions', status: 'Live' },
  { name: 'LiveAuctioneers', status: 'Live' },
  { name: 'Catawiki', status: 'Coming Soon' },
  { name: 'Sotheby\'s', status: 'Coming Soon' },
  { name: 'Christie\'s', status: 'Coming Soon' },
]

const testimonials = [
  {
    quote: "I used to lose money on 40% of my flips. With BidSmart, I'm profitable on 90%+ of purchases.",
    author: "Marcus T.",
    role: "Professional Reseller",
    profit: "+$12,400/month"
  },
  {
    quote: "The price predictions are scary accurate. It's like having insider information for every auction.",
    author: "Sarah K.",
    role: "Vintage Watch Collector",
    profit: "Saved $8,200"
  },
  {
    quote: "Finally stopped overpaying for comic books. The comparable sales feature alone is worth the subscription.",
    author: "David R.",
    role: "Comic Book Investor",
    profit: "+$5,800/month"
  }
]

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Try BidSmart with limited features',
    features: [
      '5 analyses per month',
      'Basic price predictions',
      'eBay integration only',
      'Email support'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Collector',
    price: '$29',
    period: '/month',
    description: 'For serious collectors who want an edge',
    features: [
      '100 analyses per month',
      'Advanced price predictions',
      'All platform integrations',
      'Comparable sales data',
      'Bidding strategies',
      'Priority support'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Pro',
    price: '$99',
    period: '/month',
    description: 'For professional resellers and dealers',
    features: [
      'Unlimited analyses',
      'Bulk analysis tools',
      'Inventory management',
      'Profit margin tracking',
      'Tax reporting',
      'Underpriced item alerts',
      'API access',
      'Dedicated support'
    ],
    cta: 'Start Free Trial',
    popular: false
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="success" className="mb-6">
              <Zap className="w-3 h-3 mr-1" />
              Now analyzing 50,000+ auctions daily
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Stop Bidding Blind.
              <span className="gradient-text block mt-2">Start Winning Smart.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              BidSmart predicts auction prices and tells you exactly when to bid, how much to offer, 
              and when to walk away. Turn gut-feeling bidding into data-driven profits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="#demo">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  See How It Works
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • 14-day free trial
            </p>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl glow">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Auction Card Preview */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Rolex Submariner 16610 - 2008</h3>
                      <p className="text-sm text-muted-foreground">eBay • Ends in 2h 34m</p>
                    </div>
                    <Badge variant="success">High Confidence</Badge>
                  </div>
                  <div className="h-48 bg-secondary rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2">
                        <Gavel className="w-8 h-8 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground">Auction Preview</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">Current Bid</p>
                      <p className="text-2xl font-bold">$7,250</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">Predicted Final</p>
                      <p className="text-2xl font-bold text-primary">$8,400-$9,200</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">Your Max Bid</p>
                      <p className="text-2xl font-bold">$8,100</p>
                    </div>
                  </div>
                </div>

                {/* Strategy Panel */}
                <div className="bg-secondary rounded-lg p-4 space-y-4">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Bidding Strategy
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">1</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Wait until final 30 seconds</p>
                        <p className="text-xs text-muted-foreground">Snipe timing optimal</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">2</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Bid $8,100 maximum</p>
                        <p className="text-xs text-muted-foreground">15% profit margin at resale</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">3</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Walk away above $8,500</p>
                        <p className="text-xs text-muted-foreground">Risk exceeds reward</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Win Probability</span>
                      <span className="font-bold text-primary">73%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-2">
                      <span className="text-muted-foreground">Expected Profit</span>
                      <span className="font-bold text-green-400">+$1,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-border bg-card">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-muted-foreground mb-8">Works with your favorite auction platforms</p>
          <div className="flex flex-wrap justify-center gap-8">
            {platforms.map((platform) => (
              <div key={platform.name} className="flex items-center gap-2">
                <span className="font-medium">{platform.name}</span>
                <Badge variant={platform.status === 'Live' ? 'success' : 'secondary'} className="text-xs">
                  {platform.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Your Unfair Advantage in Every Auction
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Stop guessing what items are worth. Get data-driven insights that turn you into a profit machine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How BidSmart Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to never overpay at an auction again.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload or Paste</h3>
              <p className="text-muted-foreground">
                Drop a photo or paste an auction URL. Our AI identifies the item instantly.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Predictions</h3>
              <p className="text-muted-foreground">
                See price predictions, comparable sales, and confidence intervals in seconds.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Win Smart</h3>
              <p className="text-muted-foreground">
                Follow your custom bidding strategy. Know exactly when and how much to bid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted by Collectors & Resellers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands who've stopped bidding blind and started winning smart.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                    <Badge variant="success">{testimonial.profit}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your collecting or reselling needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative ${plan.popular ? 'border-primary glow' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge>Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup" className="block">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? 'default' : 'outline'}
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

      {/* Pro Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">Pro Features</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Built for Professional Resellers
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                The Pro plan includes everything you need to run a profitable reselling business.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Inventory Management</h4>
                    <p className="text-sm text-muted-foreground">Track all your purchases, costs, and sales in one place.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Profit Tracking</h4>
                    <p className="text-sm text-muted-foreground">Automatic profit calculations including fees and shipping.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Bell className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Underpriced Alerts</h4>
                    <p className="text-sm text-muted-foreground">Get notified when items hit the market below their value.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                  <div>
                    <p className="font-semibold">Monthly Revenue</p>
                    <p className="text-2xl font-bold text-primary">$24,850</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">Items Sold</p>
                    <p className="text-xl font-bold">47</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">Avg Profit</p>
                    <p className="text-xl font-bold text-green-400">+23%</p>
                  </div>
                </div>
                <div className="p-4 bg-secondary rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Recent Sales</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Vintage Omega Seamaster</span>
                      <span className="text-green-400">+$420</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>1st Edition Pokemon Cards</span>
                      <span className="text-green-400">+$890</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Signed Baseball Collection</span>
                      <span className="text-green-400">+$1,250</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Stop Losing Money at Auctions?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of collectors and resellers who use BidSmart to make smarter bids and bigger profits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg">
                Start Your Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
