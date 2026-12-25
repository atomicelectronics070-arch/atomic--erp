import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isAdministrativeUser } from "@/lib/auth/crmAccess";
import ResultsClient, { EvalRecord } from "./ResultsClient";

export const dynamic = "force-dynamic";

export default async function ResultadosEvaluacionesPage() {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
        redirect("/login?callbackUrl=/resultados-evaluaciones");
    }
    const user = session.user as any;
    if (!isAdministrativeUser(user)) {
        return (
            <div className="min-h-screen bg-[#070b14] text-slate-100 flex items-center justify-center p-6">
                <div className="max-w-md rounded-2xl border border-rose-500/40 bg-rose-950/30 p-6 text-center space-y-2">
                    <h1 className="text-lg font-extrabold text-rose-300">Acceso solo Administración</h1>
                    <p className="text-xs text-slate-300">No tienes permisos para ver los resultados de evaluaciones.</p>
                </div>
            </div>
        );
    }

    const rows = await prisma.systemSetting.findMany({
        where: { key: { startsWith: "EVAL_RECORD:" } },
        orderBy: { updatedAt: "desc" },
        take: 500,
    });

    const parsed: EvalRecord[] = [];
    for (const r of rows) {
        try {
            parsed.push(JSON.parse(r.value));
        } catch {
            // ignore malformed rows
        }
    }

    const vendedores = parsed.filter((x) => x.group === "VENDEDORES");
    const tecnicos = parsed.filter((x) => x.group === "TECNICOS");

    return <ResultsClient vendedores={vendedores} tecnicos={tecnicos} />;
}
