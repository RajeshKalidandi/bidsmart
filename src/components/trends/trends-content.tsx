'use client'

import { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Flame,
  Clock,
  DollarSign,
  Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock data for market trends
const hotCategories = [
  { name: 'Vintage Watches', change: +15.3, volume: '12.4K', avgPrice: '$2,450' },
  { name: 'Pokemon Cards', change: +22.1, volume: '45.2K', avgPrice: '$185' },
  { name: 'Sports Memorabilia', change: +8.7, volume: '8.9K', avgPrice: '$340' },
  { name: 'Comic Books', change: +5.2, volume: '15.3K', avgPrice: '$125' },
  { name: 'Vinyl Records', change: +3.8, volume: '22.1K', avgPrice: '$45' },
]

const coolingCategories = [
  { name: 'NFTs', change: -34.2, volume: '2.1K', avgPrice: '$89' },
  { name: 'Beanie Babies', change: -12.5, volume: '890', avgPrice: '$15' },
  { name: 'Fidget Spinners', change: -8.9, volume: '450', avgPrice: '$8' },
]

const recentDeals = [
  { title: 'Rolex Daytona 116500LN', platform: 'eBay', soldPrice: 28500, predictedPrice: 32000, savings: 3500 },
  { title: 'PSA 10 Charizard 1st Ed', platform: 'Heritage', soldPrice: 12400, predictedPrice: 14200, savings: 1800 },
  { title: 'Signed Michael Jordan Jersey', platform: 'LiveAuctioneers', soldPrice: 4200, predictedPrice: 4800, savings: 600 },
  { title: 'Amazing Fantasy #15 CGC 4.0', platform: 'Heritage', soldPrice: 18500, predictedPrice: 21000, savings: 2500 },
  { title: 'Omega Speedmaster Moon Watch', platform: 'eBay', soldPrice: 5800, predictedPrice: 6500, savings: 700 },
]

const priceHistory = [
  { month: 'Jul', watches: 2100, cards: 150, sports: 280 },
  { month: 'Aug', watches: 2250, cards: 165, sports: 295 },
  { month: 'Sep', watches: 2180, cards: 172, sports: 310 },
  { month: 'Oct', watches: 2340, cards: 180, sports: 325 },
  { month: 'Nov', watches: 2420, cards: 185, sports: 340 },
  { month: 'Dec', watches: 2450, cards: 185, sports: 340 },
]

export function TrendsContent() {
  const [timeframe, setTimeframe] = useState('30d')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Market Trends</h1>
          <p className="text-muted-foreground mt-1">
            Real-time insights into auction market dynamics
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={timeframe === '7d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeframe('7d')}
          >
            7D
          </Button>
          <Button
            variant={timeframe === '30d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeframe('30d')}
          >
            30D
          </Button>
          <Button
            variant={timeframe === '90d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeframe('90d')}
          >
            90D
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Auctions Analyzed</p>
                <p className="text-2xl font-bold">1.2M</p>
                <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                  <ArrowUp className="w-3 h-3" /> 12% vs last month
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Sale Price</p>
                <p className="text-2xl font-bold">$847</p>
                <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                  <ArrowUp className="w-3 h-3" /> 5.2% vs last month
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hot Categories</p>
                <p className="text-2xl font-bold">5</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Above 5% growth
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Best Deal Found</p>
                <p className="text-2xl font-bold text-green-400">-42%</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Below market value
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Price Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Price Trends by Category</CardTitle>
          <CardDescription>Average sale prices over time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {priceHistory.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col gap-1">
                  <div 
                    className="w-full bg-primary rounded-t"
                    style={{ height: `${(data.watches / 30)}px` }}
                    title={`Watches: $${data.watches}`}
                  />
                  <div 
                    className="w-full bg-blue-400 rounded"
                    style={{ height: `${(data.cards / 2.5)}px` }}
                    title={`Cards: $${data.cards}`}
                  />
                  <div 
                    className="w-full bg-yellow-400 rounded-b"
                    style={{ height: `${(data.sports / 4)}px` }}
                    title={`Sports: $${data.sports}`}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-sm text-muted-foreground">Watches</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-blue-400" />
              <span className="text-sm text-muted-foreground">Cards</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-yellow-400" />
              <span className="text-sm text-muted-foreground">Sports</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hot Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" />
              Trending Up
            </CardTitle>
            <CardDescription>Categories with rising prices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {hotCategories.map((category) => (
                <div key={category.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.volume} auctions • {category.avgPrice} avg
                    </p>
                  </div>
                  <Badge variant="success" className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +{category.change}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cooling Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-blue-400" />
              Cooling Down
            </CardTitle>
            <CardDescription>Categories with declining prices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {coolingCategories.map((category) => (
                <div key={category.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.volume} auctions • {category.avgPrice} avg
                    </p>
                  </div>
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    {category.change}%
                  </Badge>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <p className="text-sm text-blue-400">
                <strong>Pro Tip:</strong> Declining categories can be buying opportunities 
                if you believe in long-term value. Use BidSmart to find underpriced items.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Deals */}
      <Card>
        <CardHeader>
          <CardTitle>Best Recent Deals</CardTitle>
          <CardDescription>Items that sold significantly below predicted value</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentDeals.map((deal, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{deal.title}</p>
                  <p className="text-sm text-muted-foreground">{deal.platform}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-muted-foreground">Sold For</p>
                  <p className="font-medium">${deal.soldPrice.toLocaleString()}</p>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-sm text-muted-foreground">Predicted</p>
                  <p className="font-medium text-muted-foreground">${deal.predictedPrice.toLocaleString()}</p>
                </div>
                <Badge variant="success" className="flex items-center gap-1">
                  <ArrowDown className="w-3 h-3" />
                  ${deal.savings.toLocaleString()} saved
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Market Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Market Insights</CardTitle>
          <CardDescription>AI-generated market analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-secondary">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Best Time to Buy
              </h4>
              <p className="text-sm text-muted-foreground">
                Auction activity typically drops 15-20% during early morning hours (2-6 AM PST). 
                This is often the best time to snipe deals with less competition.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-secondary">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                Seasonal Trend
              </h4>
              <p className="text-sm text-muted-foreground">
                Holiday season typically sees 20-30% higher prices due to increased demand. 
                Consider buying in January-February when prices often dip post-holidays.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
