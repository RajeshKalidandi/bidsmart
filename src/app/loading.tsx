import { Gavel, Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto animate-pulse">
            <Gavel className="w-8 h-8 text-primary" />
          </div>
          <Loader2 className="w-20 h-20 text-primary/50 animate-spin absolute -top-2 -left-2 mx-auto" style={{ left: 'calc(50% - 40px)' }} />
        </div>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}
