/**
 * Monthly Reset Cron Job
 * 
 * POST /api/cron/reset-monthly
 * Resets monthly analysis counts for all users
 * Should be called at the start of each month via cron service
 */

import { NextResponse } from 'next/server'
import { resetMonthlyAnalysisCounts } from '@/lib/services/alerts'

export async function POST(request: Request) {
  try {
    // Verify cron secret
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    console.log('Starting monthly reset...')
    
    const result = await resetMonthlyAnalysisCounts()
    
    console.log(`Monthly reset completed: ${result.updated} users updated`)
    
    return NextResponse.json({
      success: result.success,
      usersUpdated: result.updated,
    })
  } catch (error) {
    console.error('Monthly reset cron error:', error)
    return NextResponse.json({
      error: 'Monthly reset failed',
      message: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 })
  }
}

// Allow GET for testing in development
export async function GET(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Method not allowed' }, { status: 405 })
  }
  return POST(request)
}
