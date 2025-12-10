import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { AlertsContent } from '@/components/alerts/alerts-content'
import type { Tables } from '@/types/database'

export default async function AlertsPage() {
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

  const { data: alerts } = await supabase
    .from('alerts')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const typedProfile = profile as Tables<'profiles'> | null
  const isPro = typedProfile?.subscription_tier === 'pro'

  return (
    <div className="min-h-screen bg-background">
      <Header user={typedProfile ? { email: typedProfile.email, subscription_tier: typedProfile.subscription_tier } : null} />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AlertsContent 
            alerts={(alerts || []) as Tables<'alerts'>[]}
            isPro={isPro}
            userId={user.id}
          />
        </div>
      </main>
    </div>
  )
}
