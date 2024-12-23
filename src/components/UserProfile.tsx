import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ParsedProfile } from "@/utils/profile-parser"
import { Lock } from "lucide-react"
import Link from "next/link"
import { PaymentButton } from "./payment/PaymentButton"

interface UserProfileProps {
    profile: ParsedProfile;
    isPaid: boolean;
    resultId: number;
}

export function UserProfile({ profile, isPaid, resultId }: UserProfileProps) {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Resumen General</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{profile.resumenGeneral}</p>
                </CardContent>
                {!isPaid && (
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
                )}
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className={!isPaid ? "opacity-80" : ""}>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Competencias Principales</CardTitle>
                        {!isPaid && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </CardHeader>
                    {isPaid && (
                        <CardContent>
                            <ul className="space-y-2">
                                {profile.competenciasPrincipales.map((comp, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <Badge variant="secondary" className="mt-1">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm">{comp}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    )}
                </Card>

                <Card className={!isPaid ? "opacity-80" : ""}>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Áreas de Conocimiento e Intereses</CardTitle>
                        {!isPaid && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </CardHeader>
                    {isPaid && (
                        <CardContent>
                            <ul className="space-y-2">
                                {profile.areasConocimiento.map((area, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <Badge variant="secondary" className="mt-1">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm">{area}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    )}
                </Card>

                <Card className={!isPaid ? "opacity-80" : ""}>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Preferencias de Entorno Laboral</CardTitle>
                        {!isPaid && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </CardHeader>
                    {isPaid && (
                        <CardContent>
                            <ul className="space-y-2">
                                {profile.preferenciasEntorno.map((pref, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <Badge variant="secondary" className="mt-1">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm">{pref}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    )}
                </Card>

                <Card className={!isPaid ? "opacity-80" : ""}>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Trayectorias Profesionales Sugeridas</CardTitle>
                        {!isPaid && <Lock className="h-4 w-4 text-muted-foreground" />}
                    </CardHeader>
                    {isPaid && (
                        <CardContent>
                            <ul className="space-y-2">
                                {profile.trayectoriasProfesionales.map((tray, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <Badge variant="secondary" className="mt-1">
                                            {i + 1}
                                        </Badge>
                                        <span className="text-sm">{tray}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    )}
                </Card>
            </div>

            <Card className={!isPaid ? "opacity-80" : ""}>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Áreas de Desarrollo</CardTitle>
                    {!isPaid && <Lock className="h-4 w-4 text-muted-foreground" />}
                </CardHeader>
                {isPaid && (
                    <CardContent>
                        <ul className="space-y-2">
                            {profile.areasDesarrollo.map((area, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <Badge variant="secondary" className="mt-1">
                                        {i + 1}
                                    </Badge>
                                    <span className="text-sm">{area}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                )}
            </Card>
        </div>
    )
} 