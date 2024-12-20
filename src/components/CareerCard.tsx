'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock, Building2 } from 'lucide-react'

interface CareerCardProps {
  career: {
    id: string | number
    name: string
    description: string | null
    modality: string
    type: string
    duration: string
    metadata?: {
      web?: string
      email?: string
      telefono?: string
      domicilio?: string
      tipo_titulo?: string
      condiciones_ingreso?: string
    }
  }
}

export function CareerCard({ career }: CareerCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{career.name}</CardTitle>
        {career.metadata?.web && (
          <a 
            href={`https://${career.metadata.web}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-gray-800 hover:underline"
          >
            {career.metadata.web}
          </a>
        )}
        <CardDescription className="text-sm">{career.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-sm">{career.modality}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-sm">{career.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
            <span className="text-sm">{career.type}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
} 