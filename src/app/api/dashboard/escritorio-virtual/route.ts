import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { Prisma } from '@prisma/client';
import * as XLSX from 'xlsx';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  MASTER_BUSINESS_LINES,
  resolveMasterLineForCategory,
  cleanProductImages,
  stripHtmlSpecs,
  hasFullCatalogAndCostAccess,
  resolveAssignedMasterLineForUser,
} from '@/lib/escritorioVirtualConfig';

export const dynamic = 'force-dynamic';

function sanitizeOrderBy(sort: string): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case 'price_asc':
      return [{ price: 'asc' }, { stock: 'desc' }, { name: 'asc' }];
    case 'price_desc':
      return [{ price: 'desc' }, { stock: 'desc' }, { name: 'asc' }];
    case 'name_asc':
      return [{ name: 'asc' }];
    case 'stock_desc':
    default:
      return [{ stock: 'desc' }, { price: 'desc' }, { name: 'asc' }];
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Sesión requerida' }, { status: 401 });
    }

    const sessionUser = session.user as { role?: string | null; email?: string | null; name?: string | null };
    const userRole = String(sessionUser.role || '').toUpperCase();
    const canSeeProvidersAndCosts = hasFullCatalogAndCostAccess(sessionUser);
    const assignedLine = resolveAssignedMasterLineForUser(sessionUser);

    const { searchParams } = new URL(req.url);
    const masterLineParam = (searchParams.get('masterLine') || 'ALL').trim();
    const categoryIdParam = (searchParams.get('categoryId') || 'ALL').trim();
    const searchParam = (searchParams.get('search') || '').trim();
    const stockOnly = searchParams.get('stockOnly') === 'true';
    const hasImageOnly = searchParams.get('hasImageOnly') === 'true';
    const providerParam = canSeeProvidersAndCosts ? (searchParams.get('provider') || 'ALL').trim() : 'ALL';
    const sortParam = (searchParams.get('sort') || 'stock_desc').trim();
    const exportFormat = (searchParams.get('export') || '').trim().toLowerCase();
    const includePrivateExport = canSeeProvidersAndCosts && searchParams.get('includePrivate') === 'true';

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(250, Math.max(12, parseInt(searchParams.get('limit') || '60', 10) || 60));

    // Fetch ALL active categories with product counts (no take: 25 cap)
    const rawCategories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        _count: {
          select: {
            products: { where: { isDeleted: false } },
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    const [uncategorizedCount, previewRows] = await Promise.all([
      prisma.product.count({
        where: { isDeleted: false, categoryId: null },
      }),
      !exportFormat
        ? prisma.product.findMany({
            where: {
              isDeleted: false,
              categoryId: { not: null },
              images: { not: null },
              NOT: [{ images: '' }, { images: '[]' }],
            },
            orderBy: [{ stock: 'desc' }, { price: 'desc' }],
            take: 1800,
            select: { categoryId: true, images: true },
          })
        : Promise.resolve([]),
    ]);

    const catPreviewMap = new Map<string, string[]>();
    for (const row of previewRows) {
      if (!row.categoryId) continue;
      const list = catPreviewMap.get(row.categoryId) || [];
      if (list.length >= 4) continue;
      const imgs = cleanProductImages(row.images);
      if (imgs.length > 0 && !list.includes(imgs[0])) {
        list.push(imgs[0]);
        catPreviewMap.set(row.categoryId, list);
      }
    }

    const activeCategories = rawCategories
      .filter((c) => c._count.products > 0)
      .map((c) => {
        const line = resolveMasterLineForCategory(c.name);
        return {
          id: c.id,
          name: c.name,
          slug: c.slug,
          count: c._count.products,
          masterLineCode: line.code,
          masterLineTitle: line.shortTitle,
          advisor: line.advisor,
          contact: line.contact,
          previewImages: catPreviewMap.get(c.id) || [],
        };
      })
      .sort((a, b) => b.count - a.count);

    // Master lines summary across whole active catalog
    const lineCountMap = new Map<string, { productCount: number; categoryCount: number; previews: string[] }>();
    for (const line of MASTER_BUSINESS_LINES) {
      lineCountMap.set(line.code, { productCount: 0, categoryCount: 0, previews: [] });
    }
    for (const cat of activeCategories) {
      const entry = lineCountMap.get(cat.masterLineCode);
      if (entry) {
        entry.productCount += cat.count;
        entry.categoryCount += 1;
        for (const img of cat.previewImages) {
          if (entry.previews.length < 4 && !entry.previews.includes(img)) {
            entry.previews.push(img);
          }
        }
      }
    }
    if (uncategorizedCount > 0) {
      const generalEntry = lineCountMap.get('12_Accesorios_Varios_y_Catalogo_General');
      if (generalEntry) {
        generalEntry.productCount += uncategorizedCount;
      }
    }

    const masterLinesSummary = MASTER_BUSINESS_LINES.map((line) => {
      const counts = lineCountMap.get(line.code) || { productCount: 0, categoryCount: 0, previews: [] };
      const isAssignedDomain = assignedLine ? line.code === assignedLine.code : false;
      return {
        ...line,
        productCount: counts.productCount,
        categoryCount: counts.categoryCount,
        previewImages: counts.previews,
        isAssignedDomain,
      };
    }).sort((a, b) => Number(b.isAssignedDomain) - Number(a.isAssignedDomain));

    const globalTotalProducts = activeCategories.reduce((acc, c) => acc + c.count, 0) + uncategorizedCount;

    // Build product WHERE clause
    const andConditions: Prisma.ProductWhereInput[] = [{ isDeleted: false }];

    if (categoryIdParam && categoryIdParam !== 'ALL') {
      if (categoryIdParam === '__UNCATEGORIZED__') {
        andConditions.push({ categoryId: null });
      } else {
        andConditions.push({ categoryId: categoryIdParam });
      }
    } else if (masterLineParam && masterLineParam !== 'ALL') {
      const matchingCatIds = activeCategories
        .filter((c) => c.masterLineCode === masterLineParam)
        .map((c) => c.id);

      if (masterLineParam === '12_Accesorios_Varios_y_Catalogo_General') {
        andConditions.push({
          OR: [{ categoryId: { in: matchingCatIds } }, { categoryId: null }],
        });
      } else if (matchingCatIds.length > 0) {
        andConditions.push({ categoryId: { in: matchingCatIds } });
      } else {
        andConditions.push({ id: '__NO_MATCH__' });
      }
    }

    if (stockOnly) {
      andConditions.push({ stock: { gt: 0 } });
    }

    if (hasImageOnly) {
      andConditions.push({
        AND: [
          { images: { not: null } },
          { images: { not: '' } },
          { images: { not: '[]' } },
        ],
      });
    }

    if (canSeeProvidersAndCosts && providerParam && providerParam !== 'ALL') {
      if (providerParam === 'SIN PROVEEDOR') {
        andConditions.push({ OR: [{ provider: null }, { provider: '' }] });
      } else {
        andConditions.push({ provider: { equals: providerParam, mode: 'insensitive' } });
      }
    }

    if (searchParam) {
      const searchOr: Prisma.ProductWhereInput[] = [
        { name: { contains: searchParam, mode: 'insensitive' } },
        { sku: { contains: searchParam, mode: 'insensitive' } },
        { description: { contains: searchParam, mode: 'insensitive' } },
      ];
      if (canSeeProvidersAndCosts) {
        searchOr.push({ provider: { contains: searchParam, mode: 'insensitive' } });
      }
      andConditions.push({ OR: searchOr });
    }

    const whereClause: Prisma.ProductWhereInput = { AND: andConditions };
    const orderBy = sanitizeOrderBy(sortParam);

    // Handle full export (XLSX or CSV) before pagination
    if (exportFormat === 'xlsx' || exportFormat === 'csv') {
      const exportRows = await prisma.product.findMany({
        where: whereClause,
        orderBy,
        take: 15000,
        select: {
          sku: true,
          name: true,
          price: true,
          stock: true,
          images: true,
          specs: true,
          description: true,
          category: { select: { name: true } },
          ...(canSeeProvidersAndCosts ? { provider: true, compareAtPrice: true } : {}),
        },
      });

      const normalizedRows = exportRows.map((p, idx) => {
        const catName = p.category?.name || 'Sin Categoría';
        const line = resolveMasterLineForCategory(catName);
        const cleanImgs = cleanProductImages(p.images);
        const pvp = Number(p.price || 0);
        const base: Record<string, string | number> = {
          '#': idx + 1,
          SKU: p.sku || '',
          Producto: p.name || '',
          'Línea Comercial': line.shortTitle,
          'Categoría DB': catName,
          'PVP ($)': Number(pvp.toFixed(2)),
          Stock: Number(p.stock || 0),
          Fotos: cleanImgs.length,
          'Imagen Principal': cleanImgs[0] || '',
          'Resumen Técnico': stripHtmlSpecs(p.specs || p.description || '', 260),
        };

        if (includePrivateExport) {
          const rec = p as typeof p & { provider?: string | null; compareAtPrice?: number | null };
          const cost = Number(rec.compareAtPrice || 0);
          const marginUsd = cost > 0 && pvp > 0 ? pvp - cost : 0;
          const marginPct = cost > 0 && pvp > 0 ? ((pvp - cost) / pvp) * 100 : 0;
          base['Proveedor'] = rec.provider || 'SIN PROVEEDOR';
          base['Costo Ref ($)'] = Number(cost.toFixed(2));
          base['Margen ($)'] = Number(marginUsd.toFixed(2));
          base['Margen (%)'] = Number(marginPct.toFixed(1));
        }

        return base;
      });

      const fileSlug =
        categoryIdParam !== 'ALL'
          ? activeCategories.find((c) => c.id === categoryIdParam)?.slug || 'categoria'
          : masterLineParam !== 'ALL'
          ? masterLineParam.toLowerCase()
          : 'catalogo_completo';

      if (exportFormat === 'xlsx') {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(
          normalizedRows.length > 0
            ? normalizedRows
            : [{ Mensaje: 'Sin productos para los filtros seleccionados' }]
        );
        ws['!cols'] = [
          { wch: 6 },
          { wch: 18 },
          { wch: 46 },
          { wch: 28 },
          { wch: 28 },
          { wch: 12 },
          { wch: 9 },
          { wch: 7 },
          { wch: 44 },
          { wch: 50 },
        ];
        XLSX.utils.book_append_sheet(wb, ws, 'Lista_Precios_ATOMIC');
        const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
        return new NextResponse(new Uint8Array(buf), {
          status: 200,
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': `attachment; filename="ATOMIC_${fileSlug}.xlsx"`,
          },
        });
      }

      // CSV export (UTF-8 BOM)
      const headers = normalizedRows.length > 0 ? Object.keys(normalizedRows[0]) : ['Mensaje'];
      const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const csvLines = [
        headers.map(esc).join(','),
        ...normalizedRows.map((row) => headers.map((h) => esc(row[h])).join(',')),
      ];
      const csvBody = '\uFEFF' + csvLines.join('\r\n');
      return new NextResponse(csvBody, {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="ATOMIC_${fileSlug}.csv"`,
        },
      });
    }

    // Standard JSON view: paginated products + lightweight exact KPI aggregation for active filter
    const skip = (page - 1) * limit;

    const [productsRaw, metricRows, withImagesCount] = await Promise.all([
      prisma.product.findMany({
        where: whereClause,
        orderBy,
        skip,
        take: limit,
        select: {
          id: true,
          sku: true,
          name: true,
          price: true,
          stock: true,
          description: true,
          specs: true,
          images: true,
          categoryId: true,
          category: { select: { id: true, name: true, slug: true } },
          ...(canSeeProvidersAndCosts ? { provider: true, compareAtPrice: true } : {}),
        },
      }),
      prisma.product.findMany({
        where: whereClause,
        select: {
          price: true,
          stock: true,
          ...(canSeeProvidersAndCosts ? { compareAtPrice: true, provider: true } : {}),
        },
      }),
      prisma.product.count({
        where: {
          AND: [
            ...andConditions,
            { images: { not: null } },
            { images: { not: '' } },
            { images: { not: '[]' } },
          ],
        },
      }),
    ]);

    let totalStock = 0;
    let withStockCount = 0;
    let totalPvpUnitsValue = 0;
    let totalCostUnitsValue = 0;
    let marginSum = 0;
    let marginCount = 0;
    const providerCounter = new Map<string, { count: number; stockUnits: number }>();

    for (const m of metricRows) {
      const stk = Math.max(0, Number(m.stock || 0));
      const pvp = Number(m.price || 0);
      if (stk > 0) {
        withStockCount += 1;
        totalStock += stk;
        if (pvp > 0) {
          totalPvpUnitsValue += pvp * stk;
        }
      }
      if (canSeeProvidersAndCosts) {
        const rec = m as { compareAtPrice?: number | null; provider?: string | null };
        const cost = Number(rec.compareAtPrice || 0);
        if (stk > 0 && cost > 0) {
          totalCostUnitsValue += cost * stk;
        }
        if (cost > 0 && pvp > 0) {
          marginSum += ((pvp - cost) / pvp) * 100;
          marginCount += 1;
        }
        const provName = (rec.provider || 'SIN PROVEEDOR').trim() || 'SIN PROVEEDOR';
        const prev = providerCounter.get(provName) || { count: 0, stockUnits: 0 };
        prev.count += 1;
        prev.stockUnits += stk;
        providerCounter.set(provName, prev);
      }
    }

    const totalFiltered = metricRows.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));

    const products = productsRaw.map((p) => {
      const catName = p.category?.name || 'Sin Categoría';
      const line = resolveMasterLineForCategory(catName);
      const cleanImages = cleanProductImages(p.images);
      const pvp = Number(p.price || 0);
      const specsClean = stripHtmlSpecs(p.specs || p.description || '', 420);

      const base = {
        id: p.id,
        sku: p.sku || '',
        name: p.name || '',
        price: pvp,
        stock: Number(p.stock || 0),
        categoryId: p.categoryId || '__UNCATEGORIZED__',
        categoryName: catName,
        masterLineCode: line.code,
        masterLineTitle: line.shortTitle,
        advisor: line.advisor,
        advisorContact: line.contact,
        conditions: line.conditions,
        specsClean,
        images: cleanImages,
        primaryImage: cleanImages[0] || null,
      };

      if (canSeeProvidersAndCosts) {
        const rec = p as typeof p & { provider?: string | null; compareAtPrice?: number | null };
        const costPrice = Number(rec.compareAtPrice || 0);
        const marginUsd = costPrice > 0 && pvp > 0 ? Number((pvp - costPrice).toFixed(2)) : null;
        const marginPct =
          costPrice > 0 && pvp > 0 ? Number((((pvp - costPrice) / pvp) * 100).toFixed(1)) : null;
        return {
          ...base,
          provider: rec.provider || 'SIN PROVEEDOR',
          costPrice: costPrice > 0 ? costPrice : null,
          marginUsd,
          marginPct,
        };
      }

      return base;
    });

    return NextResponse.json({
      user: {
        name: session.user.name || session.user.email || 'Usuario ATOMIC',
        email: session.user.email || '',
        role: userRole,
        canSeeProvidersAndCosts,
        assignedMasterLineCode: assignedLine?.code || null,
        assignedMasterLineTitle: assignedLine?.shortTitle || null,
      },
      summary: {
        globalTotalProducts,
        filteredTotalProducts: totalFiltered,
        activeCategoriesCount: activeCategories.length,
        masterLinesCount: MASTER_BUSINESS_LINES.length,
        withStockCount,
        totalStockUnits: totalStock,
        withImagesCount,
        totalPvpInventoryValue: Number(totalPvpUnitsValue.toFixed(2)),
        ...(canSeeProvidersAndCosts
          ? {
              totalCostInventoryValue: Number(totalCostUnitsValue.toFixed(2)),
              avgMarginPct: marginCount > 0 ? Number((marginSum / marginCount).toFixed(1)) : 0,
              providersCount: providerCounter.size,
            }
          : {}),
      },
      masterLines: masterLinesSummary,
      categories: activeCategories,
      ...(canSeeProvidersAndCosts
        ? {
            providers: Array.from(providerCounter.entries())
              .map(([name, st]) => ({ name, count: st.count, stockUnits: st.stockUnits }))
              .sort((a, b) => b.count - a.count),
          }
        : {}),
      pagination: {
        page,
        limit,
        totalFiltered,
        totalPages,
      },
      products,
    });
  } catch (error) {
    console.error('[GET /api/dashboard/escritorio-virtual] error:', error);
    return NextResponse.json({ error: 'Error cargando Escritorio Virtual' }, { status: 500 });
  }
}
