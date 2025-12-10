/**
 * Image Storage Service
 * 
 * Handles image uploads to Supabase Storage for auction analysis
 */

import { createClient } from '@supabase/supabase-js'

// Types
export interface UploadResult {
  success: boolean
  url?: string
  path?: string
  error?: string
}

export interface ImageAnalysis {
  labels: string[]
  category?: string
  suggestedTitle?: string
  confidence: number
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
 * Upload image to Supabase Storage
 */
export async function uploadImage(
  file: File,
  userId: string,
  bucket: string = 'auction-images'
): Promise<UploadResult> {
  try {
    const supabase = getSupabaseAdmin()
    
    // Generate unique filename
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(7)
    const extension = file.name.split('.').pop() || 'jpg'
    const filename = `${userId}/${timestamp}-${randomStr}.${extension}`
    
    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = new Uint8Array(arrayBuffer)
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filename, buffer, {
        contentType: file.type,
        cacheControl: '3600',
        upsert: false,
      })
    
    if (error) {
      throw error
    }
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path)
    
    return {
      success: true,
      url: urlData.publicUrl,
      path: data.path,
    }
  } catch (error) {
    console.error('Image upload error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to upload image',
    }
  }
}

/**
 * Upload image from base64 string
 */
export async function uploadBase64Image(
  base64Data: string,
  userId: string,
  mimeType: string = 'image/jpeg',
  bucket: string = 'auction-images'
): Promise<UploadResult> {
  try {
    const supabase = getSupabaseAdmin()
    
    // Remove data URL prefix if present
    const base64Clean = base64Data.replace(/^data:image\/\w+;base64,/, '')
    
    // Convert base64 to buffer
    const buffer = Buffer.from(base64Clean, 'base64')
    
    // Generate filename
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(7)
    const extension = mimeType.split('/')[1] || 'jpg'
    const filename = `${userId}/${timestamp}-${randomStr}.${extension}`
    
    // Upload
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filename, buffer, {
        contentType: mimeType,
        cacheControl: '3600',
        upsert: false,
      })
    
    if (error) throw error
    
    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(data.path)
    
    return {
      success: true,
      url: urlData.publicUrl,
      path: data.path,
    }
  } catch (error) {
    console.error('Base64 upload error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to upload image',
    }
  }
}

/**
 * Delete image from storage
 */
export async function deleteImage(
  path: string,
  bucket: string = 'auction-images'
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = getSupabaseAdmin()
    
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])
    
    if (error) throw error
    
    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete image',
    }
  }
}

/**
 * Analyze image using basic pattern recognition
 * In production, integrate with Google Vision API, AWS Rekognition, or OpenAI Vision
 */
export async function analyzeImage(imageUrl: string): Promise<ImageAnalysis> {
  // This is a placeholder for image analysis
  // In production, you would integrate with:
  // - Google Cloud Vision API
  // - AWS Rekognition
  // - OpenAI GPT-4 Vision
  // - Custom ML model
  
  try {
    // For now, return mock analysis based on common collectible categories
    const categories = [
      { labels: ['watch', 'timepiece', 'rolex', 'omega'], category: 'Watches', title: 'Vintage Watch' },
      { labels: ['card', 'pokemon', 'trading', 'sports'], category: 'Trading Cards', title: 'Collectible Card' },
      { labels: ['comic', 'book', 'marvel', 'dc'], category: 'Comics', title: 'Comic Book' },
      { labels: ['jersey', 'signed', 'sports', 'memorabilia'], category: 'Sports Memorabilia', title: 'Sports Item' },
      { labels: ['coin', 'currency', 'gold', 'silver'], category: 'Coins & Currency', title: 'Coin' },
      { labels: ['art', 'painting', 'print', 'sculpture'], category: 'Art', title: 'Artwork' },
    ]
    
    // Random selection for demo
    const randomCategory = categories[Math.floor(Math.random() * categories.length)]
    
    return {
      labels: randomCategory.labels,
      category: randomCategory.category,
      suggestedTitle: randomCategory.title,
      confidence: 0.75 + Math.random() * 0.2,
    }
  } catch (error) {
    console.error('Image analysis error:', error)
    return {
      labels: ['collectible', 'item'],
      confidence: 0.5,
    }
  }
}

/**
 * Google Cloud Vision API integration (requires setup)
 */
export async function analyzeImageWithVision(imageUrl: string): Promise<ImageAnalysis> {
  const apiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY
  
  if (!apiKey) {
    console.warn('Google Cloud Vision API not configured')
    return analyzeImage(imageUrl) // Fallback to mock
  }
  
  try {
    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requests: [{
            image: { source: { imageUri: imageUrl } },
            features: [
              { type: 'LABEL_DETECTION', maxResults: 10 },
              { type: 'OBJECT_LOCALIZATION', maxResults: 5 },
              { type: 'TEXT_DETECTION', maxResults: 1 },
            ],
          }],
        }),
      }
    )
    
    if (!response.ok) {
      throw new Error(`Vision API error: ${response.status}`)
    }
    
    const data = await response.json()
    const annotations = data.responses?.[0]
    
    const labels = annotations?.labelAnnotations?.map((l: { description: string }) => l.description.toLowerCase()) || []
    const objects = annotations?.localizedObjectAnnotations?.map((o: { name: string }) => o.name.toLowerCase()) || []
    const allLabels = [...new Set([...labels, ...objects])]
    
    // Determine category based on labels
    let category = 'Collectibles'
    let suggestedTitle = 'Collectible Item'
    
    if (allLabels.some(l => ['watch', 'wristwatch', 'clock'].includes(l))) {
      category = 'Watches'
      suggestedTitle = 'Vintage Watch'
    } else if (allLabels.some(l => ['card', 'trading card', 'pokemon'].includes(l))) {
      category = 'Trading Cards'
      suggestedTitle = 'Trading Card'
    } else if (allLabels.some(l => ['comic', 'book', 'magazine'].includes(l))) {
      category = 'Comics'
      suggestedTitle = 'Comic Book'
    }
    
    return {
      labels: allLabels,
      category,
      suggestedTitle,
      confidence: annotations?.labelAnnotations?.[0]?.score || 0.7,
    }
  } catch (error) {
    console.error('Vision API error:', error)
    return analyzeImage(imageUrl)
  }
}

/**
 * Create Supabase Storage bucket if it doesn't exist
 * Run this once during setup
 */
export async function ensureStorageBucket(bucket: string = 'auction-images') {
  try {
    const supabase = getSupabaseAdmin()
    
    // Check if bucket exists
    const { data: buckets } = await supabase.storage.listBuckets()
    const exists = buckets?.some(b => b.name === bucket)
    
    if (!exists) {
      const { error } = await supabase.storage.createBucket(bucket, {
        public: true,
        fileSizeLimit: 10485760, // 10MB
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
      })
      
      if (error) throw error
      console.log(`Created storage bucket: ${bucket}`)
    }
    
    return { success: true }
  } catch (error) {
    console.error('Bucket creation error:', error)
    return { success: false, error }
  }
}
