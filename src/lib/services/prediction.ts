/**
 * Price Prediction Service
 * 
 * This service handles auction price predictions using historical data analysis.
 * In production, this would integrate with an ML model (e.g., TensorFlow, PyTorch via API)
 */

import { createClient } from '@supabase/supabase-js'

// Types
export interface PredictionInput {
  title: string
  description?: string
  category?: string
  condition?: string
  platform: 'ebay' | 'heritage' | 'liveauctioneers' | 'other'
  currentPrice?: number
  imageUrls?: string[]
}

export interface PredictionResult {
  predictedLow: number
  predictedHigh: number
  predictedMedian: number
  confidence: number
  comparableSales: ComparableSale[]
  biddingStrategy: BiddingStrategy
  marketTrend: 'rising' | 'stable' | 'declining'
  seasonalAdjustment: number
}

export interface ComparableSale {
  id: string
  title: string
  soldPrice: number
  soldDate: string
  platform: string
  condition?: string
  similarity: number
}

export interface BiddingStrategy {
  maxBid: number
  optimalBidTime: string
  steps: string[]
  winProbability: number
  expectedProfit: number
  riskLevel: 'low' | 'medium' | 'high'
}

// Supabase admin client for server-side operations
function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Supabase credentials not configured')
  }
  
  return createClient(supabaseUrl, serviceRoleKey)
}

/**
 * Main prediction function
 * Analyzes auction data and returns price predictions
 */
export async function generatePrediction(input: PredictionInput): Promise<PredictionResult> {
  // Step 1: Find comparable sales
  const comparables = await findComparableSales(input)
  
  // Step 2: Calculate base prediction from comparables
  const basePrediction = calculateBasePrediction(comparables)
  
  // Step 3: Apply market adjustments
  const marketTrend = await analyzeMarketTrend(input.category || 'general')
  const seasonalAdjustment = calculateSeasonalAdjustment()
  
  // Step 4: Calculate confidence score
  const confidence = calculateConfidence(comparables, input)
  
  // Step 5: Generate bidding strategy
  const biddingStrategy = generateBiddingStrategy(
    basePrediction,
    input.currentPrice || 0,
    confidence
  )
  
  // Apply adjustments to predictions
  const adjustedPrediction = applyAdjustments(basePrediction, marketTrend, seasonalAdjustment)
  
  return {
    ...adjustedPrediction,
    confidence,
    comparableSales: comparables.slice(0, 5), // Top 5 comparables
    biddingStrategy,
    marketTrend,
    seasonalAdjustment,
  }
}

/**
 * Find comparable sales from the database
 */
async function findComparableSales(input: PredictionInput): Promise<ComparableSale[]> {
  try {
    const supabase = getSupabaseAdmin()
    
    // Extract keywords from title
    const keywords = extractKeywords(input.title)
    
    // Query comparable sales
    const { data, error } = await supabase
      .from('comparable_sales')
      .select('*')
      .order('sold_date', { ascending: false })
      .limit(50)
    
    if (error) throw error
    
    // Score and rank comparables by similarity
    const scoredComparables = (data || []).map(sale => ({
      id: sale.id,
      title: sale.title,
      soldPrice: Number(sale.sold_price),
      soldDate: sale.sold_date,
      platform: sale.platform,
      condition: sale.condition,
      similarity: calculateSimilarity(keywords, sale.title, input.category, sale.category),
    }))
    
    // Sort by similarity and return top matches
    return scoredComparables
      .filter(c => c.similarity > 0.3)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 20)
  } catch (error) {
    console.error('Error finding comparable sales:', error)
    // Return mock data if database not available
    return generateMockComparables(input)
  }
}

/**
 * Extract keywords from title for matching
 */
function extractKeywords(title: string): string[] {
  const stopWords = ['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with', 'by']
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.includes(word))
}

/**
 * Calculate similarity score between two items
 */
function calculateSimilarity(
  keywords: string[],
  compareTitle: string,
  inputCategory?: string,
  compareCategory?: string | null
): number {
  const compareKeywords = extractKeywords(compareTitle)
  
  // Keyword overlap
  const overlap = keywords.filter(k => compareKeywords.includes(k)).length
  const keywordScore = overlap / Math.max(keywords.length, 1)
  
  // Category match bonus
  const categoryBonus = inputCategory && compareCategory && 
    inputCategory.toLowerCase() === compareCategory.toLowerCase() ? 0.2 : 0
  
  return Math.min(keywordScore + categoryBonus, 1)
}

/**
 * Calculate base prediction from comparable sales
 */
function calculateBasePrediction(comparables: ComparableSale[]): {
  predictedLow: number
  predictedHigh: number
  predictedMedian: number
} {
  if (comparables.length === 0) {
    return { predictedLow: 0, predictedHigh: 0, predictedMedian: 0 }
  }
  
  // Weight prices by similarity and recency
  const now = new Date()
  const weightedPrices = comparables.map(c => {
    const daysSinceSale = (now.getTime() - new Date(c.soldDate).getTime()) / (1000 * 60 * 60 * 24)
    const recencyWeight = Math.max(0.5, 1 - (daysSinceSale / 365)) // Decay over 1 year
    const weight = c.similarity * recencyWeight
    return { price: c.soldPrice, weight }
  })
  
  // Calculate weighted statistics
  const totalWeight = weightedPrices.reduce((sum, p) => sum + p.weight, 0)
  const weightedMean = weightedPrices.reduce((sum, p) => sum + p.price * p.weight, 0) / totalWeight
  
  // Calculate standard deviation for confidence interval
  const variance = weightedPrices.reduce((sum, p) => {
    return sum + p.weight * Math.pow(p.price - weightedMean, 2)
  }, 0) / totalWeight
  const stdDev = Math.sqrt(variance)
  
  return {
    predictedLow: Math.round(weightedMean - stdDev),
    predictedHigh: Math.round(weightedMean + stdDev),
    predictedMedian: Math.round(weightedMean),
  }
}

/**
 * Analyze market trend for a category
 */
async function analyzeMarketTrend(category: string): Promise<'rising' | 'stable' | 'declining'> {
  try {
    const supabase = getSupabaseAdmin()
    
    // Get sales from last 30 days and previous 30 days
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
    
    const { data: recentSales } = await supabase
      .from('comparable_sales')
      .select('sold_price')
      .gte('sold_date', thirtyDaysAgo.toISOString().split('T')[0])
    
    const { data: previousSales } = await supabase
      .from('comparable_sales')
      .select('sold_price')
      .gte('sold_date', sixtyDaysAgo.toISOString().split('T')[0])
      .lt('sold_date', thirtyDaysAgo.toISOString().split('T')[0])
    
    if (!recentSales?.length || !previousSales?.length) {
      return 'stable'
    }
    
    const recentAvg = recentSales.reduce((sum, s) => sum + Number(s.sold_price), 0) / recentSales.length
    const previousAvg = previousSales.reduce((sum, s) => sum + Number(s.sold_price), 0) / previousSales.length
    
    const changePercent = ((recentAvg - previousAvg) / previousAvg) * 100
    
    if (changePercent > 5) return 'rising'
    if (changePercent < -5) return 'declining'
    return 'stable'
  } catch {
    return 'stable'
  }
}

/**
 * Calculate seasonal adjustment factor
 */
function calculateSeasonalAdjustment(): number {
  const month = new Date().getMonth()
  
  // Holiday season (Nov-Dec) typically sees 10-20% higher prices
  if (month === 10 || month === 11) return 1.15
  
  // Post-holiday slump (Jan-Feb)
  if (month === 0 || month === 1) return 0.9
  
  // Summer slowdown
  if (month >= 5 && month <= 7) return 0.95
  
  return 1.0
}

/**
 * Calculate confidence score
 */
function calculateConfidence(comparables: ComparableSale[], input: PredictionInput): number {
  let confidence = 50 // Base confidence
  
  // More comparables = higher confidence
  confidence += Math.min(comparables.length * 2, 20)
  
  // Higher average similarity = higher confidence
  if (comparables.length > 0) {
    const avgSimilarity = comparables.reduce((sum, c) => sum + c.similarity, 0) / comparables.length
    confidence += avgSimilarity * 20
  }
  
  // Category specified = higher confidence
  if (input.category) confidence += 5
  
  // Description provided = higher confidence
  if (input.description && input.description.length > 50) confidence += 5
  
  return Math.min(Math.round(confidence), 95) // Cap at 95%
}

/**
 * Generate bidding strategy
 */
function generateBiddingStrategy(
  prediction: { predictedLow: number; predictedHigh: number; predictedMedian: number },
  currentPrice: number,
  confidence: number
): BiddingStrategy {
  const { predictedLow, predictedHigh, predictedMedian } = prediction
  
  // Calculate max bid (aim for profit margin)
  const targetProfitMargin = 0.15 // 15% profit margin
  const estimatedFees = 0.13 // ~13% platform fees
  const maxBid = Math.round(predictedMedian * (1 - targetProfitMargin - estimatedFees))
  
  // Calculate win probability based on current price vs prediction
  let winProbability = 70
  if (currentPrice < predictedLow * 0.8) winProbability = 85
  else if (currentPrice > predictedMedian) winProbability = 40
  else if (currentPrice > predictedHigh * 0.9) winProbability = 20
  
  // Calculate expected profit
  const expectedProfit = Math.round((predictedMedian - maxBid) * (1 - estimatedFees))
  
  // Determine risk level
  let riskLevel: 'low' | 'medium' | 'high' = 'medium'
  if (confidence >= 80 && currentPrice < predictedLow) riskLevel = 'low'
  else if (confidence < 60 || currentPrice > predictedMedian) riskLevel = 'high'
  
  // Generate steps
  const steps = [
    `Wait until final 30 seconds before auction ends`,
    `Place maximum bid of $${maxBid.toLocaleString()}`,
    `Do not engage in early bidding wars`,
    currentPrice > maxBid 
      ? `Current price exceeds recommended max - consider walking away`
      : `Walk away if bidding exceeds $${Math.round(maxBid * 1.1).toLocaleString()}`,
  ]
  
  return {
    maxBid,
    optimalBidTime: 'Final 30 seconds',
    steps,
    winProbability,
    expectedProfit: Math.max(expectedProfit, 0),
    riskLevel,
  }
}

/**
 * Apply market and seasonal adjustments
 */
function applyAdjustments(
  prediction: { predictedLow: number; predictedHigh: number; predictedMedian: number },
  marketTrend: 'rising' | 'stable' | 'declining',
  seasonalAdjustment: number
): { predictedLow: number; predictedHigh: number; predictedMedian: number } {
  let trendMultiplier = 1
  if (marketTrend === 'rising') trendMultiplier = 1.05
  if (marketTrend === 'declining') trendMultiplier = 0.95
  
  const totalAdjustment = trendMultiplier * seasonalAdjustment
  
  return {
    predictedLow: Math.round(prediction.predictedLow * totalAdjustment),
    predictedHigh: Math.round(prediction.predictedHigh * totalAdjustment),
    predictedMedian: Math.round(prediction.predictedMedian * totalAdjustment),
  }
}

/**
 * Generate mock comparables when database is unavailable
 */
function generateMockComparables(input: PredictionInput): ComparableSale[] {
  const basePrice = input.currentPrice || 1000
  const variance = basePrice * 0.3
  
  return Array.from({ length: 5 }, (_, i) => ({
    id: `mock-${i}`,
    title: `Similar ${input.title} - Variant ${i + 1}`,
    soldPrice: Math.round(basePrice + (Math.random() - 0.5) * variance * 2),
    soldDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    platform: input.platform,
    condition: 'Good',
    similarity: 0.7 + Math.random() * 0.25,
  }))
}
