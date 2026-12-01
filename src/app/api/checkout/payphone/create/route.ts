export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            items,
            customerName,
            customerEmail,
            customerPhone,
            companyName,
            city,
            address,
            notes,
        } = body;

        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'El carrito no contiene productos' }, { status: 400 });
        }

        if (!customerName || !customerEmail) {
            return NextResponse.json({ error: 'Nombre y correo electrónico son requeridos' }, { status: 400 });
        }

        // 1. Validate prices server-side from DB (never trust client prices)
        const productIds = items.map((it: any) => String(it.id || it.productId)).filter(Boolean);
        const dbProducts = await prisma.product.findMany({
            where: { id: { in: productIds }, isDeleted: false, isActive: true },
            select: { id: true, name: true, price: true, stock: true }
        });
        const dbMap = new Map(dbProducts.map(p => [p.id, p]));

        const validatedItems: Array<{ id: string; name: string; price: number; quantity: number }> = [];
        for (const it of items) {
            const pid = String(it.id || it.productId || "");
            const dbProd = dbMap.get(pid);
            if (!dbProd) {
                return NextResponse.json({ error: `Producto no encontrado: ${it.name || pid}` }, { status: 400 });
            }
            const qty = Math.max(1, Math.floor(Number(it.quantity) || 1));
            if (dbProd.stock !== null && dbProd.stock !== undefined && qty > dbProd.stock) {
                return NextResponse.json({ error: `Stock insuficiente para ${dbProd.name}` }, { status: 400 });
            }
            validatedItems.push({
                id: dbProd.id,
                name: dbProd.name,
                price: Number(dbProd.price),
                quantity: qty,
            });
        }

        const subtotal = validatedItems.reduce((acc, it) => acc + it.price * it.quantity, 0);
        // IVA 15% en Ecuador
        const taxRate = 0.15;
        const tax = Math.round(subtotal * taxRate * 100) / 100;
        const total = Math.round((subtotal + tax) * 100) / 100;

        // Convertir a centavos requeridos por PayPhone
        const amountCents = Math.round(total * 100);
        const taxCents = Math.round(tax * 100);
        const amountWithTaxCents = Math.round(subtotal * 100);

        // 2. Generar Número de Orden Único con CSPRNG
        const timestamp = Date.now().toString().slice(-6);
        const randomSalt = crypto.randomInt(100, 1000);
        const orderNumber = `ATMC-${timestamp}-${randomSalt}`;

        // 3. Crear WebOrder en Base de Datos
        const order = await prisma.webOrder.create({
            data: {
                orderNumber,
                customerName: customerName.trim(),
                customerEmail: customerEmail.trim().toLowerCase(),
                customerPhone: customerPhone ? customerPhone.trim() : null,
                companyName: companyName ? companyName.trim() : (city ? `${city} - ${address || ''}` : null),
                status: 'PENDING_PAYMENT',
                itemsData: JSON.stringify(validatedItems),
                totalAmount: total,
                notes: notes ? String(notes).slice(0, 500) : `Pedido en línea desde /web/cart - Ciudad: ${city || 'Ecuador'}`
            }
        });

        // 4. Crear Transacción financiera asociada
        await prisma.transaction.create({
            data: {
                trxId: `TRX-${orderNumber}`,
                client: customerName.trim(),
                amount: total,
                cost: Math.round(subtotal * 0.7 * 100) / 100,
                profit: Math.round(subtotal * 0.3 * 100) / 100,
                status: 'PENDIENTE',
                type: 'Venta Web PayPhone',
                quoteNumber: orderNumber,
                proofUrl: null
            }
        }).catch((err) => console.warn('[PAYPHONE_TRX_WARN]', err.message));

        // 5. Si el cliente tiene teléfono, registrar en CRM WhatsApp
        if (customerPhone) {
            const cleanPhone = customerPhone.replace(/\D/g, '');
            if (cleanPhone.length >= 9) {
                const fullPhone = cleanPhone.startsWith('593') ? cleanPhone : cleanPhone.startsWith('0') ? `593${cleanPhone.slice(1)}` : `593${cleanPhone}`;
                try {
                    const contact = await prisma.wAContact.upsert({
                        where: { whatsappId: fullPhone },
                        update: { name: customerName.trim() },
                        create: { whatsappId: fullPhone, name: customerName.trim() }
                    });

                    let conv = await prisma.wAConversation.findFirst({
                        where: { contactId: contact.id },
                        orderBy: { updatedAt: 'desc' }
                    });

                    if (!conv) {
                        conv = await prisma.wAConversation.create({
                            data: {
                                contactId: contact.id,
                                status: 'BOT',
                                priority: 'HIGH'
                            }
                        });
                    }

                    await prisma.wAMessage.create({
                        data: {
                            conversationId: conv.id,
                            whatsappMessageId: `order-init-${Date.now()}`,
                            direction: 'INBOUND',
                            type: 'text',
                            body: `🛒 [NUEVO PEDIDO WEB]: Orden #${orderNumber} iniciada por ${customerName} por un total de $${total.toFixed(2)} USD. Productos: ${validatedItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}`,
                            status: 'RECEIVED',
                            senderId: 'SYSTEM_ECOMMERCE'
                        }
                    });
                } catch (crmErr: any) {
                    console.warn('[PAYPHONE_CRM_WARN]', crmErr.message);
                }
            }
        }

        const payphoneStoreId = process.env.PAYPHONE_STORE_ID || process.env.NEXT_PUBLIC_PAYPHONE_STORE_ID || '';

        // NOTE: payphoneToken is NOT returned to the client - it's server-only
        return NextResponse.json({
            success: true,
            orderId: order.id,
            orderNumber: order.orderNumber,
            total,
            subtotal,
            tax,
            amountCents,
            taxCents,
            amountWithTaxCents,
            clientTransactionId: order.orderNumber,
            currency: 'USD',
            payphoneStoreId,
            responseUrl: `/web/checkout/confirm?orderNumber=${order.orderNumber}`
        });

    } catch (e: any) {
        console.error('[PAYPHONE_CREATE_ERROR]', e);
        return NextResponse.json({ error: 'Error al iniciar checkout' }, { status: 500 });
    }
}
