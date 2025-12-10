/**
 * Inventory API
 * 
 * GET /api/inventory - List user's inventory
 * POST /api/inventory - Add item to inventory
 */

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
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
        message: 'Inventory management is available on the Pro plan',
      }, { status: 403 })
    }
    
    const { data: inventory, error } = await supabase
      .from('inventory')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    
    // Calculate totals
    const totals = {
      items: inventory?.length || 0,
      invested: inventory?.reduce((sum, item) => sum + (item.purchase_price || 0), 0) || 0,
      sold: inventory?.filter(i => i.status === 'sold').reduce((sum, item) => sum + (item.sold_price || 0), 0) || 0,
      profit: inventory?.reduce((sum, item) => sum + (item.profit || 0), 0) || 0,
    }
    
    return NextResponse.json({ inventory, totals })
  } catch (error) {
    console.error('Inventory GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 })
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
        message: 'Inventory management is available on the Pro plan',
      }, { status: 403 })
    }
    
    const body = await request.json()
    const {
      title,
      category,
      purchasePrice,
      purchaseDate,
      platform,
      notes,
      imageUrl,
      estimatedValue,
    } = body
    
    if (!title || !purchasePrice) {
      return NextResponse.json({
        error: 'Missing required fields',
        message: 'Title and purchase price are required',
      }, { status: 400 })
    }
    
    const { data: item, error } = await supabase
      .from('inventory')
      .insert({
        user_id: user.id,
        title,
        category,
        purchase_price: purchasePrice,
        purchase_date: purchaseDate || new Date().toISOString().split('T')[0],
        purchase_platform: platform,
        notes,
        image_url: imageUrl,
        estimated_value: estimatedValue,
        status: 'in_stock',
      })
      .select()
      .single()
    
    if (error) throw error
    
    return NextResponse.json({ success: true, item }, { status: 201 })
  } catch (error) {
    console.error('Inventory POST error:', error)
    return NextResponse.json({ error: 'Failed to add item' }, { status: 500 })
  }
}
