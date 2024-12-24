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
import { ChevronDown, ChevronUp, Briefcase, GraduationCap, Lock } from 'lucide-react'
import { CareerCard } from "@/components/CareerCard"
import { PaymentButton } from "@/components/payment/PaymentButton"
import { cn } from "@/lib/utils"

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
  index: number
  isPaid: boolean
  resultId: string
}

function getMatchColor(percentage: number | null) {
  if (!percentage) return "secondary"
  
  if (percentage >= 90) return "excellent" // Indigo - Excelente match
  if (percentage >= 80) return "great"     // Violeta - Gran match
  if (percentage >= 70) return "good"      // Sky - Buen match
  return "base"                            // Azul - Match base
}

export function CategoryCard({ category, index, isPaid, resultId }: CategoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const isFirstCategory = index === 0
  const isSecondCategory = index === 1
  const isLockedCategory = !isPaid && index > 1
  const showFullContent = isPaid || isFirstCategory

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-start justify-between mb-4">
          <CardTitle className="text-lg sm:text-xl">{category.name}</CardTitle>
          <Badge 
            variant={getMatchColor(category.match_percentage)} 
            className="w-fit font-medium whitespace-nowrap mt-1"
          >
            {category.match_percentage}% match
          </Badge>
        </div>
        {(showFullContent || isSecondCategory) && (
          <div className="space-y-4">
            <CardDescription className="text-sm">{category.reason}</CardDescription>
            {showFullContent && (
              <div className="grid gap-4 sm:grid-cols-2">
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
          </div>
        )}
        {isLockedCategory && (
          <div 
            className="select-none pointer-events-none" 
            style={{ 
              filter: 'blur(4px)',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none',
              userSelect: 'none'
            }}
          >
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        )}
      </CardHeader>
      {showFullContent ? (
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
                Carreras en Universidades Argentinas ({category.careers.length})
              </>
            )}
          </Button>
          {isExpanded && (
            <div className="mt-4 space-y-4">
              {category.careers.map((career, careerIndex) => (
                <CareerCard 
                  key={career.id} 
                  career={career}
                  showFullContent={isPaid || (isFirstCategory && careerIndex === 0)}
                />
              ))}
            </div>
          )}
        </CardFooter>
      ) : isSecondCategory ? (
        <CardFooter>
          <PaymentButton
            amount={100}
            resultId={resultId}
            className="w-full"
          >
            <Lock className="mr-2 h-4 w-4" />
            Desbloquear Contenido Completo
          </PaymentButton>
        </CardFooter>
      ) : null}
    </Card>
  )
} 