/**
 * Image Upload API
 * 
 * POST /api/upload
 * Uploads an image to Supabase Storage
 */

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { uploadBase64Image, analyzeImage } from '@/lib/services/storage'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const body = await request.json()
    const { imageBase64, mimeType } = body
    
    if (!imageBase64) {
      return NextResponse.json({
        error: 'Missing image data',
      }, { status: 400 })
    }
    
    // Upload image
    const uploadResult = await uploadBase64Image(
      imageBase64,
      user.id,
      mimeType || 'image/jpeg'
    )
    
    if (!uploadResult.success) {
      return NextResponse.json({
        error: 'Upload failed',
        message: uploadResult.error,
      }, { status: 400 })
    }
    
    // Analyze image (optional)
    let analysis = null
    if (uploadResult.url) {
      analysis = await analyzeImage(uploadResult.url)
    }
    
    return NextResponse.json({
      success: true,
      url: uploadResult.url,
      path: uploadResult.path,
      analysis,
    })
  } catch (error) {
    console.error('Upload API error:', error)
    return NextResponse.json({
      error: 'Upload failed',
      message: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 })
  }
}
