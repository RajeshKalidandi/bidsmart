'use client'

import { useState } from 'react'
import { 
  Scale, 
  Plus, 
  X, 
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface CompareItem {
  id: string
  title: string
  platform: string
  currentPrice: number
  predictedLow: number
  predictedHigh: number
  predictedMedian: number
  confidence: number
  endTime: string
  imageUrl?: string
}

interface CompareContentProps {
  userId: string
}

export function CompareContent({ userId }: CompareContentProps) {
  const [items, setItems] = useState<CompareItem[]>([])
  const [searchUrl, setSearchUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const addItem = async () => {
    if (!searchUrl.trim() || items.length >= 4) return
    
    setLoading(true)
    // Mock adding an item - in production, this would call the analysis API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockItem: CompareItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: `Sample Item ${items.length + 1}`,
      platform: 'ebay',
      currentPrice: Math.floor(Math.random() * 5000) + 500,
      predictedLow: Math.floor(Math.random() * 5000) + 500,
      predictedHigh: Math.floor(Math.random() * 7000) + 1000,
      predictedMedian: Math.floor(Math.random() * 6000) + 750,
      confidence: Math.floor(Math.random() * 30) + 70,
      endTime: new Date(Date.now() + Math.random() * 72 * 60 * 60 * 1000).toISOString(),
    }
    
    setItems([...items, mockItem])
    setSearchUrl('')
    setLoading(false)
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const getComparisonMetric = (values: number[], index: number) => {
    const value = values[index]
    const min = Math.min(...values)
    const max = Math.max(...values)
    
    if (value === min) return { icon: TrendingDown, color: 'text-green-400', label: 'Lowest' }
    if (value === max) return { icon: TrendingUp, color: 'text-red-400', label: 'Highest' }
    return { icon: Minus, color: 'text-muted-foreground', label: '' }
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
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Scale className="w-8 h-8 text-primary" />
          Compare Auctions
        </h1>
        <p className="text-muted-foreground mt-1">
          Compare up to 4 auctions side by side to make the best decision
        </p>
      </div>

      {/* Add Item */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Paste auction URL to compare..."
                value={searchUrl}
                onChange={(e) => setSearchUrl(e.target.value)}
                className="pl-10"
                disabled={items.length >= 4}
              />
            </div>
            <Button 
              onClick={addItem} 
              disabled={loading || !searchUrl.trim() || items.length >= 4}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add to Compare
            </Button>
          </div>
          {items.length >= 4 && (
            <p className="text-sm text-muted-foreground mt-2">
              Maximum 4 items can be compared at once
            </p>
          )}
        </CardContent>
      </Card>

      {/* Comparison Grid */}
      {items.length === 0 ? (
        <Card>
          <CardContent className="py-16">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <Scale className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No Items to Compare</h3>
              <p className="text-muted-foreground mb-4">
                Add auction URLs above to start comparing items
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, index) => {
            const currentPrices = items.map(i => i.currentPrice)
            const predictedMedians = items.map(i => i.predictedMedian)
            const confidences = items.map(i => i.confidence)
            
            const currentMetric = getComparisonMetric(currentPrices, index)
            const predictedMetric = getComparisonMetric(predictedMedians, index)
            
            // For confidence, higher is better (reverse logic)
            const confValues = [...confidences].reverse()
            const confMetric = getComparisonMetric(confValues.map(c => -c), confidences.length - 1 - index)
            
            return (
              <Card key={item.id} className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => removeItem(item.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
                <CardHeader className="pb-2">
                  <div className="w-full h-32 bg-secondary rounded-lg flex items-center justify-center mb-2">
                    <Scale className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-sm truncate pr-6">{item.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span className="capitalize">{item.platform}</span>
                    <span>•</span>
                    <span>{formatTimeRemaining(item.endTime)}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Current Price */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-muted-foreground">Current Bid</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">${item.currentPrice.toLocaleString()}</span>
                      {currentMetric.label && (
                        <currentMetric.icon className={`w-4 h-4 ${currentMetric.color}`} />
                      )}
                    </div>
                  </div>

                  {/* Predicted Price */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-muted-foreground">Predicted</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-primary">${item.predictedMedian.toLocaleString()}</span>
                      {predictedMetric.label && (
                        <predictedMetric.icon className={`w-4 h-4 ${predictedMetric.color}`} />
                      )}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-muted-foreground">Range</span>
                    <p className="text-sm font-medium">
                      ${item.predictedLow.toLocaleString()} - ${item.predictedHigh.toLocaleString()}
                    </p>
                  </div>

                  {/* Confidence */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <span className="text-sm text-muted-foreground">Confidence</span>
                    <Badge variant={item.confidence >= 80 ? 'success' : item.confidence >= 60 ? 'warning' : 'secondary'}>
                      {item.confidence}%
                    </Badge>
                  </div>

                  {/* Value Assessment */}
                  <div className={`p-3 rounded-lg ${
                    item.currentPrice < item.predictedLow 
                      ? 'bg-green-500/10 border border-green-500/20' 
                      : item.currentPrice > item.predictedHigh
                        ? 'bg-red-500/10 border border-red-500/20'
                        : 'bg-secondary'
                  }`}>
                    <div className="flex items-center gap-2">
                      {item.currentPrice < item.predictedLow ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-sm text-green-400 font-medium">Good Deal!</span>
                        </>
                      ) : item.currentPrice > item.predictedHigh ? (
                        <>
                          <AlertCircle className="w-4 h-4 text-red-400" />
                          <span className="text-sm text-red-400 font-medium">Overpriced</span>
                        </>
                      ) : (
                        <>
                          <Minus className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Fair Price</span>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {/* Add More Placeholder */}
          {items.length < 4 && (
            <Card className="border-dashed">
              <CardContent className="h-full flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add another item to compare
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Summary */}
      {items.length >= 2 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Comparison Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Best Current Price</p>
                <p className="font-bold text-lg">
                  {items.reduce((best, item) => 
                    item.currentPrice < best.currentPrice ? item : best
                  ).title}
                </p>
                <p className="text-sm text-green-400">
                  ${Math.min(...items.map(i => i.currentPrice)).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Best Value (Below Prediction)</p>
                <p className="font-bold text-lg">
                  {items.reduce((best, item) => {
                    const diff = item.predictedMedian - item.currentPrice
                    const bestDiff = best.predictedMedian - best.currentPrice
                    return diff > bestDiff ? item : best
                  }).title}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Highest Confidence</p>
                <p className="font-bold text-lg">
                  {items.reduce((best, item) => 
                    item.confidence > best.confidence ? item : best
                  ).title}
                </p>
                <p className="text-sm text-primary">
                  {Math.max(...items.map(i => i.confidence))}% confidence
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
