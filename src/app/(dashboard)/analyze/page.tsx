import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { AnalyzeContent } from '@/components/analyze/analyze-content'
import type { Tables } from '@/types/database'

export default async function AnalyzePage() {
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

  const typedProfile = profile as Tables<'profiles'> | null

  return (
    <div className="min-h-screen bg-background">
      <Header user={typedProfile ? { email: typedProfile.email, subscription_tier: typedProfile.subscription_tier } : null} />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnalyzeContent profile={typedProfile} userId={user.id} />
        </div>
      </main>
    </div>
  )
}
