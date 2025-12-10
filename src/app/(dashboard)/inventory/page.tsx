import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { InventoryContent } from '@/components/inventory/inventory-content'
import type { Tables } from '@/types/database'

export default async function InventoryPage() {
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

  const { data: inventory } = await supabase
    .from('inventory')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const typedProfile = profile as Tables<'profiles'> | null

  // Check if user has Pro subscription
  const isPro = typedProfile?.subscription_tier === 'pro'

  return (
    <div className="min-h-screen bg-background">
      <Header user={typedProfile ? { email: typedProfile.email, subscription_tier: typedProfile.subscription_tier } : null} />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InventoryContent 
            inventory={(inventory || []) as Tables<'inventory'>[]}
            isPro={isPro}
            userId={user.id}
          />
        </div>
      </main>
    </div>
  )
}
