/**
 * Alert Scan Cron Job
 * 
 * POST /api/cron/alerts
 * Scans for underpriced items matching user alerts
 * Should be called every 15-30 minutes via cron service (Vercel Cron, etc.)
 */

import { NextResponse } from 'next/server'
import { runAlertScan } from '@/lib/services/alerts'

export async function POST(request: Request) {
  try {
    // Verify cron secret to prevent unauthorized calls
    const authHeader = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    console.log('Starting alert scan...')
    const startTime = Date.now()
    
    const results = await runAlertScan()
    
    const duration = Date.now() - startTime
    
    console.log(`Alert scan completed in ${duration}ms:`, results)
    
    return NextResponse.json({
      success: true,
      ...results,
      duration: `${duration}ms`,
    })
  } catch (error) {
    console.error('Alert scan cron error:', error)
    return NextResponse.json({
      error: 'Alert scan failed',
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
