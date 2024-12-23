'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Clock, Building2, Lock, Mail, Phone, Home } from 'lucide-react'
import { cn } from "@/lib/utils"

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
  showFullContent: boolean
}

function capitalizeFirstLetter(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function CareerCard({ career, showFullContent }: CareerCardProps) {
  return (
    <Card className={cn(!showFullContent && "relative")}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{capitalizeFirstLetter(career.name)}</CardTitle>
          {!showFullContent && (
            <Lock className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        {showFullContent && (
          <>
            <div className="space-y-2">
              {career.metadata?.web && (
                <a 
                  href={`https://${career.metadata.web}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-gray-800 hover:underline flex items-center gap-2"
                >
                  <Building2 className="h-4 w-4" />
                  {career.metadata.web}
                </a>
              )}
              {career.metadata?.email && (
                <a 
                  href={`mailto:${career.metadata.email}`}
                  className="text-sm text-gray-600 hover:text-gray-800 hover:underline flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  {career.metadata.email}
                </a>
              )}
              {career.metadata?.telefono && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  {career.metadata.telefono}
                </div>
              )}
              {career.metadata?.domicilio && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Home className="h-4 w-4" />
                  {career.metadata.domicilio}
                </div>
              )}
            </div>
            <CardDescription className="text-sm mt-4">{career.description}</CardDescription>
            {career.metadata?.tipo_titulo && (
              <div className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Título:</span> {capitalizeFirstLetter(career.metadata.tipo_titulo)}
              </div>
            )}
            {career.metadata?.condiciones_ingreso && (
              <div className="text-sm text-gray-600 mt-2">
                <span className="font-medium">Condiciones de ingreso:</span> {career.metadata.condiciones_ingreso}
              </div>
            )}
          </>
        )}
      </CardHeader>
      {showFullContent && (
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">{capitalizeFirstLetter(career.modality)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">{capitalizeFirstLetter(career.duration)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm">{capitalizeFirstLetter(career.type)}</span>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
} 