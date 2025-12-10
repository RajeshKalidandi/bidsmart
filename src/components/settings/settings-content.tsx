'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  User, 
  CreditCard, 
  Bell, 
  Shield,
  Mail,
  Loader2,
  CheckCircle,
  Crown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tables } from '@/types/database'
import { createClient } from '@/lib/supabase/client'

interface SettingsContentProps {
  profile: Tables<'profiles'> | null
}

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: ['5 analyses/month', 'Basic predictions', 'eBay only'],
  },
  {
    id: 'collector',
    name: 'Collector',
    price: 29,
    features: ['100 analyses/month', 'All platforms', 'Bidding strategies', 'Comparable sales'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    features: ['Unlimited analyses', 'Inventory management', 'Price alerts', 'Tax reports', 'API access'],
  },
]

export function SettingsContent({ profile }: SettingsContentProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [email] = useState(profile?.email || '')

  const handleUpdateProfile = async () => {
    setLoading(true)
    setSuccess(null)

    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', profile?.id)

    setLoading(false)

    if (!error) {
      setSuccess('Profile updated successfully')
      router.refresh()
    }
  }

  const handleUpgrade = async (planId: string) => {
    setLoading(true)
    
    // In production, this would redirect to Stripe Checkout
    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      
      const { url } = await response.json()
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Error creating checkout session:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleManageSubscription = async () => {
    setLoading(true)
    
    try {
      const response = await fetch('/api/stripe/create-portal', {
        method: 'POST',
      })
      
      const { url } = await response.json()
      if (url) {
        window.location.href = url
      }
    } catch (error) {
      console.error('Error creating portal session:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account and subscription
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="subscription">
            <CreditCard className="w-4 h-4 mr-2" />
            Subscription
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {success && (
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {success}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  value={email}
                  disabled
                  className="opacity-50"
                />
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed
                </p>
              </div>

              <Button onClick={handleUpdateProfile} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your password and security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div className="flex items-center gap-4">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Password</p>
                    <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Change</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Enable</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are currently on the {profile?.subscription_tier} plan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold capitalize">{profile?.subscription_tier} Plan</p>
                    <p className="text-sm text-muted-foreground">
                      {profile?.subscription_tier === 'free' 
                        ? 'Free forever' 
                        : profile?.subscription_tier === 'collector'
                          ? '$29/month'
                          : '$99/month'
                      }
                    </p>
                  </div>
                </div>
                {profile?.subscription_tier !== 'free' && (
                  <Button variant="outline" onClick={handleManageSubscription} disabled={loading}>
                    Manage Subscription
                  </Button>
                )}
              </div>

              <div className="space-y-2 mb-6">
                <p className="text-sm font-medium">Usage This Month</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Analyses</span>
                  <span>
                    {profile?.analyses_used_this_month || 0} / {
                      profile?.subscription_tier === 'pro' 
                        ? 'Unlimited' 
                        : profile?.subscription_tier === 'collector'
                          ? '100'
                          : '5'
                    }
                  </span>
                </div>
              </div>

              {profile?.subscription_tier !== 'pro' && (
                <>
                  <div className="border-t border-border pt-6">
                    <h3 className="font-semibold mb-4">Upgrade Your Plan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {plans.map((plan) => (
                        <div
                          key={plan.id}
                          className={`p-4 rounded-lg border ${
                            profile?.subscription_tier === plan.id 
                              ? 'border-primary bg-primary/5' 
                              : 'border-border'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">{plan.name}</h4>
                            {profile?.subscription_tier === plan.id && (
                              <Badge variant="success">Current</Badge>
                            )}
                          </div>
                          <p className="text-2xl font-bold mb-4">
                            ${plan.price}
                            <span className="text-sm font-normal text-muted-foreground">/mo</span>
                          </p>
                          <ul className="space-y-2 mb-4">
                            {plan.features.map((feature) => (
                              <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                                <CheckCircle className="w-3 h-3 text-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                          {profile?.subscription_tier !== plan.id && plan.id !== 'free' && (
                            <Button 
                              className="w-full" 
                              variant={plan.id === 'pro' ? 'default' : 'outline'}
                              onClick={() => handleUpgrade(plan.id)}
                              disabled={loading}
                            >
                              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Upgrade'}
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div>
                  <p className="font-medium">Price Alert Notifications</p>
                  <p className="text-sm text-muted-foreground">Get notified when items match your alerts</p>
                </div>
                <Button variant="outline" size="sm">Enabled</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div>
                  <p className="font-medium">Auction End Reminders</p>
                  <p className="text-sm text-muted-foreground">Reminder before watched auctions end</p>
                </div>
                <Button variant="outline" size="sm">Enabled</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div>
                  <p className="font-medium">Weekly Market Reports</p>
                  <p className="text-sm text-muted-foreground">Summary of market trends and opportunities</p>
                </div>
                <Button variant="outline" size="sm">Disabled</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                <div>
                  <p className="font-medium">Marketing Emails</p>
                  <p className="text-sm text-muted-foreground">Product updates and tips</p>
                </div>
                <Button variant="outline" size="sm">Disabled</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
