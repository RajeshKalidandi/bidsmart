-- BidSmart Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'collector', 'pro')),
  subscription_status TEXT CHECK (subscription_status IN ('active', 'canceled', 'past_due')),
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  analyses_used_this_month INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auctions table
CREATE TABLE public.auctions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('ebay', 'heritage', 'liveauctioneers', 'other')),
  external_url TEXT,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  image_urls TEXT[] DEFAULT '{}',
  current_price DECIMAL(12, 2),
  predicted_price_low DECIMAL(12, 2),
  predicted_price_high DECIMAL(12, 2),
  predicted_price_median DECIMAL(12, 2),
  confidence_score DECIMAL(5, 2),
  end_time TIMESTAMPTZ,
  status TEXT DEFAULT 'watching' CHECK (status IN ('watching', 'bidding', 'won', 'lost', 'ended')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Predictions table
CREATE TABLE public.predictions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  auction_id UUID REFERENCES public.auctions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  predicted_price_low DECIMAL(12, 2) NOT NULL,
  predicted_price_high DECIMAL(12, 2) NOT NULL,
  predicted_price_median DECIMAL(12, 2) NOT NULL,
  confidence_score DECIMAL(5, 2) NOT NULL,
  comparable_sales JSONB DEFAULT '[]',
  bidding_strategy JSONB DEFAULT '{}',
  optimal_bid_time TIMESTAMPTZ,
  max_recommended_bid DECIMAL(12, 2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Inventory table (for Pro users)
CREATE TABLE public.inventory (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  auction_id UUID REFERENCES public.auctions(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  image_urls TEXT[] DEFAULT '{}',
  purchase_price DECIMAL(12, 2) NOT NULL,
  purchase_date DATE NOT NULL,
  estimated_value DECIMAL(12, 2),
  sold_price DECIMAL(12, 2),
  sold_date DATE,
  status TEXT DEFAULT 'in_stock' CHECK (status IN ('in_stock', 'listed', 'sold')),
  platform_fees DECIMAL(12, 2),
  shipping_cost DECIMAL(12, 2),
  profit DECIMAL(12, 2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts table (for Pro users)
CREATE TABLE public.alerts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  keywords TEXT[] NOT NULL,
  category TEXT,
  max_price DECIMAL(12, 2),
  platforms TEXT[] DEFAULT '{"ebay", "heritage", "liveauctioneers"}',
  is_active BOOLEAN DEFAULT true,
  last_triggered TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Comparable sales table (for price prediction data)
CREATE TABLE public.comparable_sales (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  platform TEXT NOT NULL,
  sold_price DECIMAL(12, 2) NOT NULL,
  sold_date DATE NOT NULL,
  category TEXT,
  condition TEXT,
  image_url TEXT,
  external_url TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_auctions_user_id ON public.auctions(user_id);
CREATE INDEX idx_auctions_status ON public.auctions(status);
CREATE INDEX idx_auctions_platform ON public.auctions(platform);
CREATE INDEX idx_predictions_auction_id ON public.predictions(auction_id);
CREATE INDEX idx_predictions_user_id ON public.predictions(user_id);
CREATE INDEX idx_inventory_user_id ON public.inventory(user_id);
CREATE INDEX idx_inventory_status ON public.inventory(status);
CREATE INDEX idx_alerts_user_id ON public.alerts(user_id);
CREATE INDEX idx_comparable_sales_category ON public.comparable_sales(category);
CREATE INDEX idx_comparable_sales_sold_date ON public.comparable_sales(sold_date);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auctions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comparable_sales ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for auctions
CREATE POLICY "Users can view own auctions" ON public.auctions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own auctions" ON public.auctions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own auctions" ON public.auctions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own auctions" ON public.auctions
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for predictions
CREATE POLICY "Users can view own predictions" ON public.predictions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own predictions" ON public.predictions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for inventory
CREATE POLICY "Users can view own inventory" ON public.inventory
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own inventory" ON public.inventory
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own inventory" ON public.inventory
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own inventory" ON public.inventory
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for alerts
CREATE POLICY "Users can view own alerts" ON public.alerts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alerts" ON public.alerts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts" ON public.alerts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own alerts" ON public.alerts
  FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for comparable_sales (read-only for all authenticated users)
CREATE POLICY "Authenticated users can view comparable sales" ON public.comparable_sales
  FOR SELECT USING (auth.role() = 'authenticated');

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_auctions_updated_at
  BEFORE UPDATE ON public.auctions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_inventory_updated_at
  BEFORE UPDATE ON public.inventory
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_alerts_updated_at
  BEFORE UPDATE ON public.alerts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to calculate inventory profit
CREATE OR REPLACE FUNCTION public.calculate_inventory_profit()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.sold_price IS NOT NULL THEN
    NEW.profit = NEW.sold_price - NEW.purchase_price - COALESCE(NEW.platform_fees, 0) - COALESCE(NEW.shipping_cost, 0);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_profit_on_sale
  BEFORE INSERT OR UPDATE ON public.inventory
  FOR EACH ROW EXECUTE FUNCTION public.calculate_inventory_profit();

-- Function to reset monthly analysis count (run via cron job)
CREATE OR REPLACE FUNCTION public.reset_monthly_analyses()
RETURNS void AS $$
BEGIN
  UPDATE public.profiles SET analyses_used_this_month = 0;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
