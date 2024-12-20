'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, Briefcase, GraduationCap } from 'lucide-react'
import { CareerCard } from "@/components/CareerCard"

interface CategoryCardProps {
  category: {
    id: number
    name: string
    match_percentage: number | null
    reason: string | null
    job_outlook: string | null
    graduate_profile: string | null
    careers: Array<{
      id: number | string
      name: string
      description: string | null
      modality: string
      type: string
      duration: string
    }>
  }
}

export function CategoryCard({ category }: CategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false)

  return (
    <Card className="mb-6">
      <CardHeader className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg sm:text-xl">{category.name}</CardTitle>
          <Badge variant="secondary" className="w-fit">
            {category.match_percentage}% match
          </Badge>
        </div>
        <CardDescription className="text-sm">{category.reason}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={() => setIsDetailsExpanded(!isDetailsExpanded)}
        >
          {isDetailsExpanded ? (
            <>
              <ChevronUp className="mr-2 h-4 w-4" />
              Ocultar Detalles
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Mostrar Detalles
            </>
          )}
        </Button>
        {isDetailsExpanded && (
          <div className="grid gap-4 sm:grid-cols-2 mt-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">Perspectiva laboral: {category.job_outlook}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">Perfil del graduado: {category.graduate_profile}</span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-stretch">
        <Button 
          className="w-full" 
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="mr-2 h-4 w-4" />
              Ocultar Carreras
            </>
          ) : (
            <>
              <ChevronDown className="mr-2 h-4 w-4" />
              Mostrar Carreras ({category.careers.length})
            </>
          )}
        </Button>
        {isExpanded && (
          <div className="mt-4 space-y-4">
            {category.careers.map((career) => (
              <CareerCard key={career.id} career={career} />
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  )
} 