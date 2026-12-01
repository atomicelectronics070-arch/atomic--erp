export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { requireAdmin } from "@/lib/auth/guards";

// GET /api/admin/system-credentials
export async function GET() {
    try {
        const { response } = await requireAdmin();
        if (response) return response;

        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                lastName: true,
                email: true,
                role: true,
                status: true,
                isActive: true,
                cedula: true,
                phoneNumber: true,
                createdAt: true,
                passwordHash: true,
            },
            orderBy: [
                { role: "asc" },
                { name: "asc" }
            ]
        });

        const result = users.map(u => ({
            id: u.id,
            name: u.name || "Sin Nombre",
            lastName: u.lastName || "",
            fullName: [u.name, u.lastName].filter(Boolean).join(" ") || "Sin Nombre",
            email: u.email,
            password: u.passwordHash ? "•••••••• (Configurada)" : "Sin contraseña",
            role: u.role || "SALESPERSON",
            status: u.status || "APPROVED",
            isActive: u.isActive ?? true,
            cedula: u.cedula || "",
            phoneNumber: u.phoneNumber || "",
            createdAt: u.createdAt
        }));

        return NextResponse.json({
            success: true,
            count: result.length,
            users: result
        });

    } catch (error: any) {
        console.error("[SYSTEM_CREDENTIALS_GET] Error:", error);
        return NextResponse.json({ error: error.message || "Error interno al obtener credenciales" }, { status: 500 });
    }
}

// POST /api/admin/system-credentials (Inline edit or create — ADMIN only)
export async function POST(req: NextRequest) {
    try {
        const { response } = await requireAdmin();
        if (response) return response;

        const body = await req.json();
        const { action = "update", id, name, lastName, email, password, role, isActive, cedula, phoneNumber } = body;

        if (action === "create") {
            if (!email || !password || String(password).trim().length < 8) {
                return NextResponse.json({ error: "Email y contraseña (mínimo 8 caracteres) son obligatorios." }, { status: 400 });
            }

            const cleanEmail = email.trim().toLowerCase();
            const cleanPassword = String(password).trim();
            const passwordHash = await bcrypt.hash(cleanPassword, 10);

            const newUser = await prisma.user.create({
                data: {
                    email: cleanEmail,
                    passwordHash,
                    name: name || "Nuevo Colaborador",
                    lastName: lastName || "",
                    role: role || "SALESPERSON",
                    isActive: isActive ?? true,
                    status: "APPROVED",
                    cedula: cedula || null,
                    phoneNumber: phoneNumber || null,
                }
            });

            return NextResponse.json({
                success: true,
                message: `Usuario ${cleanEmail} creado exitosamente con contraseña activa.`,
                user: {
                    id: newUser.id,
                    name: newUser.name,
                    lastName: newUser.lastName,
                    fullName: [newUser.name, newUser.lastName].filter(Boolean).join(" "),
                    email: newUser.email,
                    password: "•••••••• (Configurada)",
                    role: newUser.role,
                    status: newUser.status,
                    isActive: newUser.isActive,
                    cedula: newUser.cedula,
                    phoneNumber: newUser.phoneNumber,
                }
            });
        }

        if (!id) {
            return NextResponse.json({ error: "Falta el ID del usuario a modificar." }, { status: 400 });
        }

        const updateData: any = {};
        if (name !== undefined) updateData.name = name;
        if (lastName !== undefined) updateData.lastName = lastName;
        if (role !== undefined) updateData.role = role;
        if (isActive !== undefined) updateData.isActive = isActive;
        if (cedula !== undefined) updateData.cedula = cedula;
        if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;

        const cleanPassword = password ? String(password).trim() : null;
        if (cleanPassword) {
            if (cleanPassword.length < 8) {
                return NextResponse.json({ error: "La contraseña debe tener al menos 8 caracteres." }, { status: 400 });
            }
            updateData.passwordHash = await bcrypt.hash(cleanPassword, 10);
        }

        if (email) {
            updateData.email = String(email).trim().toLowerCase();
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: updateData
        });

        return NextResponse.json({
            success: true,
            message: `Credenciales de ${updatedUser.name || updatedUser.email} actualizadas correctamente.`,
            user: {
                id: updatedUser.id,
                name: updatedUser.name,
                lastName: updatedUser.lastName,
                fullName: [updatedUser.name, updatedUser.lastName].filter(Boolean).join(" "),
                email: updatedUser.email,
                password: "•••••••• (Actualizada)",
                role: updatedUser.role,
                status: updatedUser.status,
                isActive: updatedUser.isActive,
                cedula: updatedUser.cedula,
                phoneNumber: updatedUser.phoneNumber
            }
        });

    } catch (error: any) {
        console.error("[SYSTEM_CREDENTIALS_POST] Error:", error);
        return NextResponse.json({ error: error.message || "Error al actualizar credenciales" }, { status: 500 });
    }
}
