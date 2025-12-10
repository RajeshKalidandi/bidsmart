export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_tier: 'free' | 'collector' | 'pro'
          subscription_status: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          analyses_used_this_month: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'collector' | 'pro'
          subscription_status?: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          analyses_used_this_month?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'collector' | 'pro'
          subscription_status?: 'active' | 'canceled' | 'past_due' | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          analyses_used_this_month?: number
          created_at?: string
          updated_at?: string
        }
      }
      auctions: {
        Row: {
          id: string
          user_id: string
          platform: 'ebay' | 'heritage' | 'liveauctioneers' | 'other'
          external_url: string | null
          title: string
          description: string | null
          category: string | null
          image_urls: string[]
          current_price: number | null
          predicted_price_low: number | null
          predicted_price_high: number | null
          predicted_price_median: number | null
          confidence_score: number | null
          end_time: string | null
          status: 'watching' | 'bidding' | 'won' | 'lost' | 'ended'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          platform: 'ebay' | 'heritage' | 'liveauctioneers' | 'other'
          external_url?: string | null
          title: string
          description?: string | null
          category?: string | null
          image_urls?: string[]
          current_price?: number | null
          predicted_price_low?: number | null
          predicted_price_high?: number | null
          predicted_price_median?: number | null
          confidence_score?: number | null
          end_time?: string | null
          status?: 'watching' | 'bidding' | 'won' | 'lost' | 'ended'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          platform?: 'ebay' | 'heritage' | 'liveauctioneers' | 'other'
          external_url?: string | null
          title?: string
          description?: string | null
          category?: string | null
          image_urls?: string[]
          current_price?: number | null
          predicted_price_low?: number | null
          predicted_price_high?: number | null
          predicted_price_median?: number | null
          confidence_score?: number | null
          end_time?: string | null
          status?: 'watching' | 'bidding' | 'won' | 'lost' | 'ended'
          created_at?: string
          updated_at?: string
        }
      }
      predictions: {
        Row: {
          id: string
          auction_id: string
          user_id: string
          predicted_price_low: number
          predicted_price_high: number
          predicted_price_median: number
          confidence_score: number
          comparable_sales: Json
          bidding_strategy: Json
          optimal_bid_time: string | null
          max_recommended_bid: number | null
          created_at: string
        }
        Insert: {
          id?: string
          auction_id: string
          user_id: string
          predicted_price_low: number
          predicted_price_high: number
          predicted_price_median: number
          confidence_score: number
          comparable_sales?: Json
          bidding_strategy?: Json
          optimal_bid_time?: string | null
          max_recommended_bid?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          auction_id?: string
          user_id?: string
          predicted_price_low?: number
          predicted_price_high?: number
          predicted_price_median?: number
          confidence_score?: number
          comparable_sales?: Json
          bidding_strategy?: Json
          optimal_bid_time?: string | null
          max_recommended_bid?: number | null
          created_at?: string
        }
      }
      inventory: {
        Row: {
          id: string
          user_id: string
          auction_id: string | null
          title: string
          description: string | null
          category: string | null
          image_urls: string[]
          purchase_price: number
          purchase_date: string
          estimated_value: number | null
          sold_price: number | null
          sold_date: string | null
          status: 'in_stock' | 'listed' | 'sold'
          platform_fees: number | null
          shipping_cost: number | null
          profit: number | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          auction_id?: string | null
          title: string
          description?: string | null
          category?: string | null
          image_urls?: string[]
          purchase_price: number
          purchase_date: string
          estimated_value?: number | null
          sold_price?: number | null
          sold_date?: string | null
          status?: 'in_stock' | 'listed' | 'sold'
          platform_fees?: number | null
          shipping_cost?: number | null
          profit?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          auction_id?: string | null
          title?: string
          description?: string | null
          category?: string | null
          image_urls?: string[]
          purchase_price?: number
          purchase_date?: string
          estimated_value?: number | null
          sold_price?: number | null
          sold_date?: string | null
          status?: 'in_stock' | 'listed' | 'sold'
          platform_fees?: number | null
          shipping_cost?: number | null
          profit?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      alerts: {
        Row: {
          id: string
          user_id: string
          name: string
          keywords: string[]
          category: string | null
          max_price: number | null
          platforms: string[]
          is_active: boolean
          last_triggered: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          keywords: string[]
          category?: string | null
          max_price?: number | null
          platforms?: string[]
          is_active?: boolean
          last_triggered?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          keywords?: string[]
          category?: string | null
          max_price?: number | null
          platforms?: string[]
          is_active?: boolean
          last_triggered?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      comparable_sales: {
        Row: {
          id: string
          title: string
          platform: string
          sold_price: number
          sold_date: string
          category: string | null
          condition: string | null
          image_url: string | null
          external_url: string | null
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          platform: string
          sold_price: number
          sold_date: string
          category?: string | null
          condition?: string | null
          image_url?: string | null
          external_url?: string | null
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          platform?: string
          sold_price?: number
          sold_date?: string
          category?: string | null
          condition?: string | null
          image_url?: string | null
          external_url?: string | null
          metadata?: Json
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type InsertTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type UpdateTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
