'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Clock, 
  Search, 
  Filter,
  Gavel,
  TrendingUp,
  TrendingDown,
  ExternalLink,
  Eye,
  Trash2,
  Download
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tables } from '@/types/database'

interface HistoryContentProps {
  auctions: (Tables<'auctions'> & { predictions: Tables<'predictions'>[] })[]
}

export function HistoryContent({ auctions }: HistoryContentProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [platformFilter, setPlatformFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredAuctions = auctions.filter(auction => {
    const matchesSearch = auction.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPlatform = platformFilter === 'all' || auction.platform === platformFilter
    const matchesStatus = statusFilter === 'all' || auction.status === statusFilter
    return matchesSearch && matchesPlatform && matchesStatus
  })

  // Stats
  const totalAnalyzed = auctions.length
  const wonAuctions = auctions.filter(a => a.status === 'won').length
  const avgSavings = auctions.reduce((sum, a) => {
    if (a.predicted_price_median && a.current_price) {
      return sum + (a.predicted_price_median - a.current_price)
    }
    return sum
  }, 0) / totalAnalyzed || 0

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Analysis History</h1>
          <p className="text-muted-foreground mt-1">
            View all your past auction analyses
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Link href="/analyze">
            <Button>New Analysis</Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Analyzed</p>
                <p className="text-2xl font-bold">{totalAnalyzed}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Search className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Auctions Won</p>
                <p className="text-2xl font-bold">{wonAuctions}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Gavel className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Savings</p>
                <p className={`text-2xl font-bold ${avgSavings >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {avgSavings >= 0 ? '+' : ''}${Math.abs(avgSavings).toFixed(0)}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${avgSavings >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                {avgSavings >= 0 ? (
                  <TrendingUp className="w-6 h-6 text-green-400" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-red-400" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search auctions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm"
              >
                <option value="all">All Platforms</option>
                <option value="ebay">eBay</option>
                <option value="heritage">Heritage</option>
                <option value="liveauctioneers">LiveAuctioneers</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-secondary border border-border text-sm"
              >
                <option value="all">All Status</option>
                <option value="watching">Watching</option>
                <option value="bidding">Bidding</option>
                <option value="won">Won</option>
                <option value="lost">Lost</option>
                <option value="ended">Ended</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <Card>
        <CardHeader>
          <CardTitle>Analysis History</CardTitle>
          <CardDescription>
            {filteredAuctions.length} auction{filteredAuctions.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredAuctions.length > 0 ? (
            <div className="space-y-4">
              {filteredAuctions.map((auction) => {
                const prediction = auction.predictions?.[0]
                return (
                  <div key={auction.id} className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Gavel className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{auction.title}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="capitalize">{auction.platform}</span>
                        <span>•</span>
                        <span>{formatDate(auction.created_at)}</span>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-sm text-muted-foreground">Predicted</p>
                      <p className="font-medium text-primary">
                        ${auction.predicted_price_low?.toLocaleString()} - ${auction.predicted_price_high?.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right hidden md:block">
                      <p className="text-sm text-muted-foreground">Confidence</p>
                      <p className="font-medium">
                        {prediction?.confidence_score || auction.confidence_score || 'N/A'}%
                      </p>
                    </div>
                    <Badge variant={
                      auction.status === 'watching' ? 'secondary' :
                      auction.status === 'bidding' ? 'warning' :
                      auction.status === 'won' ? 'success' : 
                      auction.status === 'lost' ? 'destructive' : 'secondary'
                    }>
                      {auction.status}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" title="View Details">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {auction.external_url && (
                        <a href={auction.external_url} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon" title="Open Original">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </a>
                      )}
                      <Button variant="ghost" size="icon" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground mb-4">No analyses found</p>
              <Link href="/analyze">
                <Button variant="outline" size="sm">
                  Start Your First Analysis
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
