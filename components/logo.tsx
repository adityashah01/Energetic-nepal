"use client"

import { Mountain } from "lucide-react"

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 blur-xl group-hover:blur-2xl transition-all duration-500 opacity-75" />
        <div className="relative flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-br from-primary via-accent to-secondary p-[2px]">
          <div className="h-full w-full rounded-lg bg-background flex items-center justify-center">
            <Mountain className="h-5 w-5 text-primary" />
          </div>
        </div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          ENERGETIC
        </span>
        <span className="text-xs font-medium text-muted-foreground tracking-wider">NEPAL</span>
      </div>
    </div>
  )
}
