import Link from 'next/link'
import { Gavel, Home, Search, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <div className="text-[150px] font-bold text-muted/20 leading-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
              <Gavel className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Looks like this auction ended before you got here. The page you&apos;re looking for 
          doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Link href="/analyze">
            <Button variant="outline" className="w-full sm:w-auto">
              <Search className="w-4 h-4 mr-2" />
              Analyze Auction
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link href="/dashboard" className="text-primary hover:underline">Dashboard</Link>
            <Link href="/pricing" className="text-primary hover:underline">Pricing</Link>
            <Link href="/features" className="text-primary hover:underline">Features</Link>
            <Link href="/help" className="text-primary hover:underline">Help Center</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
