'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Bell, 
  Plus, 
  Search,
  Trash2,
  Edit,
  Lock,
  ToggleLeft,
  ToggleRight,
  Zap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tables } from '@/types/database'

interface AlertsContentProps {
  alerts: Tables<'alerts'>[]
  isPro: boolean
  userId: string
}

export function AlertsContent({ alerts, isPro, userId }: AlertsContentProps) {
  const [showCreateModal, setShowCreateModal] = useState(false)

  if (!isPro) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Price Alerts</h1>
          <p className="text-muted-foreground mt-1">
            Get notified when underpriced items hit the market
          </p>
        </div>

        <Card className="border-primary">
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Pro Feature</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Price alerts are available on the Pro plan. Get instant notifications 
                when items matching your criteria appear below market value.
              </p>
              <Link href="/settings">
                <Button>
                  Upgrade to Pro - $99/month
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Feature Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-50 pointer-events-none">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Vintage Rolex Watches</p>
                  <p className="text-sm text-muted-foreground">Under $5,000 • eBay, Heritage</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Pokemon 1st Edition</p>
                  <p className="text-sm text-muted-foreground">Under $1,000 • All platforms</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Price Alerts</h1>
          <p className="text-muted-foreground mt-1">
            Get notified when underpriced items hit the market
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Alert
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold">{alerts.filter(a => a.is_active).length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Bell className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Matches This Week</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Potential Savings</p>
                <p className="text-2xl font-bold text-green-400">$3,240</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Search className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Alerts</CardTitle>
          <CardDescription>
            {alerts.length} alert{alerts.length !== 1 ? 's' : ''} configured
          </CardDescription>
        </CardHeader>
        <CardContent>
          {alerts.length > 0 ? (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${alert.is_active ? 'bg-primary/20' : 'bg-muted'}`}>
                    <Bell className={`w-6 h-6 ${alert.is_active ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{alert.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Keywords: {alert.keywords.join(', ')}
                      {alert.max_price && ` • Under $${alert.max_price.toLocaleString()}`}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Platforms: {alert.platforms.join(', ')}
                    </p>
                  </div>
                  <Badge variant={alert.is_active ? 'success' : 'secondary'}>
                    {alert.is_active ? 'Active' : 'Paused'}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon">
                      {alert.is_active ? (
                        <ToggleRight className="w-5 h-5 text-primary" />
                      ) : (
                        <ToggleLeft className="w-5 h-5" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <Bell className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground mb-4">No alerts configured yet</p>
              <Button variant="outline" size="sm" onClick={() => setShowCreateModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Alert
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Matches */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Matches</CardTitle>
          <CardDescription>Items that matched your alert criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Mock recent matches */}
            <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">Vintage Omega Speedmaster - Below Market!</p>
                <p className="text-sm text-muted-foreground">
                  Listed at $2,800 • Market value: $3,500
                </p>
              </div>
              <Badge variant="success">-20%</Badge>
              <Button size="sm">View</Button>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">1st Edition Charizard PSA 8</p>
                <p className="text-sm text-muted-foreground">
                  Listed at $850 • Market value: $1,100
                </p>
              </div>
              <Badge variant="success">-23%</Badge>
              <Button size="sm">View</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
