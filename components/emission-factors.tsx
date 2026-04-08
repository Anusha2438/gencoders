"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Gauge,
  Zap,
  Droplets,
  Wind,
  Factory
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface EmissionBreakdown {
  baseFuel: number
  trafficPenalty: number
  stopGoPenalty: number
  roadTypeFactor: number
  elevationPenalty: number
  totalFuel: number
  totalCo2: number
  efficiency: number
}

interface EmissionFactorsCardProps {
  breakdown: EmissionBreakdown
  isBestEco?: boolean
}

export function EmissionFactorsCard({ breakdown, isBestEco }: EmissionFactorsCardProps) {
  const efficiencyColor = breakdown.efficiency >= 80 
    ? "text-green-400" 
    : breakdown.efficiency >= 60 
      ? "text-yellow-400" 
      : "text-orange-400"

  return (
    <Card className={cn(
      "border-border",
      isBestEco && "border-primary bg-gradient-to-br from-primary/10 to-transparent"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Factory className="h-4 w-4" />
          Emission Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Efficiency Score */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">Route Efficiency</span>
          </div>
          <span className={cn("text-2xl font-bold", efficiencyColor)}>
            {breakdown.efficiency.toFixed(0)}%
          </span>
        </div>

        {/* Fuel Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
            <Droplets className="h-3 w-3" /> Fuel Consumption Factors
          </h4>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Base Consumption</span>
              <span className="font-medium">{breakdown.baseFuel.toFixed(2)} L</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                Traffic Penalty
                <Badge variant="outline" className="text-xs bg-orange-500/20 text-orange-400 border-orange-500/30">
                  +{((breakdown.trafficPenalty / breakdown.baseFuel) * 100).toFixed(0)}%
                </Badge>
              </span>
              <span className="font-medium text-orange-400">+{breakdown.trafficPenalty.toFixed(2)} L</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                Stop & Go Penalty
                <Badge variant="outline" className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                  +{((breakdown.stopGoPenalty / breakdown.baseFuel) * 100).toFixed(0)}%
                </Badge>
              </span>
              <span className="font-medium text-yellow-400">+{breakdown.stopGoPenalty.toFixed(2)} L</span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                Road Type Factor
                <Badge variant="outline" className={cn(
                  "text-xs",
                  breakdown.roadTypeFactor <= 0 
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                )}>
                  {breakdown.roadTypeFactor <= 0 ? "" : "+"}{((breakdown.roadTypeFactor / breakdown.baseFuel) * 100).toFixed(0)}%
                </Badge>
              </span>
              <span className={cn(
                "font-medium",
                breakdown.roadTypeFactor <= 0 ? "text-green-400" : "text-orange-400"
              )}>
                {breakdown.roadTypeFactor <= 0 ? "" : "+"}{breakdown.roadTypeFactor.toFixed(2)} L
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                Elevation Penalty
                <Badge variant="outline" className="text-xs bg-red-500/20 text-red-400 border-red-500/30">
                  +{((breakdown.elevationPenalty / breakdown.baseFuel) * 100).toFixed(0)}%
                </Badge>
              </span>
              <span className="font-medium text-red-400">+{breakdown.elevationPenalty.toFixed(2)} L</span>
            </div>
          </div>
          
          <div className="h-px bg-border my-2" />
          
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">Total Fuel</span>
            <span className="text-lg font-bold text-primary">{breakdown.totalFuel.toFixed(2)} L</span>
          </div>
        </div>

        {/* CO2 Emissions */}
        <div className="p-3 rounded-lg bg-secondary">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wind className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm font-medium">CO2 Emissions</span>
            </div>
            <span className="text-xl font-bold text-primary">{breakdown.totalCo2.toFixed(2)} kg</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Based on 2.3 kg CO2 per liter of fuel
          </p>
        </div>

        {/* Eco Impact */}
        <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
          <Zap className="h-5 w-5 text-primary" />
          <div>
            <p className="text-sm font-medium text-primary">Eco Impact</p>
            <p className="text-xs text-muted-foreground">
              Equivalent to {(breakdown.totalCo2 / 21).toFixed(2)} trees needed to absorb
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
