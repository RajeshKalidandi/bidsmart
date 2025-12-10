import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Gavel, 
  Target, 
  Users, 
  TrendingUp, 
  Heart,
  Linkedin,
  Twitter,
  ArrowRight
} from 'lucide-react'

const team = [
  {
    name: 'Alex Chen',
    role: 'CEO & Co-founder',
    bio: 'Former data scientist at eBay. Lost $10K on bad auction bids before building BidSmart.',
    avatar: 'AC'
  },
  {
    name: 'Sarah Martinez',
    role: 'CTO & Co-founder',
    bio: 'ML engineer with 10+ years experience. Previously at Google and Stripe.',
    avatar: 'SM'
  },
  {
    name: 'David Park',
    role: 'Head of Product',
    bio: 'Vintage watch collector and former product lead at Heritage Auctions.',
    avatar: 'DP'
  },
  {
    name: 'Emily Thompson',
    role: 'Head of Data',
    bio: 'PhD in Economics. Specializes in auction theory and market dynamics.',
    avatar: 'ET'
  }
]

const values = [
  {
    icon: Target,
    title: 'Accuracy First',
    description: 'We obsess over prediction accuracy. Every percentage point matters when your money is on the line.'
  },
  {
    icon: Users,
    title: 'User Empowerment',
    description: 'We give you the tools and data to make your own decisions. We inform, you decide.'
  },
  {
    icon: Heart,
    title: 'Collector Passion',
    description: 'We\'re collectors ourselves. We understand the thrill of the hunt and the pain of overpaying.'
  },
  {
    icon: TrendingUp,
    title: 'Continuous Improvement',
    description: 'Our algorithms learn from every auction. The more data we have, the better we get.'
  }
]

const milestones = [
  { year: '2022', event: 'BidSmart founded by Alex and Sarah after losing $10K on bad auction bids' },
  { year: '2023', event: 'Launched beta with eBay integration. First 1,000 users.' },
  { year: '2023', event: 'Added Heritage Auctions and LiveAuctioneers support' },
  { year: '2024', event: 'Reached 15,000 active users and $50M in analyzed auctions' },
  { year: '2024', event: 'Launched Pro tier with inventory management and alerts' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              We&apos;re Building the
              <span className="gradient-text block mt-2">Bloomberg Terminal for Auctions</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              BidSmart was born from frustration. Our founders lost thousands of dollars overpaying at 
              auctions because they were bidding blind. Now we&apos;re on a mission to give every collector 
              and reseller the same data-driven edge that professionals have.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Most people lose money at auctions because they&apos;re bidding blind. They see something 
                they want, guess what it&apos;s worth, and either overpay or get outbid by someone who knows 
                something they don&apos;t.
              </p>
              <p className="text-lg text-muted-foreground">
                We&apos;re changing that. BidSmart analyzes thousands of completed auctions to predict what 
                items will actually sell for and tells you exactly when to bid, how much to offer, and 
                when to walk away.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-secondary">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">50M+</p>
                  <p className="text-sm text-muted-foreground">Auctions Analyzed</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">15K+</p>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">$2.4M</p>
                  <p className="text-sm text-muted-foreground">Saved by Users</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">87%</p>
                  <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
            <p className="text-muted-foreground">Collectors, data nerds, and auction enthusiasts</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">{member.avatar}</span>
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {index < milestones.length - 1 && <div className="w-0.5 h-full bg-border" />}
                </div>
                <div className="pb-8">
                  <p className="text-sm text-primary font-semibold">{milestone.year}</p>
                  <p className="text-muted-foreground">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-muted-foreground mb-8">
            Help us level the playing field for collectors and resellers everywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg">
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="mailto:careers@bidsmart.com">
              <Button size="lg" variant="outline">
                View Open Positions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
