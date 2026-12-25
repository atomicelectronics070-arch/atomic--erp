export const dynamic = 'force-dynamic';

import { Metadata } from "next"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import WhatsAppCrmClient from "./WhatsAppCrmClient"
import { hasCrmAccess, isAdministrativeUser } from "@/lib/auth/crmAccess"

export const metadata: Metadata = {
    title: "WhatsApp CRM Cloud | Atomic ERP",
    description: "Gestión avanzada de clientes mediante WhatsApp",
}

export default async function WhatsappCrmPage() {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
        redirect("/login")
    }

    // Acceso habilitado para Administrativos, Coordinación, Kevin y usuarios con acceso CRM (ej. Mariela Becerra, Andrés Rosales)
    if (!hasCrmAccess(session.user as any)) {
        redirect("/dashboard/asistencia")
    }

    const isAdmin = isAdministrativeUser(session.user as any)
    return <WhatsAppCrmClient isAdmin={isAdmin} />
}
