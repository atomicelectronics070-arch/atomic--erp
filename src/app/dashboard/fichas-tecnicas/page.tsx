import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { isAdministrativeUser } from "@/lib/auth/crmAccess";
import FichasClient from "./FichasClient";

export const dynamic = "force-dynamic";

export default async function FichasTecnicasPage() {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        redirect("/login?callbackUrl=/dashboard/fichas-tecnicas");
    }
    const isAdmin = isAdministrativeUser(session.user as any);
    if (!isAdmin) {
        redirect("/dashboard");
    }
    return <FichasClient isAdmin={isAdmin} />;
}
