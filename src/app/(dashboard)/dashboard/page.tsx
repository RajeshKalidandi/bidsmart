import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { DashboardContent } from '@/components/dashboard/dashboard-content'
import type { Tables } from '@/types/database'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: recentAuctions } = await supabase
    .from('auctions')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: recentPredictions } = await supabase
    .from('predictions')
    .select('*, auctions(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const typedProfile = profile as Tables<'profiles'> | null

  return (
    <div className="min-h-screen bg-background">
      <Header user={typedProfile ? { email: typedProfile.email, subscription_tier: typedProfile.subscription_tier } : null} />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <DashboardContent 
            profile={typedProfile}
            recentAuctions={(recentAuctions || []) as Tables<'auctions'>[]}
            recentPredictions={(recentPredictions || []) as (Tables<'predictions'> & { auctions: Tables<'auctions'> | null })[]}
          />
        </div>
      </main>
    </div>
  )
}
