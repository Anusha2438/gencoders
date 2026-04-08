"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  TrafficCone, 
  Octagon, 
  Road, 
  Mountain,
  AlertTriangle,
  CheckCircle,
  Info
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface RouteFactors {
  trafficCongestion: {
    level: "low" | "moderate" | "high" | "severe"
    percentage: number
    description: string
  }
  stopAndGo: {
    frequency: "minimal" | "occasional" | "frequent" | "constant"
    stops: number
    description: string
  }
  roadType: {
    type: "highway" | "arterial" | "local" | "mixed"
    percentage: {
      highway: number
      arterial: number
      local: number
    }
    description: string
  }
  elevation: {
    gain: number
    loss: number
    maxAltitude: number
    profile: "flat" | "rolling" | "hilly" | "mountainous"
    description: string
  }
}

interface RouteFactorsCardProps {
  factors: RouteFactors
  isSelected?: boolean
  isBestEco?: boolean
}

const trafficColors = {
  low: "bg-green-500",
  moderate: "bg-yellow-500",
  high: "bg-orange-500",
  severe: "bg-red-500"
}

const trafficBadgeColors = {
  low: "bg-green-500/20 text-green-400 border-green-500/30",
  moderate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  severe: "bg-red-500/20 text-red-400 border-red-500/30"
}

const stopGoBadgeColors = {
  minimal: "bg-green-500/20 text-green-400 border-green-500/30",
  occasional: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  frequent: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  constant: "bg-red-500/20 text-red-400 border-red-500/30"
}

const elevationBadgeColors = {
  flat: "bg-green-500/20 text-green-400 border-green-500/30",
  rolling: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  hilly: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  mountainous: "bg-red-500/20 text-red-400 border-red-500/30"
}

export function RouteFactorsCard({ factors, isSelected, isBestEco }: RouteFactorsCardProps) {
  return (
    <Card className={cn(
      "border-border transition-all",
      isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
      isBestEco && "border-primary bg-gradient-to-br from-primary/10 to-transparent"
    )}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Info className="h-4 w-4" />
          Route Factors Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Traffic Congestion */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-secondary">
                <TrafficCone className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium">Traffic Congestion</span>
            </div>
            <Badge variant="outline" className={cn("capitalize", trafficBadgeColors[factors.trafficCongestion.level])}>
              {factors.trafficCongestion.level}
            </Badge>
          </div>
          <Progress 
            value={factors.trafficCongestion.percentage} 
            className="h-2"
          />
          <p className="text-xs text-muted-foreground">{factors.trafficCongestion.description}</p>
        </div>

        {/* Stop and Go */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-secondary">
                <Octagon className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium">Stop & Go Movement</span>
            </div>
            <Badge variant="outline" className={cn("capitalize", stopGoBadgeColors[factors.stopAndGo.frequency])}>
              {factors.stopAndGo.stops} stops
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Frequency:</span>
            <Badge variant="outline" className={cn("capitalize text-xs", stopGoBadgeColors[factors.stopAndGo.frequency])}>
              {factors.stopAndGo.frequency}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{factors.stopAndGo.description}</p>
        </div>

        {/* Road Type */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-secondary">
                <Road className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium">Road Type</span>
            </div>
            <Badge variant="outline" className="capitalize bg-blue-500/20 text-blue-400 border-blue-500/30">
              {factors.roadType.type}
            </Badge>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Highway</span>
              <span>{factors.roadType.percentage.highway}%</span>
            </div>
            <Progress value={factors.roadType.percentage.highway} className="h-1.5" />
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Arterial</span>
              <span>{factors.roadType.percentage.arterial}%</span>
            </div>
            <Progress value={factors.roadType.percentage.arterial} className="h-1.5" />
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Local</span>
              <span>{factors.roadType.percentage.local}%</span>
            </div>
            <Progress value={factors.roadType.percentage.local} className="h-1.5" />
          </div>
          <p className="text-xs text-muted-foreground">{factors.roadType.description}</p>
        </div>

        {/* Elevation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-secondary">
                <Mountain className="h-4 w-4 text-muted-foreground" />
              </div>
              <span className="text-sm font-medium">Elevation Profile</span>
            </div>
            <Badge variant="outline" className={cn("capitalize", elevationBadgeColors[factors.elevation.profile])}>
              {factors.elevation.profile}
            </Badge>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Gain</p>
              <p className="text-sm font-semibold text-green-400">+{factors.elevation.gain}m</p>
            </div>
            <div className="p-2 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Loss</p>
              <p className="text-sm font-semibold text-red-400">-{factors.elevation.loss}m</p>
            </div>
            <div className="p-2 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">Max Alt</p>
              <p className="text-sm font-semibold">{factors.elevation.maxAltitude}m</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{factors.elevation.description}</p>
        </div>
      </CardContent>
    </Card>
  )
}

interface FactorsSummaryProps {
  factors: RouteFactors
  className?: string
}

export function FactorsSummary({ factors, className }: FactorsSummaryProps) {
  const getImpactIcon = (impact: "positive" | "neutral" | "negative") => {
    switch (impact) {
      case "positive":
        return <CheckCircle className="h-3 w-3 text-green-400" />
      case "negative":
        return <AlertTriangle className="h-3 w-3 text-orange-400" />
      default:
        return <Info className="h-3 w-3 text-muted-foreground" />
    }
  }

  const getTrafficImpact = () => {
    if (factors.trafficCongestion.level === "low") return "positive"
    if (factors.trafficCongestion.level === "moderate") return "neutral"
    return "negative"
  }

  const getStopGoImpact = () => {
    if (factors.stopAndGo.frequency === "minimal") return "positive"
    if (factors.stopAndGo.frequency === "occasional") return "neutral"
    return "negative"
  }

  const getElevationImpact = () => {
    if (factors.elevation.profile === "flat") return "positive"
    if (factors.elevation.profile === "rolling") return "neutral"
    return "negative"
  }

  const getRoadTypeImpact = () => {
    if (factors.roadType.percentage.highway >= 60) return "positive"
    if (factors.roadType.percentage.local >= 50) return "negative"
    return "neutral"
  }

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs">
        {getImpactIcon(getTrafficImpact())}
        <span className="capitalize">{factors.trafficCongestion.level} traffic</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs">
        {getImpactIcon(getStopGoImpact())}
        <span>{factors.stopAndGo.stops} stops</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs">
        {getImpactIcon(getRoadTypeImpact())}
        <span className="capitalize">{factors.roadType.type} road</span>
      </div>
      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary text-xs">
        {getImpactIcon(getElevationImpact())}
        <span className="capitalize">{factors.elevation.profile}</span>
      </div>
    </div>
  )
}
