/**
 * Alerts API
 * 
 * GET /api/alerts - List user's alerts
 * POST /api/alerts - Create new alert
 */

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAlert } from '@/lib/services/alerts'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    // Check if user has Pro subscription
    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_tier')
      .eq('id', user.id)
      .single()
    
    if (profile?.subscription_tier !== 'pro') {
      return NextResponse.json({
        error: 'Pro feature',
        message: 'Price alerts are available on the Pro plan',
      }, { status: 403 })
    }
    
    const { data: alerts, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    
    return NextResponse.json({ alerts })
  } catch (error) {
    console.error('Alerts GET error:', error)
    return NextResponse.json({
      error: 'Failed to fetch alerts',
    }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    // Check subscription
    const { data: profile } = await supabase
      .from('profiles')
      .select('subscription_tier')
      .eq('id', user.id)
      .single()
    
    if (profile?.subscription_tier !== 'pro') {
      return NextResponse.json({
        error: 'Pro feature',
        message: 'Price alerts are available on the Pro plan',
      }, { status: 403 })
    }
    
    const body = await request.json()
    const { name, keywords, category, platforms, minPrice, maxPrice, minDiscountPercent } = body
    
    if (!name || !keywords?.length || !platforms?.length) {
      return NextResponse.json({
        error: 'Missing required fields',
        message: 'Name, keywords, and platforms are required',
      }, { status: 400 })
    }
    
    const result = await createAlert(user.id, {
      name,
      keywords,
      category,
      platforms,
      minPrice,
      maxPrice,
      minDiscountPercent,
    })
    
    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }
    
    return NextResponse.json({ success: true, id: result.id }, { status: 201 })
  } catch (error) {
    console.error('Alerts POST error:', error)
    return NextResponse.json({
      error: 'Failed to create alert',
    }, { status: 500 })
  }
}
