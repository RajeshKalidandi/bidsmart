'use client'

import { useState, useCallback } from 'react'
import { 
  Upload, 
  Link as LinkIcon, 
  Loader2, 
  TrendingUp,
  Clock,
  Target,
  DollarSign,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Gavel
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Tables } from '@/types/database'
import { createClient } from '@/lib/supabase/client'

interface AnalyzeContentProps {
  profile: Tables<'profiles'> | null
  userId: string
}

interface PredictionResult {
  title: string
  platform: string
  category: string
  currentPrice: number
  predictedLow: number
  predictedHigh: number
  predictedMedian: number
  confidence: number
  endTime: string
  comparableSales: {
    title: string
    soldPrice: number
    soldDate: string
    platform: string
  }[]
  biddingStrategy: {
    maxBid: number
    optimalBidTime: string
    steps: string[]
    winProbability: number
    expectedProfit: number
  }
}

// Mock prediction function - in production, this would call your AI/ML backend
async function generatePrediction(input: string, type: 'url' | 'image'): Promise<PredictionResult> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Mock data - replace with actual API call
  return {
    title: type === 'url' ? 'Vintage Rolex Submariner 16610 - 2008' : 'Analyzed Item from Image',
    platform: 'ebay',
    category: 'Watches',
    currentPrice: 7250,
    predictedLow: 8400,
    predictedHigh: 9200,
    predictedMedian: 8800,
    confidence: 87,
    endTime: new Date(Date.now() + 2.5 * 60 * 60 * 1000).toISOString(),
    comparableSales: [
      { title: 'Rolex Submariner 16610 - 2007 Box & Papers', soldPrice: 9100, soldDate: '2024-01-15', platform: 'eBay' },
      { title: 'Rolex Sub 16610 Excellent Condition', soldPrice: 8650, soldDate: '2024-01-10', platform: 'Heritage' },
      { title: 'Submariner 16610 Service History', soldPrice: 8900, soldDate: '2024-01-05', platform: 'eBay' },
      { title: 'Rolex 16610 Submariner Date', soldPrice: 8200, soldDate: '2023-12-28', platform: 'LiveAuctioneers' },
      { title: '2008 Rolex Submariner 16610', soldPrice: 8750, soldDate: '2023-12-20', platform: 'eBay' },
    ],
    biddingStrategy: {
      maxBid: 8100,
      optimalBidTime: 'Final 30 seconds',
      steps: [
        'Wait until final 30 seconds before auction ends',
        'Place maximum bid of $8,100',
        'Do not engage in early bidding wars',
        'Walk away if price exceeds $8,500'
      ],
      winProbability: 73,
      expectedProfit: 1200
    }
  }
}

export function AnalyzeContent({ profile, userId }: AnalyzeContentProps) {
  const [activeTab, setActiveTab] = useState('url')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [dragActive, setDragActive] = useState(false)
  
  const supabase = createClient()

  const analysesLimit = profile?.subscription_tier === 'pro' 
    ? Infinity 
    : profile?.subscription_tier === 'collector' 
      ? 100 
      : 5
  const analysesUsed = profile?.analyses_used_this_month || 0
  const canAnalyze = analysesLimit === Infinity || analysesUsed < analysesLimit

  const handleAnalyze = async () => {
    if (!canAnalyze) {
      setError('You have reached your monthly analysis limit. Please upgrade your plan.')
      return
    }

    if (!url.trim()) {
      setError('Please enter an auction URL')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const prediction = await generatePrediction(url, 'url')
      setResult(prediction)

      // Save to database
      const { data: auction, error: auctionError } = await supabase
        .from('auctions')
        .insert({
          user_id: userId,
          platform: prediction.platform as 'ebay' | 'heritage' | 'liveauctioneers' | 'other',
          external_url: url,
          title: prediction.title,
          category: prediction.category,
          current_price: prediction.currentPrice,
          predicted_price_low: prediction.predictedLow,
          predicted_price_high: prediction.predictedHigh,
          predicted_price_median: prediction.predictedMedian,
          confidence_score: prediction.confidence,
          end_time: prediction.endTime,
          status: 'watching'
        })
        .select()
        .single()

      if (auctionError) throw auctionError

      if (auction) {
        await supabase
          .from('predictions')
          .insert({
            auction_id: auction.id,
            user_id: userId,
            predicted_price_low: prediction.predictedLow,
            predicted_price_high: prediction.predictedHigh,
            predicted_price_median: prediction.predictedMedian,
            confidence_score: prediction.confidence,
            comparable_sales: prediction.comparableSales,
            bidding_strategy: prediction.biddingStrategy,
            max_recommended_bid: prediction.biddingStrategy.maxBid
          })

        // Update analyses count
        await supabase
          .from('profiles')
          .update({ analyses_used_this_month: analysesUsed + 1 })
          .eq('id', userId)
      }
    } catch (err) {
      setError('Failed to analyze auction. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (!canAnalyze) {
      setError('You have reached your monthly analysis limit. Please upgrade your plan.')
      return
    }

    const files = e.dataTransfer.files
    if (files && files[0]) {
      const file = files[0]
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file')
        return
      }

      setLoading(true)
      setError(null)
      setResult(null)

      try {
        // In production, upload to storage and analyze
        const prediction = await generatePrediction(file.name, 'image')
        setResult(prediction)
      } catch (err) {
        setError('Failed to analyze image. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
  }, [canAnalyze])

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!canAnalyze) {
      setError('You have reached your monthly analysis limit. Please upgrade your plan.')
      return
    }

    const files = e.target.files
    if (files && files[0]) {
      setLoading(true)
      setError(null)
      setResult(null)

      try {
        const prediction = await generatePrediction(files[0].name, 'image')
        setResult(prediction)
      } catch (err) {
        setError('Failed to analyze image. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
  }

  const formatTimeRemaining = (endTime: string) => {
    const end = new Date(endTime)
    const now = new Date()
    const diff = end.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Analyze Auction</h1>
        <p className="text-muted-foreground mt-1">
          Get instant price predictions and bidding strategies
        </p>
      </div>

      {/* Usage Warning */}
      {!canAnalyze && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <AlertCircle className="w-6 h-6 text-destructive" />
              <div>
                <p className="font-medium">Analysis Limit Reached</p>
                <p className="text-sm text-muted-foreground">
                  You&apos;ve used all {analysesLimit} analyses this month. Upgrade to continue.
                </p>
              </div>
              <Button className="ml-auto">Upgrade Plan</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Input Section */}
      <Card>
        <CardHeader>
          <CardTitle>Enter Auction Details</CardTitle>
          <CardDescription>
            Paste an auction URL or upload a photo to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="url">
                <LinkIcon className="w-4 h-4 mr-2" />
                Paste URL
              </TabsTrigger>
              <TabsTrigger value="image">
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </TabsTrigger>
            </TabsList>

            <TabsContent value="url">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Input
                    placeholder="https://www.ebay.com/itm/..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleAnalyze} disabled={loading || !canAnalyze}>
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      'Analyze'
                    )}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Supports eBay, Heritage Auctions, LiveAuctioneers, and more
                </p>
              </div>
            </TabsContent>

            <TabsContent value="image">
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive ? 'border-primary bg-primary/5' : 'border-border'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">
                  Drag and drop an image here
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  or click to browse
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-input"
                />
                <Button 
                  variant="outline" 
                  disabled={loading || !canAnalyze}
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Browse Files'
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          {/* Main Prediction Card */}
          <Card className="glow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{result.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <span className="capitalize">{result.platform}</span>
                    <span>•</span>
                    <span>Ends in {formatTimeRemaining(result.endTime)}</span>
                  </CardDescription>
                </div>
                <Badge variant={result.confidence >= 80 ? 'success' : result.confidence >= 60 ? 'warning' : 'secondary'}>
                  {result.confidence}% Confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Current Bid</p>
                  <p className="text-2xl font-bold">${result.currentPrice.toLocaleString()}</p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Predicted Range</p>
                  <p className="text-2xl font-bold text-primary">
                    ${result.predictedLow.toLocaleString()} - ${result.predictedHigh.toLocaleString()}
                  </p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Your Max Bid</p>
                  <p className="text-2xl font-bold">${result.biddingStrategy.maxBid.toLocaleString()}</p>
                </div>
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Expected Profit</p>
                  <p className="text-2xl font-bold text-green-400">+${result.biddingStrategy.expectedProfit.toLocaleString()}</p>
                </div>
              </div>

              {/* Confidence Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Prediction Confidence</span>
                  <span className="text-sm text-muted-foreground">{result.confidence}%</span>
                </div>
                <Progress value={result.confidence} />
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bidding Strategy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Bidding Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.biddingStrategy.steps.map((step, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">{index + 1}</span>
                      </div>
                      <p className="text-sm">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Optimal Bid Time
                    </span>
                    <span className="font-medium">{result.biddingStrategy.optimalBidTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Win Probability
                    </span>
                    <span className="font-medium text-primary">{result.biddingStrategy.winProbability}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      Expected Profit
                    </span>
                    <span className="font-medium text-green-400">+${result.biddingStrategy.expectedProfit.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comparable Sales */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Comparable Sales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {result.comparableSales.map((sale, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                      <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
                        <Gavel className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{sale.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {sale.platform} • {new Date(sale.soldDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="font-semibold">${sale.soldPrice.toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="font-medium">Market Insight</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on {result.comparableSales.length} recent sales, this item typically sells 
                    between ${result.predictedLow.toLocaleString()} and ${result.predictedHigh.toLocaleString()}.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1">
              <CheckCircle className="w-4 h-4 mr-2" />
              Add to Watchlist
            </Button>
            <Button variant="outline" className="flex-1">
              <TrendingUp className="w-4 h-4 mr-2" />
              Track This Auction
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
