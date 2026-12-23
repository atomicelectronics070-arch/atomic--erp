export const dynamic = 'force-dynamic'
export const revalidate = 0

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import PageClient from "./PageClient"
import { hasCrmAccess } from "@/lib/auth/crmAccess"

export default async function DynamicDashboardPage() {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
        redirect("/login")
    }

    // Acceso administrativo o autorizado expresamente para CRM / gestión de leads
    if (!hasCrmAccess(session.user as any)) {
        redirect("/dashboard/asistencia")
    }

    return <PageClient />
}
