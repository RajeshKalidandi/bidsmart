'use client'

import Link from 'next/link'
import { 
  TrendingUp, 
  Search, 
  Clock, 
  DollarSign, 
  ArrowRight,
  Gavel,
  Target,
  BarChart3,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tables } from '@/types/database'

interface DashboardContentProps {
  profile: Tables<'profiles'> | null
  recentAuctions: Tables<'auctions'>[]
  recentPredictions: (Tables<'predictions'> & { auctions: Tables<'auctions'> | null })[]
}

export function DashboardContent({ profile, recentAuctions, recentPredictions }: DashboardContentProps) {
  const analysesLimit = profile?.subscription_tier === 'pro' 
    ? Infinity 
    : profile?.subscription_tier === 'collector' 
      ? 100 
      : 5

  const analysesUsed = profile?.analyses_used_this_month || 0
  const analysesRemaining = analysesLimit === Infinity ? 'Unlimited' : analysesLimit - analysesUsed

  const stats = [
    {
      title: 'Analyses This Month',
      value: analysesUsed.toString(),
      subtitle: `${analysesRemaining} remaining`,
      icon: Search,
      color: 'text-blue-400'
    },
    {
      title: 'Active Watches',
      value: recentAuctions.filter(a => a.status === 'watching').length.toString(),
      subtitle: 'Auctions tracked',
      icon: Clock,
      color: 'text-yellow-400'
    },
    {
      title: 'Win Rate',
      value: '73%',
      subtitle: 'Last 30 days',
      icon: Target,
      color: 'text-green-400'
    },
    {
      title: 'Total Saved',
      value: '$2,450',
      subtitle: 'vs. market price',
      icon: DollarSign,
      color: 'text-primary'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your auctions today.
          </p>
        </div>
        <Link href="/analyze">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Analysis
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.subtitle}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-secondary flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Usage Progress (for non-pro users) */}
      {profile?.subscription_tier !== 'pro' && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-medium">Monthly Analysis Usage</p>
                <p className="text-sm text-muted-foreground">
                  {analysesUsed} of {analysesLimit} analyses used
                </p>
              </div>
              <Link href="/settings">
                <Button variant="outline" size="sm">
                  Upgrade Plan
                </Button>
              </Link>
            </div>
            <Progress value={(analysesUsed / (analysesLimit as number)) * 100} className="mt-4" />
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/analyze">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Analyze Auction</p>
                <p className="text-sm text-muted-foreground">Get price predictions</p>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/inventory">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="font-semibold">View Inventory</p>
                <p className="text-sm text-muted-foreground">Track your items</p>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/alerts">
          <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
            <CardContent className="pt-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="font-semibold">Set Alerts</p>
                <p className="text-sm text-muted-foreground">Find underpriced items</p>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Analyses */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Analyses</CardTitle>
            <CardDescription>Your latest price predictions</CardDescription>
          </CardHeader>
          <CardContent>
            {recentPredictions.length > 0 ? (
              <div className="space-y-4">
                {recentPredictions.map((prediction) => (
                  <div key={prediction.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Gavel className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {prediction.auctions?.title || 'Unknown Auction'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ${prediction.predicted_price_low?.toLocaleString()} - ${prediction.predicted_price_high?.toLocaleString()}
                      </p>
                    </div>
                    <Badge variant={prediction.confidence_score >= 80 ? 'success' : prediction.confidence_score >= 60 ? 'warning' : 'secondary'}>
                      {prediction.confidence_score}%
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">No analyses yet</p>
                <Link href="/analyze">
                  <Button variant="outline" size="sm">
                    Start Your First Analysis
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Watched Auctions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Watched Auctions</CardTitle>
            <CardDescription>Auctions you&apos;re tracking</CardDescription>
          </CardHeader>
          <CardContent>
            {recentAuctions.length > 0 ? (
              <div className="space-y-4">
                {recentAuctions.map((auction) => (
                  <div key={auction.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{auction.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {auction.platform} • ${auction.current_price?.toLocaleString() || 'N/A'}
                      </p>
                    </div>
                    <Badge variant={
                      auction.status === 'watching' ? 'secondary' :
                      auction.status === 'bidding' ? 'warning' :
                      auction.status === 'won' ? 'success' : 'destructive'
                    }>
                      {auction.status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">No watched auctions</p>
                <Link href="/analyze">
                  <Button variant="outline" size="sm">
                    Analyze an Auction
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
