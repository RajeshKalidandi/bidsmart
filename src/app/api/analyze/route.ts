/**
 * Auction Analysis API
 * 
 * POST /api/analyze
 * Analyzes an auction URL or uploaded image and returns price predictions
 */

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { scrapeAuction, detectPlatform } from '@/lib/services/scraper'
import { generatePrediction } from '@/lib/services/prediction'
import { uploadBase64Image, analyzeImage } from '@/lib/services/storage'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    // Check authentication
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    // Get user profile to check subscription limits
    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_tier, analyses_used_this_month')
      .eq('id', user.id)
      .single()
    
    // Check analysis limits
    const limits: Record<string, number> = {
      free: 5,
      collector: 100,
      pro: Infinity,
    }
    
    const tier = profile?.subscription_tier || 'free'
    const used = profile?.analyses_used_this_month || 0
    const limit = limits[tier] || 5
    
    if (used >= limit) {
      return NextResponse.json({
        error: 'Analysis limit reached',
        message: `You've used all ${limit} analyses for this month. Upgrade your plan for more.`,
        limit,
        used,
      }, { status: 429 })
    }
    
    // Parse request body
    const body = await request.json()
    const { url, imageBase64, imageType } = body
    
    if (!url && !imageBase64) {
      return NextResponse.json({
        error: 'Missing input',
        message: 'Please provide either an auction URL or an image',
      }, { status: 400 })
    }
    
    let auctionData: {
      title: string
      description?: string
      currentPrice: number
      platform: 'ebay' | 'heritage' | 'liveauctioneers' | 'other'
      category?: string
      imageUrls: string[]
      externalUrl: string
    }
    
    if (url) {
      // Scrape auction from URL
      const platform = detectPlatform(url)
      if (platform === 'other') {
        return NextResponse.json({
          error: 'Unsupported platform',
          message: 'Currently supported: eBay, Heritage Auctions, LiveAuctioneers',
        }, { status: 400 })
      }
      
      const scrapeResult = await scrapeAuction(url)
      if (!scrapeResult.success || !scrapeResult.data) {
        return NextResponse.json({
          error: 'Scraping failed',
          message: scrapeResult.error || 'Could not fetch auction data',
        }, { status: 400 })
      }
      
      auctionData = {
        title: scrapeResult.data.title,
        description: scrapeResult.data.description,
        currentPrice: scrapeResult.data.currentPrice,
        platform: scrapeResult.data.platform,
        category: scrapeResult.data.category,
        imageUrls: scrapeResult.data.imageUrls,
        externalUrl: url,
      }
    } else {
      // Analyze uploaded image
      const uploadResult = await uploadBase64Image(
        imageBase64,
        user.id,
        imageType || 'image/jpeg'
      )
      
      if (!uploadResult.success || !uploadResult.url) {
        return NextResponse.json({
          error: 'Upload failed',
          message: uploadResult.error || 'Could not upload image',
        }, { status: 400 })
      }
      
      // Analyze the image to identify the item
      const imageAnalysis = await analyzeImage(uploadResult.url)
      
      auctionData = {
        title: imageAnalysis.suggestedTitle || 'Unknown Item',
        currentPrice: 0,
        platform: 'other',
        category: imageAnalysis.category,
        imageUrls: [uploadResult.url],
        externalUrl: '',
      }
    }
    
    // Generate prediction
    const prediction = await generatePrediction({
      title: auctionData.title,
      description: auctionData.description,
      category: auctionData.category,
      platform: auctionData.platform,
      currentPrice: auctionData.currentPrice,
      imageUrls: auctionData.imageUrls,
    })
    
    // Save auction to database
    const { data: auction, error: auctionError } = await supabase
      .from('auctions')
      .insert({
        user_id: user.id,
        platform: auctionData.platform,
        external_url: auctionData.externalUrl,
        title: auctionData.title,
        category: auctionData.category || 'Uncategorized',
        current_price: auctionData.currentPrice,
        predicted_price_low: prediction.predictedLow,
        predicted_price_high: prediction.predictedHigh,
        predicted_price_median: prediction.predictedMedian,
        confidence_score: prediction.confidence,
        status: 'watching',
      })
      .select()
      .single()
    
    if (auctionError) {
      console.error('Error saving auction:', auctionError)
    }
    
    // Save prediction to database
    if (auction) {
      await supabase
        .from('predictions')
        .insert({
          auction_id: auction.id,
          user_id: user.id,
          predicted_price_low: prediction.predictedLow,
          predicted_price_high: prediction.predictedHigh,
          predicted_price_median: prediction.predictedMedian,
          confidence_score: prediction.confidence,
          comparable_sales: prediction.comparableSales,
          bidding_strategy: prediction.biddingStrategy,
          max_recommended_bid: prediction.biddingStrategy.maxBid,
        })
    }
    
    // Update analysis count
    await supabase
      .from('profiles')
      .update({ analyses_used_this_month: used + 1 })
      .eq('id', user.id)
    
    // Return response
    return NextResponse.json({
      success: true,
      auction: {
        id: auction?.id,
        title: auctionData.title,
        platform: auctionData.platform,
        currentPrice: auctionData.currentPrice,
        imageUrls: auctionData.imageUrls,
        externalUrl: auctionData.externalUrl,
      },
      prediction: {
        low: prediction.predictedLow,
        high: prediction.predictedHigh,
        median: prediction.predictedMedian,
        confidence: prediction.confidence,
        marketTrend: prediction.marketTrend,
      },
      comparableSales: prediction.comparableSales,
      biddingStrategy: prediction.biddingStrategy,
      usage: {
        used: used + 1,
        limit: limit === Infinity ? 'unlimited' : limit,
        tier,
      },
    })
  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json({
      error: 'Analysis failed',
      message: error instanceof Error ? error.message : 'An unexpected error occurred',
    }, { status: 500 })
  }
}
