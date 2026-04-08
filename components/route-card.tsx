"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Fuel, Leaf, Clock, TrendingDown, TrafficCone, Octagon, Road, Mountain } from "lucide-react"
import { cn } from "@/lib/utils"
import type { RouteFactors } from "./route-factors"

interface RouteCardProps {
  routeName: string
  distance: string
  duration: string
  fuel: string
  co2: string
  factors?: RouteFactors
  isBestEco?: boolean
  isSelected?: boolean
  onClick?: () => void
}

const trafficBadgeColors = {
  low: "bg-green-500/20 text-green-400 border-green-500/30",
  moderate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  severe: "bg-red-500/20 text-red-400 border-red-500/30"
}

const elevationBadgeColors = {
  flat: "bg-green-500/20 text-green-400 border-green-500/30",
  rolling: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  hilly: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  mountainous: "bg-red-500/20 text-red-400 border-red-500/30"
}

export function RouteCard({
  routeName,
  distance,
  duration,
  fuel,
  co2,
  factors,
  isBestEco = false,
  isSelected = false,
  onClick,
}: RouteCardProps) {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all duration-300 hover:scale-[1.02] overflow-hidden",
        isBestEco
          ? "border-primary bg-gradient-to-br from-primary/10 via-primary/5 to-transparent"
          : "border-border hover:border-muted-foreground/30",
        isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
      )}
    >
      {isBestEco && (
        <div className="absolute top-0 right-0">
          <div className="bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold rounded-bl-lg flex items-center gap-1">
            <Leaf className="h-3 w-3" />
            Best Eco
          </div>
        </div>
      )}
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className={cn(
            "p-2 rounded-lg",
            isBestEco ? "bg-primary/20" : "bg-secondary"
          )}>
            <MapPin className={cn(
              "h-4 w-4",
              isBestEco ? "text-primary" : "text-muted-foreground"
            )} />
          </div>
          {routeName}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Distance</p>
            <p className="text-xl font-semibold">{distance}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <Clock className="h-3 w-3" /> Duration
            </p>
            <p className="text-xl font-semibold">{duration}</p>
          </div>
        </div>
        <div className="h-px bg-border" />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <Fuel className="h-3 w-3" /> Fuel
            </p>
            <p className={cn(
              "text-xl font-semibold",
              isBestEco && "text-primary"
            )}>{fuel}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <TrendingDown className="h-3 w-3" /> CO2
            </p>
            <p className={cn(
              "text-xl font-semibold",
              isBestEco && "text-primary"
            )}>{co2}</p>
          </div>
        </div>
        
        {/* Route Factors Summary */}
        {factors && (
          <>
            <div className="h-px bg-border" />
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Route Factors</p>
              <div className="grid grid-cols-2 gap-2">
                {/* Traffic */}
                <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                  <TrafficCone className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Traffic</p>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "text-xs capitalize mt-0.5", 
                        trafficBadgeColors[factors.trafficCongestion.level]
                      )}
                    >
                      {factors.trafficCongestion.level}
                    </Badge>
                  </div>
                </div>
                
                {/* Stop & Go */}
                <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                  <Octagon className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Stops</p>
                    <p className="text-sm font-medium">{factors.stopAndGo.stops}</p>
                  </div>
                </div>
                
                {/* Road Type */}
                <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                  <Road className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Road</p>
                    <p className="text-sm font-medium capitalize">{factors.roadType.type}</p>
                  </div>
                </div>
                
                {/* Elevation */}
                <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary">
                  <Mountain className="h-3.5 w-3.5 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">Elevation</p>
                    <Badge 
                      variant="outline" 
                      className={cn(
                        "text-xs capitalize mt-0.5", 
                        elevationBadgeColors[factors.elevation.profile]
                      )}
                    >
                      {factors.elevation.profile}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
