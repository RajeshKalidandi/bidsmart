/**
 * Alert System Service
 * 
 * Handles background scanning for underpriced items and alert notifications
 */

import { createClient } from '@supabase/supabase-js'
import { sendAlertEmail } from './email'
import { generatePrediction } from './prediction'

// Types
interface Alert {
  id: string
  user_id: string
  name: string
  keywords: string[]
  category?: string
  platforms: string[]
  min_price?: number
  max_price?: number
  min_discount_percent?: number
  is_active: boolean
}

interface User {
  id: string
  email: string
  full_name?: string
}

interface MatchedItem {
  title: string
  currentPrice: number
  predictedPrice: number
  savings: number
  discountPercent: number
  url: string
  platform: string
}

// Get Supabase admin client
function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('Supabase credentials not configured')
  }
  
  return createClient(supabaseUrl, serviceRoleKey)
}

/**
 * Main alert scanning function
 * Should be called periodically (e.g., every 15 minutes via cron)
 */
export async function runAlertScan(): Promise<{
  processed: number
  matches: number
  errors: number
}> {
  const stats = { processed: 0, matches: 0, errors: 0 }
  
  try {
    const supabase = getSupabaseAdmin()
    
    // Get all active alerts
    const { data: alerts, error: alertsError } = await supabase
      .from('alerts')
      .select('*')
      .eq('is_active', true)
    
    if (alertsError) throw alertsError
    if (!alerts?.length) return stats
    
    // Group alerts by user for efficient processing
    const alertsByUser = groupAlertsByUser(alerts as Alert[])
    
    // Process each user's alerts
    for (const [userId, userAlerts] of Object.entries(alertsByUser)) {
      try {
        // Get user info
        const { data: user } = await supabase
          .from('profiles')
          .select('id, email, full_name')
          .eq('id', userId)
          .single()
        
        if (!user) continue
        
        // Find matches for this user's alerts
        const matches = await findMatchesForAlerts(userAlerts)
        stats.processed += userAlerts.length
        
        // Send notifications for matches
        for (const [alertId, items] of Object.entries(matches)) {
          if (items.length > 0) {
            const alert = userAlerts.find(a => a.id === alertId)
            if (alert) {
              await sendAlertNotification(user as User, alert, items)
              stats.matches += items.length
              
              // Update last_triggered timestamp
              await supabase
                .from('alerts')
                .update({ last_triggered: new Date().toISOString() })
                .eq('id', alertId)
            }
          }
        }
      } catch (error) {
        console.error(`Error processing alerts for user ${userId}:`, error)
        stats.errors++
      }
    }
    
    return stats
  } catch (error) {
    console.error('Alert scan error:', error)
    throw error
  }
}

/**
 * Group alerts by user ID
 */
function groupAlertsByUser(alerts: Alert[]): Record<string, Alert[]> {
  return alerts.reduce((acc, alert) => {
    if (!acc[alert.user_id]) {
      acc[alert.user_id] = []
    }
    acc[alert.user_id].push(alert)
    return acc
  }, {} as Record<string, Alert[]>)
}

/**
 * Find matching items for a set of alerts
 */
async function findMatchesForAlerts(
  alerts: Alert[]
): Promise<Record<string, MatchedItem[]>> {
  const matches: Record<string, MatchedItem[]> = {}
  
  for (const alert of alerts) {
    matches[alert.id] = []
    
    try {
      // Search for items matching alert criteria
      const items = await searchAuctions(alert)
      
      // Analyze each item to check if it's underpriced
      for (const item of items) {
        const prediction = await generatePrediction({
          title: item.title,
          platform: item.platform as 'ebay' | 'heritage' | 'liveauctioneers' | 'other',
          currentPrice: item.currentPrice,
          category: alert.category,
        })
        
        // Check if item meets discount criteria
        const discountPercent = ((prediction.predictedMedian - item.currentPrice) / prediction.predictedMedian) * 100
        const minDiscount = alert.min_discount_percent || 15 // Default 15% below market
        
        if (discountPercent >= minDiscount) {
          matches[alert.id].push({
            title: item.title,
            currentPrice: item.currentPrice,
            predictedPrice: prediction.predictedMedian,
            savings: prediction.predictedMedian - item.currentPrice,
            discountPercent,
            url: item.url,
            platform: item.platform,
          })
        }
      }
    } catch (error) {
      console.error(`Error finding matches for alert ${alert.id}:`, error)
    }
  }
  
  return matches
}

/**
 * Search auctions based on alert criteria
 * In production, this would query eBay API, scrape platforms, etc.
 */
async function searchAuctions(alert: Alert): Promise<{
  title: string
  currentPrice: number
  url: string
  platform: string
}[]> {
  // This is a mock implementation
  // In production, integrate with:
  // - eBay Finding API
  // - Heritage Auctions API
  // - LiveAuctioneers search
  
  const mockResults: {
    title: string
    currentPrice: number
    url: string
    platform: string
  }[] = []
  
  // Simulate finding auctions based on keywords
  for (const platform of alert.platforms) {
    for (const keyword of alert.keywords) {
      // Mock: Generate 0-2 potential matches per keyword/platform
      const numResults = Math.floor(Math.random() * 3)
      
      for (let i = 0; i < numResults; i++) {
        const basePrice = Math.floor(Math.random() * 5000) + 100
        
        mockResults.push({
          title: `${keyword} - Lot ${Math.floor(Math.random() * 1000)}`,
          currentPrice: basePrice,
          url: `https://${platform}.com/item/${Math.random().toString(36).substr(2, 9)}`,
          platform,
        })
      }
    }
  }
  
  // Filter by price range if specified
  return mockResults.filter(item => {
    if (alert.min_price && item.currentPrice < alert.min_price) return false
    if (alert.max_price && item.currentPrice > alert.max_price) return false
    return true
  })
}

/**
 * Send alert notification to user
 */
async function sendAlertNotification(
  user: User,
  alert: Alert,
  items: MatchedItem[]
): Promise<void> {
  // Limit to top 5 items by discount
  const topItems = items
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 5)
  
  await sendAlertEmail(user.email, {
    userName: user.full_name || 'Collector',
    alertName: alert.name,
    items: topItems.map(item => ({
      title: item.title,
      currentPrice: item.currentPrice,
      predictedPrice: item.predictedPrice,
      savings: item.savings,
      url: item.url,
      platform: item.platform,
    })),
  })
  
  console.log(`Sent alert email to ${user.email} for "${alert.name}" with ${topItems.length} items`)
}

/**
 * Create a new alert for a user
 */
export async function createAlert(
  userId: string,
  data: {
    name: string
    keywords: string[]
    category?: string
    platforms: string[]
    minPrice?: number
    maxPrice?: number
    minDiscountPercent?: number
  }
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: alert, error } = await supabase
      .from('alerts')
      .insert({
        user_id: userId,
        name: data.name,
        keywords: data.keywords,
        category: data.category,
        platforms: data.platforms,
        min_price: data.minPrice,
        max_price: data.maxPrice,
        min_discount_percent: data.minDiscountPercent || 15,
        is_active: true,
      })
      .select()
      .single()
    
    if (error) throw error
    
    return { success: true, id: alert.id }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create alert',
    }
  }
}

/**
 * Update an existing alert
 */
export async function updateAlert(
  alertId: string,
  userId: string,
  data: Partial<{
    name: string
    keywords: string[]
    category?: string
    platforms: string[]
    minPrice?: number
    maxPrice?: number
    minDiscountPercent?: number
    isActive: boolean
  }>
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = getSupabaseAdmin()
    
    const updateData: Record<string, unknown> = {}
    if (data.name !== undefined) updateData.name = data.name
    if (data.keywords !== undefined) updateData.keywords = data.keywords
    if (data.category !== undefined) updateData.category = data.category
    if (data.platforms !== undefined) updateData.platforms = data.platforms
    if (data.minPrice !== undefined) updateData.min_price = data.minPrice
    if (data.maxPrice !== undefined) updateData.max_price = data.maxPrice
    if (data.minDiscountPercent !== undefined) updateData.min_discount_percent = data.minDiscountPercent
    if (data.isActive !== undefined) updateData.is_active = data.isActive
    
    const { error } = await supabase
      .from('alerts')
      .update(updateData)
      .eq('id', alertId)
      .eq('user_id', userId)
    
    if (error) throw error
    
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update alert',
    }
  }
}

/**
 * Delete an alert
 */
export async function deleteAlert(
  alertId: string,
  userId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = getSupabaseAdmin()
    
    const { error } = await supabase
      .from('alerts')
      .delete()
      .eq('id', alertId)
      .eq('user_id', userId)
    
    if (error) throw error
    
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete alert',
    }
  }
}

/**
 * Reset monthly analysis count for all users
 * Should be called at the start of each month via cron
 */
export async function resetMonthlyAnalysisCounts(): Promise<{ success: boolean; updated: number }> {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data, error } = await supabase
      .from('profiles')
      .update({ 
        analyses_used_this_month: 0,
        updated_at: new Date().toISOString()
      })
      .neq('id', '') // Update all rows
      .select('id')
    
    if (error) throw error
    
    return { success: true, updated: data?.length || 0 }
  } catch (error) {
    console.error('Reset monthly counts error:', error)
    return { success: false, updated: 0 }
  }
}
