'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Lock,
  Package,
  Printer,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';

interface MasterLineItem {
  code: string;
  title: string;
  shortTitle: string;
  advisor: string;
  contact: string;
  conditions: string;
  dbCategories: string[];
  productCount: number;
  categoryCount: number;
  previewImages?: string[];
  isAssignedDomain?: boolean;
}

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  count: number;
  masterLineCode: string;
  masterLineTitle: string;
  advisor: string;
  contact: string;
  previewImages?: string[];
}

interface ProviderItem {
  name: string;
  count: number;
  stockUnits: number;
}

interface ProductItem {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  categoryId: string;
  categoryName: string;
  masterLineCode: string;
  masterLineTitle: string;
  advisor: string;
  advisorContact: string;
  conditions: string;
  specsClean: string;
  images: string[];
  primaryImage: string | null;
  provider?: string;
  costPrice?: number | null;
  marginUsd?: number | null;
  marginPct?: number | null;
}

interface ApiPayload {
  user: {
    name: string;
    email?: string;
    role: string;
    canSeeProvidersAndCosts: boolean;
    assignedMasterLineCode?: string | null;
    assignedMasterLineTitle?: string | null;
  };
  summary: {
    globalTotalProducts: number;
    filteredTotalProducts: number;
    activeCategoriesCount: number;
    masterLinesCount: number;
    withStockCount: number;
    totalStockUnits: number;
    withImagesCount: number;
    totalPvpInventoryValue: number;
    totalCostInventoryValue?: number;
    avgMarginPct?: number;
    providersCount?: number;
  };
  masterLines: MasterLineItem[];
  categories: CategoryItem[];
  providers?: ProviderItem[];
  pagination: {
    page: number;
    limit: number;
    totalFiltered: number;
    totalPages: number;
  };
  products: ProductItem[];
}

type DesktopTab = 'drive' | 'precios' | 'fichas' | 'imagenes';

export interface EscritorioProductItem extends ProductItem {}

interface Props {
  initialUserName: string;
  initialUserRole: string;
  embeddedMode?: boolean;
  onAddToQuote?: (product: ProductItem) => void;
}

function money(n: number | null | undefined): string {
  const val = Number(n || 0);
  return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function DrivePreviewStrip({ images, emptyLabel }: { images?: string[]; emptyLabel?: string }) {
  const slots = [0, 1, 2, 3];
  const validImgs = (images || []).filter(Boolean).slice(0, 4);

  return (
    <div className="grid grid-cols-4 gap-1.5 h-12 rounded-lg bg-slate-950/90 border border-white/10 p-1">
      {slots.map((slot) => {
        const src = validImgs[slot];
        return (
          <div
            key={slot}
            className="h-full rounded-md bg-white/95 flex items-center justify-center overflow-hidden p-0.5"
          >
            {src ? (
              <img src={src} alt="Vista previa" className="max-w-full max-h-full object-contain" loading="lazy" />
            ) : (
              <div className="w-full h-full bg-slate-900/90 flex items-center justify-center text-[9px] text-slate-600 rounded">
                {slot === 0 && emptyLabel ? emptyLabel : '•'}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function EscritorioVirtualClient({
  initialUserName,
  initialUserRole,
  embeddedMode = false,
  onAddToQuote,
}: Props) {
  const [data, setData] = useState<ApiPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Drive + Filter Hierarchy State (Level 1 Categorías -> Level 2 Subcategorías -> Level 3 Listado Scroleable)
  const [masterLine, setMasterLine] = useState<string>('ALL');
  const [categoryId, setCategoryId] = useState<string>('ALL');
  const [driveViewMode, setDriveViewMode] = useState<'auto' | 'category_list'>('auto');
  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [stockOnly, setStockOnly] = useState<boolean>(false);
  const [hasImageOnly, setHasImageOnly] = useState<boolean>(false);
  const [providerFilter, setProviderFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<string>('stock_desc');
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(60);

  // Desktop UI State
  const [activeTab, setActiveTab] = useState<DesktopTab>('drive');
  const [showDirectorContrast, setShowDirectorContrast] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const buildQueryString = useCallback(
    (overrides?: Record<string, string>) => {
      const params = new URLSearchParams();
      params.set('masterLine', overrides?.masterLine ?? masterLine);
      params.set('categoryId', overrides?.categoryId ?? categoryId);
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (stockOnly) params.set('stockOnly', 'true');
      if (hasImageOnly) params.set('hasImageOnly', 'true');
      if (providerFilter !== 'ALL') params.set('provider', providerFilter);
      params.set('sort', sortBy);
      params.set('page', String(page));
      params.set('limit', String(limit));
      if (overrides?.export) params.set('export', overrides.export);
      if (overrides?.includePrivate) params.set('includePrivate', overrides.includePrivate);
      return params.toString();
    },
    [masterLine, categoryId, debouncedSearch, stockOnly, hasImageOnly, providerFilter, sortBy, page, limit]
  );

  const fetchDesktopData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const qs = buildQueryString();
      const res = await fetch(`/api/dashboard/escritorio-virtual?${qs}`, { cache: 'no-store' });
      if (res.status === 401) {
        if (!embeddedMode) {
          window.location.href = '/login?callbackUrl=/dashboard/precios-vendedor';
          return;
        }
        setErrorMsg('Inicia sesión para desbloquear las Carpetas Drive (PRO). Mientras tanto puedes navegar libremente en Buscador PVP y Líneas de Negocio.');
        return;
      }
      if (!res.ok) {
        throw new Error(`Error HTTP ${res.status}`);
      }
      const json: ApiPayload = await res.json();
      setData(json);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error cargando catálogo');
    } finally {
      setLoading(false);
    }
  }, [buildQueryString]);

  useEffect(() => {
    fetchDesktopData();
  }, [fetchDesktopData]);

  const canSeePrivate = Boolean(data?.user?.canSeeProvidersAndCosts);

  const visibleDbCategories = useMemo(() => {
    const allCats = data?.categories || [];
    if (masterLine === 'ALL') return allCats;
    return allCats.filter((c) => c.masterLineCode === masterLine);
  }, [data?.categories, masterLine]);

  const activeMasterLineObj = useMemo(() => {
    if (masterLine === 'ALL') return null;
    return data?.masterLines.find((l) => l.code === masterLine) || null;
  }, [data?.masterLines, masterLine]);

  const activeDbCategoryObj = useMemo(() => {
    if (categoryId === 'ALL') return null;
    return data?.categories.find((c) => c.id === categoryId) || null;
  }, [data?.categories, categoryId]);

  // Determine exact Drive drill-down level
  const currentDriveLevel: 1 | 2 | 3 = useMemo(() => {
    if (categoryId !== 'ALL' || driveViewMode === 'category_list' || Boolean(debouncedSearch)) {
      return 3;
    }
    if (masterLine !== 'ALL') {
      return 2;
    }
    return 1;
  }, [masterLine, categoryId, driveViewMode, debouncedSearch]);

  const handleSelectMasterLine = (code: string) => {
    setMasterLine(code);
    setCategoryId('ALL');
    setDriveViewMode('auto');
    setPage(1);
  };

  const handleSelectDbCategory = (catId: string) => {
    setCategoryId(catId);
    setDriveViewMode('auto');
    if (catId !== 'ALL') {
      const cat = data?.categories.find((c) => c.id === catId);
      if (cat) setMasterLine(cat.masterLineCode);
    }
    setPage(1);
  };

  const handleBackToAllCategories = () => {
    setMasterLine('ALL');
    setCategoryId('ALL');
    setDriveViewMode('auto');
    setSearchInput('');
    setDebouncedSearch('');
    setPage(1);
  };

  const handleBackToSubcategories = () => {
    setCategoryId('ALL');
    setDriveViewMode('auto');
    setSearchInput('');
    setDebouncedSearch('');
    setPage(1);
  };

  const handleViewFullCategoryList = () => {
    setCategoryId('ALL');
    setDriveViewMode('category_list');
    setPage(1);
  };

  const handleDownloadExport = (format: 'xlsx' | 'csv', lineOverride?: string, catOverride?: string) => {
    const includePriv = canSeePrivate && showDirectorContrast ? 'true' : 'false';
    const qs = buildQueryString({
      masterLine: lineOverride ?? masterLine,
      categoryId: catOverride ?? categoryId,
      export: format,
      includePrivate: includePriv,
    });
    window.open(`/api/dashboard/escritorio-virtual?${qs}`, '_blank');
    showToast(`Descargando ${format.toUpperCase()} con los filtros activos...`);
  };

  const copyText = async (text: string, idKey: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(idKey);
      showToast(`${label} copiado al portapapeles`);
      setTimeout(() => setCopiedId((prev) => (prev === idKey ? null : prev)), 2000);
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  };

  const buildWhatsappCopy = (p: ProductItem) => {
    return (
      `Hola, te presento *${p.name}* (SKU: ${p.sku}) en *ATOMIC Ecuador*.\n` +
      `• Categoría: ${p.categoryName}\n` +
      `• Precio Referencial PVP: ${money(p.price)}\n` +
      (p.specsClean ? `• Detalle: ${p.specsClean.slice(0, 180)}\n` : '') +
      `¿Deseas que te enviemos proforma formal o coordinemos despacho?`
    );
  };

  const summary = data?.summary;
  const products = data?.products || [];
  const productsWithImages = useMemo(() => products.filter((p) => p.images.length > 0), [products]);

  const currentScopeLabel = activeDbCategoryObj
    ? `${activeDbCategoryObj.name} (${activeDbCategoryObj.count.toLocaleString()})`
    : activeMasterLineObj
    ? `${activeMasterLineObj.shortTitle} (${activeMasterLineObj.productCount.toLocaleString()})`
    : `Todas las Categorías (${(summary?.globalTotalProducts || 0).toLocaleString()})`;

  return (
    <div className={embeddedMode ? 'text-slate-100 space-y-3.5' : 'min-h-screen text-slate-100 pb-12 space-y-3.5'}>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-3.5 py-2 rounded-xl shadow-2xl border border-emerald-400/40 text-xs font-medium flex items-center gap-2">
          <Check size={14} />
          <span>{toast}</span>
        </div>
      )}

      {/* COMPACT ACTION BAR (Escritorio Virtual Palette preserved) */}
      <div className="rounded-xl border border-sky-500/25 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-indigo-950/80 px-4 py-3 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              <Lock size={11} /> {data?.user?.name || initialUserName}
              {data?.user?.email ? ` (${data.user.email})` : ''}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
              <ShieldCheck size={11} /> {data?.user?.role || initialUserRole}
            </span>
            {data?.user?.assignedMasterLineCode && (
              <button
                type="button"
                onClick={() => handleSelectMasterLine(data.user.assignedMasterLineCode!)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 border border-amber-400/50 transition cursor-pointer"
                title="Abrir primero tu categoría asignada de dominio"
              >
                <span>⭐ Tu Dominio: {data.user.assignedMasterLineTitle}</span>
              </button>
            )}
            {!embeddedMode && (
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                <FolderOpen className="text-sky-400" size={16} />
                Escritorio Virtual PRO
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {canSeePrivate && (
              <button
                type="button"
                onClick={() => setShowDirectorContrast((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  showDirectorContrast
                    ? 'bg-rose-600/30 border-rose-500/60 text-rose-200'
                    : 'bg-slate-800/85 border-white/15 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {showDirectorContrast ? <Eye size={13} /> : <EyeOff size={13} />}
                <span>{showDirectorContrast ? 'Costos & Prov ON' : 'Ver Costos y Proveedores'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleDownloadExport('xlsx')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
            >
              <FileSpreadsheet size={13} />
              <span>Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={() => handleDownloadExport('csv')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 transition cursor-pointer"
            >
              <Download size={12} />
              <span>CSV</span>
            </button>

            <a
              href="/ATOMIC_Tabla_Asesores_Categorias_2026.png"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-600/80 hover:bg-indigo-500 border border-indigo-400/40 text-white transition"
            >
              <ImageIcon size={12} />
              <span>Tabla PNG</span>
            </a>

            <button
              type="button"
              onClick={() => fetchDesktopData()}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 transition cursor-pointer"
              title="Actualizar desde Neon"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* TOP COMPACT SUMMARY CARDS ("CARTAS DE RESÚMENES ARRIBA") */}
      <section className={`grid grid-cols-2 ${canSeePrivate ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-2.5`}>
        <div className="rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 shadow">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Productos en Vista</span>
            <Package size={14} className="text-sky-400" />
          </div>
          <div className="mt-1 text-lg sm:text-xl font-extrabold text-white">
            {summary ? summary.filteredTotalProducts.toLocaleString() : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            Total catálogo: <strong className="text-sky-300">{summary ? summary.globalTotalProducts.toLocaleString() : '—'}</strong>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 shadow">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Categorías &amp; Carpetas</span>
            <FolderOpen size={14} className="text-indigo-400" />
          </div>
          <div className="mt-1 text-lg sm:text-xl font-extrabold text-white">
            {summary ? `${summary.activeCategoriesCount} DB` : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            En <strong className="text-indigo-300">{summary?.masterLinesCount ?? 12} carpetas</strong> Drive
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 shadow">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Stock Disponible</span>
            <Sparkles size={14} className="text-emerald-400" />
          </div>
          <div className="mt-1 text-lg sm:text-xl font-extrabold text-emerald-300">
            {summary ? summary.withStockCount.toLocaleString() : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            Físico: <strong className="text-white">{summary ? summary.totalStockUnits.toLocaleString() : '—'} u.</strong>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/90 px-3.5 py-2.5 shadow">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Valor PVP &amp; Fotos</span>
            <TrendingUp size={14} className="text-amber-400" />
          </div>
          <div className="mt-1 text-lg sm:text-xl font-extrabold text-amber-300">
            {summary ? money(summary.totalPvpInventoryValue) : '—'}
          </div>
          <div className="text-[11px] text-slate-400">
            Con foto: <strong className="text-white">{summary ? summary.withImagesCount.toLocaleString() : '—'}</strong>
          </div>
        </div>

        {canSeePrivate && (
          <div className="col-span-2 lg:col-span-1 rounded-xl border border-rose-500/35 bg-gradient-to-br from-rose-950/50 to-slate-900 px-3.5 py-2.5 shadow">
            <div className="flex items-center justify-between text-[11px] text-rose-300 font-semibold">
              <span>Dirección · Margen</span>
              <ShieldCheck size={14} className="text-rose-400" />
            </div>
            <div className="mt-1 text-lg sm:text-xl font-extrabold text-white">
              {summary?.avgMarginPct !== undefined ? `${summary.avgMarginPct}%` : '—'}
            </div>
            <div className="text-[11px] text-rose-200/85">
              Prov: <strong>{summary?.providersCount ?? '—'}</strong> · Costo: <strong>{money(summary?.totalCostInventoryValue)}</strong>
            </div>
          </div>
        )}
      </section>

      {/* TOP TRANSFORMING CATEGORY BAR ("A LA CABEZA DE TODO" - Transforms Categorías <-> Subcategorías) */}
      <section className="rounded-xl border border-sky-500/30 bg-slate-900/95 p-3 shadow-xl space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <Layers size={15} className="text-sky-400 shrink-0" />
            <span className="font-bold uppercase tracking-wider text-sky-300">
              {masterLine === 'ALL' ? 'Las Categorías' : 'Subcategorías Drive'}
            </span>
            <ChevronRight size={13} className="text-slate-500" />
            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-white/10 text-slate-200 font-medium">
              {currentScopeLabel}
            </span>

            {masterLine !== 'ALL' && (
              <button
                type="button"
                onClick={handleBackToAllCategories}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-semibold transition cursor-pointer"
              >
                <ArrowLeft size={12} />
                <span>Volver a Categorías</span>
              </button>
            )}

            {categoryId !== 'ALL' && masterLine !== 'ALL' && (
              <button
                type="button"
                onClick={handleBackToSubcategories}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-semibold transition cursor-pointer"
              >
                <ArrowLeft size={12} />
                <span>Subcarpetas</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-56 sm:w-64">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Buscar SKU, modelo..."
                className="w-full rounded-lg bg-slate-950 border border-white/15 pl-8 pr-2.5 py-1 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="rounded-lg bg-slate-950 border border-white/15 px-2.5 py-1 text-xs text-white focus:outline-none"
            >
              <option value="stock_desc">Mayor Stock</option>
              <option value="price_asc">Menor Precio</option>
              <option value="price_desc">Mayor Precio</option>
              <option value="name_asc">A–Z</option>
            </select>

            <label className="inline-flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(e) => {
                  setStockOnly(e.target.checked);
                  setPage(1);
                }}
                className="rounded border-white/20 bg-slate-950 text-sky-500"
              />
              <span>Stock&gt;0</span>
            </label>
            <label className="inline-flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={hasImageOnly}
                onChange={(e) => {
                  setHasImageOnly(e.target.checked);
                  setPage(1);
                }}
                className="rounded border-white/20 bg-slate-950 text-sky-500"
              />
              <span>Con Foto</span>
            </label>
          </div>
        </div>

        {/* TRANSFORMING HORIZONTAL MENU: Categorías (Level 1) OR Subcategorías of active Category (Level 2/3) */}
        {masterLine === 'ALL' ? (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={handleBackToAllCategories}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border bg-sky-600 border-sky-400 text-white cursor-pointer"
            >
              🌐 Todas ({(summary?.globalTotalProducts || 0).toLocaleString()})
            </button>
            {(data?.masterLines || []).map((line) => (
              <button
                key={line.code}
                type="button"
                onClick={() => handleSelectMasterLine(line.code)}
                className={`px-2.5 py-1 rounded-lg text-[11px] border transition cursor-pointer ${
                  line.isAssignedDomain
                    ? 'font-bold bg-amber-500/20 border-amber-400/60 text-amber-200 hover:bg-amber-500/35'
                    : 'font-medium bg-slate-800/75 border-white/10 text-slate-200 hover:bg-indigo-600/40 hover:border-indigo-400/50'
                }`}
              >
                {line.isAssignedDomain ? '⭐ ' : ''}
                {line.shortTitle}{' '}
                <span className={line.isAssignedDomain ? 'text-amber-100 font-bold' : 'text-slate-400 font-semibold'}>
                  ({line.productCount.toLocaleString()})
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={handleViewFullCategoryList}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                categoryId === 'ALL' && driveViewMode === 'category_list'
                  ? 'bg-sky-600 border-sky-400 text-white'
                  : 'bg-slate-800 border-sky-500/35 text-sky-200 hover:bg-sky-600/30'
              }`}
            >
              📋 Todo {activeMasterLineObj?.shortTitle} ({activeMasterLineObj?.productCount.toLocaleString()})
            </button>
            {visibleDbCategories.map((sc) => {
              const isAct = categoryId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectDbCategory(sc.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition cursor-pointer ${
                    isAct
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                      : 'bg-slate-800/75 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {sc.name} <span className={isAct ? 'text-indigo-100' : 'text-slate-400'}>({sc.count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Admin-Only Provider Select */}
        {canSeePrivate && showDirectorContrast && data?.providers && (
          <div className="pt-1.5 border-t border-rose-500/25 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-rose-300 uppercase">Proveedor:</span>
            <select
              value={providerFilter}
              onChange={(e) => {
                setProviderFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg bg-rose-950/40 border border-rose-500/40 px-2.5 py-1 text-xs text-white focus:outline-none"
            >
              <option value="ALL">Todos los Proveedores ({data.providers.length})</option>
              {data.providers.map((pr) => (
                <option key={pr.name} value={pr.name}>
                  {pr.name} ({pr.count} prod · {pr.stockUnits} u.)
                </option>
              ))}
            </select>
          </div>
        )}
      </section>

      {/* SUB-MODE TABS */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'drive' as DesktopTab, label: 'Explorador Drive (Carpetas)', icon: FolderOpen },
            { id: 'precios' as DesktopTab, label: 'Lista de Precios & Excel', icon: FileSpreadsheet },
            { id: 'fichas' as DesktopTab, label: 'Fichas Técnicas & Copys', icon: FileText },
            { id: 'imagenes' as DesktopTab, label: 'Banco de Imágenes', icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isAct = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  isAct
                    ? 'bg-sky-600 border-sky-400 text-white'
                    : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {(activeTab !== 'drive' || currentDriveLevel === 3) && data?.pagination && (
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span>
              <strong>{products.length}</strong> de <strong>{data.pagination.totalFiltered.toLocaleString()}</strong> (Pág.{' '}
              {data.pagination.page}/{data.pagination.totalPages})
            </span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-lg bg-slate-900 border border-white/15 px-2 py-1 text-xs text-white"
            >
              <option value={30}>30</option>
              <option value={60}>60</option>
              <option value={120}>120</option>
              <option value={250}>250</option>
            </select>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200">
          Error cargando escritorio: {errorMsg}
        </div>
      )}

      {/* TAB 1: GOOGLE DRIVE EXPLORER (3 LEVELS: Categorías -> Subcategorías -> Listado Scroleable con Retroceso) */}
      {activeTab === 'drive' && (
        <div className="space-y-3">
          {/* LEVEL 1: 12 MASTER FOLDERS WITH VISUAL PREVIEW STRIPS */}
          {currentDriveLevel === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {(data?.masterLines || []).map((line) => (
                <div
                  key={line.code}
                  onClick={() => handleSelectMasterLine(line.code)}
                  className={`group rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition cursor-pointer shadow-md ${
                    line.isAssignedDomain
                      ? 'border-amber-400/75 ring-1 ring-amber-400/30 bg-gradient-to-br from-amber-950/35 via-slate-900 to-slate-900 hover:border-amber-300'
                      : 'border-white/10 hover:border-sky-400/60 bg-slate-900/85 hover:bg-slate-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                            line.isAssignedDomain
                              ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                              : 'bg-sky-500/15 border-sky-400/30 text-sky-300 group-hover:bg-sky-500/25'
                          }`}
                        >
                          <Folder size={17} />
                        </div>
                        <div className="min-w-0">
                          {line.isAssignedDomain && (
                            <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/20 border border-amber-400/40 px-1.5 py-0.2 rounded mb-0.5">
                              ⭐ Tu Categoría de Dominio
                            </span>
                          )}
                          <h3 className="text-xs sm:text-[13px] font-bold text-white leading-tight truncate">
                            {line.shortTitle}
                          </h3>
                          <p className="text-[11px] text-sky-300/90 truncate">👤 {line.advisor.split('(')[0].trim()}</p>
                        </div>
                      </div>
                      <span className="shrink-0 px-2 py-0.5 rounded-md bg-slate-800 border border-white/10 text-[11px] font-bold text-emerald-300">
                        {line.productCount.toLocaleString()}
                      </span>
                    </div>

                    {/* Google Drive Thumbnail Preview Strip */}
                    <DrivePreviewStrip images={line.previewImages} />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
                    <span className="text-slate-400">{line.categoryCount} subcarpetas</span>
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleDownloadExport('xlsx', line.code, 'ALL')}
                        className="px-2 py-0.5 rounded bg-emerald-700/75 hover:bg-emerald-600 text-white font-semibold cursor-pointer"
                      >
                        Excel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectMasterLine(line.code)}
                        className="px-2 py-0.5 rounded bg-sky-600/80 hover:bg-sky-500 text-white font-semibold cursor-pointer"
                      >
                        Abrir →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LEVEL 2: SUBCATEGORIES FOLDERS INSIDE SELECTED CATEGORY */}
          {currentDriveLevel === 2 && activeMasterLineObj && (
            <div className="space-y-3">
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/35 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleBackToAllCategories}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/15 text-xs font-semibold text-white cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>Categorías</span>
                  </button>
                  <div className="text-xs">
                    <span className="font-bold text-white">{activeMasterLineObj.title}</span>
                    <span className="text-indigo-300 ml-2">
                      · 👤 {activeMasterLineObj.advisor} ({activeMasterLineObj.contact})
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleViewFullCategoryList}
                    className="px-3 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    Ver Listado Completo ({activeMasterLineObj.productCount.toLocaleString()})
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadExport('xlsx')}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    Excel Categoría
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {visibleDbCategories.map((sc) => (
                  <div
                    key={sc.id}
                    onClick={() => handleSelectDbCategory(sc.id)}
                    className="group rounded-xl border border-white/10 hover:border-indigo-400/60 bg-slate-900/85 hover:bg-slate-900 p-3.5 flex flex-col justify-between gap-2.5 transition cursor-pointer shadow-md"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-400/35 flex items-center justify-center text-indigo-300 shrink-0">
                            <FolderOpen size={16} />
                          </div>
                          <h4 className="text-xs sm:text-[13px] font-bold text-white leading-tight line-clamp-2">
                            {sc.name}
                          </h4>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-md bg-slate-800 border border-white/10 text-[11px] font-bold text-emerald-300">
                          {sc.count.toLocaleString()}
                        </span>
                      </div>

                      <DrivePreviewStrip images={sc.previewImages} emptyLabel="DB" />
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px]">
                      <span className="text-slate-400">Subcarpeta DB</span>
                      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleDownloadExport('xlsx', sc.masterLineCode, sc.id)}
                          className="px-2 py-0.5 rounded bg-emerald-700/75 hover:bg-emerald-600 text-white font-semibold cursor-pointer"
                        >
                          Excel
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectDbCategory(sc.id)}
                          className="px-2 py-0.5 rounded bg-indigo-600/85 hover:bg-indigo-500 text-white font-semibold cursor-pointer"
                        >
                          Ver Listado →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEVEL 3: SCROLLABLE PRODUCT LIST INSIDE DRIVE (WITH RETROCESO TO SUBCATEGORÍAS / CATEGORÍAS) */}
          {currentDriveLevel === 3 && (
            <div className="space-y-2.5">
              <div className="rounded-xl border border-sky-500/30 bg-slate-900/95 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleBackToAllCategories}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-white/15 text-white font-semibold cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>Categorías</span>
                  </button>
                  {masterLine !== 'ALL' && (
                    <button
                      type="button"
                      onClick={handleBackToSubcategories}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-400/40 text-indigo-100 font-semibold cursor-pointer"
                    >
                      <ArrowLeft size={13} />
                      <span>Subcarpetas ({activeMasterLineObj?.shortTitle})</span>
                    </button>
                  )}
                  <span className="text-slate-300 font-medium">
                    Mostrando: <strong className="text-white">{currentScopeLabel}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {categoryId !== 'ALL' && masterLine !== 'ALL' && (
                    <button
                      type="button"
                      onClick={handleViewFullCategoryList}
                      className="px-2.5 py-1 rounded-lg bg-sky-600/25 hover:bg-sky-600/45 border border-sky-400/40 text-sky-200 text-xs font-semibold cursor-pointer"
                    >
                      Ver toda la categoría ({activeMasterLineObj?.productCount.toLocaleString()})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDownloadExport('xlsx')}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                  >
                    Excel (.xlsx)
                  </button>
                </div>
              </div>

              {/* Scrollable List Table */}
              <div className="rounded-xl border border-white/10 bg-slate-900/90 overflow-hidden shadow-xl">
                <div className="max-h-[60vh] overflow-y-auto overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 z-10 bg-slate-950 border-b border-white/15 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="py-2.5 px-3">Foto</th>
                        <th className="py-2.5 px-3">SKU</th>
                        <th className="py-2.5 px-3">Producto</th>
                        <th className="py-2.5 px-3">Subcategoría</th>
                        <th className="py-2.5 px-3 text-right">PVP ($)</th>
                        <th className="py-2.5 px-3 text-center">Stock</th>
                        {canSeePrivate && showDirectorContrast && (
                          <>
                            <th className="py-2.5 px-3 text-rose-300">Proveedor</th>
                            <th className="py-2.5 px-3 text-right text-rose-300">Costo</th>
                            <th className="py-2.5 px-3 text-right text-rose-300">Margen</th>
                          </>
                        )}
                        <th className="py-2.5 px-3 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                      {loading && products.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="py-10 text-center text-slate-400">
                            Cargando listado...
                          </td>
                        </tr>
                      ) : products.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="py-10 text-center text-slate-400">
                            Sin resultados para este filtro.
                          </td>
                        </tr>
                      ) : (
                        products.map((p) => (
                          <tr key={p.id} className="hover:bg-white/[0.03] transition">
                            <td className="py-2 px-3 w-12">
                              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-0.5 overflow-hidden">
                                {p.primaryImage ? (
                                  <img
                                    src={p.primaryImage}
                                    alt={p.name}
                                    className="max-w-full max-h-full object-contain"
                                    loading="lazy"
                                  />
                                ) : (
                                  <span className="text-[9px] text-slate-400">N/A</span>
                                )}
                              </div>
                            </td>
                            <td className="py-2 px-3 font-mono text-[11px] text-sky-300 whitespace-nowrap">
                              {p.sku || '—'}
                            </td>
                            <td className="py-2 px-3 max-w-md">
                              <div className="font-semibold text-white text-xs sm:text-[13px] leading-snug">{p.name}</div>
                              {p.specsClean && (
                                <div className="text-[11px] text-slate-400 line-clamp-1">{p.specsClean}</div>
                              )}
                            </td>
                            <td className="py-2 px-3">
                              <span className="inline-block px-2 py-0.5 rounded bg-slate-800 border border-white/10 text-[11px] text-slate-300">
                                {p.categoryName}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-right font-bold text-emerald-300 whitespace-nowrap">
                              {money(p.price)}
                            </td>
                            <td className="py-2 px-3 text-center">
                              <span
                                className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                                  p.stock > 0
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-slate-800 text-slate-500'
                                }`}
                              >
                                {p.stock}
                              </span>
                            </td>
                            {canSeePrivate && showDirectorContrast && (
                              <>
                                <td className="py-2 px-3 text-[11px] text-rose-200">{p.provider || '—'}</td>
                                <td className="py-2 px-3 text-right text-[11px] text-rose-200 whitespace-nowrap">
                                  {p.costPrice ? money(p.costPrice) : '—'}
                                </td>
                                <td className="py-2 px-3 text-right text-[11px] whitespace-nowrap">
                                  {p.marginUsd !== null && p.marginUsd !== undefined ? (
                                    <span className={p.marginUsd >= 0 ? 'text-emerald-300 font-semibold' : 'text-rose-400'}>
                                      {money(p.marginUsd)} ({p.marginPct}%)
                                    </span>
                                  ) : (
                                    '—'
                                  )}
                                </td>
                              </>
                            )}
                            <td className="py-2 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                {onAddToQuote && (
                                  <button
                                    type="button"
                                    onClick={() => onAddToQuote(p)}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-orange-500/20 hover:bg-orange-500/35 border border-orange-400/50 text-[11px] font-semibold text-orange-200 cursor-pointer"
                                  >
                                    <ShoppingCart size={11} />
                                    <span>Cotizar</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => setSelectedProduct(p)}
                                  className="px-2 py-1 rounded-md bg-slate-800 hover:bg-sky-600 text-[11px] font-medium text-white cursor-pointer"
                                >
                                  Ficha
                                </button>
                                <button
                                  type="button"
                                  onClick={() => copyText(buildWhatsappCopy(p), p.id, 'Copy WhatsApp')}
                                  className="p-1 rounded-md bg-emerald-700/75 hover:bg-emerald-600 text-white cursor-pointer"
                                  title="Copiar WhatsApp"
                                >
                                  {copiedId === p.id ? <Check size={12} /> : <Share2 size={12} />}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DIRECT PRICE TABLE */}
      {activeTab === 'precios' && (
        <div className="rounded-xl border border-white/10 bg-slate-900/90 overflow-hidden shadow-xl">
          <div className="max-h-[62vh] overflow-y-auto overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-slate-950 border-b border-white/15 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="py-2.5 px-3">Foto</th>
                  <th className="py-2.5 px-3">SKU</th>
                  <th className="py-2.5 px-3">Producto &amp; Resumen Técnico</th>
                  <th className="py-2.5 px-3">Categoría DB</th>
                  <th className="py-2.5 px-3 text-right">PVP ($)</th>
                  <th className="py-2.5 px-3 text-center">Stock</th>
                  {canSeePrivate && showDirectorContrast && (
                    <>
                      <th className="py-2.5 px-3 text-rose-300">Proveedor</th>
                      <th className="py-2.5 px-3 text-right text-rose-300">Costo</th>
                      <th className="py-2.5 px-3 text-right text-rose-300">Margen</th>
                    </>
                  )}
                  <th className="py-2.5 px-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {loading && products.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-10 text-center text-slate-400">
                      Cargando productos desde Neon...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-10 text-center text-slate-400">
                      No hay productos que coincidan con estos filtros.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.03] transition">
                      <td className="py-2 px-3 w-12">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-0.5 overflow-hidden">
                          {p.primaryImage ? (
                            <img src={p.primaryImage} alt={p.name} className="max-w-full max-h-full object-contain" loading="lazy" />
                          ) : (
                            <span className="text-[9px] text-slate-400">N/A</span>
                          )}
                        </div>
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] text-sky-300 whitespace-nowrap">{p.sku || '—'}</td>
                      <td className="py-2 px-3 max-w-md">
                        <div className="font-semibold text-white text-xs sm:text-[13px] leading-snug">{p.name}</div>
                        {p.specsClean && <div className="text-[11px] text-slate-400 line-clamp-1">{p.specsClean}</div>}
                      </td>
                      <td className="py-2 px-3">
                        <span className="inline-block px-2 py-0.5 rounded bg-slate-800 border border-white/10 text-[11px] text-slate-200">
                          {p.categoryName}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-right font-bold text-emerald-300 whitespace-nowrap">
                        {money(p.price)}
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            p.stock > 0
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-slate-800 text-slate-500'
                          }`}
                        >
                          {p.stock}
                        </span>
                      </td>
                      {canSeePrivate && showDirectorContrast && (
                        <>
                          <td className="py-2 px-3 text-[11px] text-rose-200">{p.provider || '—'}</td>
                          <td className="py-2 px-3 text-right text-[11px] text-rose-200 whitespace-nowrap">
                            {p.costPrice ? money(p.costPrice) : '—'}
                          </td>
                          <td className="py-2 px-3 text-right text-[11px] whitespace-nowrap">
                            {p.marginUsd !== null && p.marginUsd !== undefined ? (
                              <span className={p.marginUsd >= 0 ? 'text-emerald-300 font-semibold' : 'text-rose-400'}>
                                {money(p.marginUsd)} ({p.marginPct}%)
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>
                        </>
                      )}
                      <td className="py-2 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {onAddToQuote && (
                            <button
                              type="button"
                              onClick={() => onAddToQuote(p)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-orange-500/20 hover:bg-orange-500/35 border border-orange-400/50 text-[11px] font-semibold text-orange-200 cursor-pointer"
                            >
                              <ShoppingCart size={11} />
                              <span>Cotizar</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(p)}
                            className="px-2 py-1 rounded-md bg-slate-800 hover:bg-sky-600 text-[11px] font-medium text-white cursor-pointer"
                          >
                            Ficha
                          </button>
                          <button
                            type="button"
                            onClick={() => copyText(buildWhatsappCopy(p), p.id, 'Copy WhatsApp')}
                            className="p-1 rounded-md bg-emerald-700/75 hover:bg-emerald-600 text-white cursor-pointer"
                            title="Copiar mensaje comercial WhatsApp"
                          >
                            {copiedId === p.id ? <Check size={12} /> : <Share2 size={12} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FICHAS TÉCNICAS & COPYS */}
      {activeTab === 'fichas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {products.map((p) => (
            <article
              key={p.id}
              className="rounded-xl border border-white/10 bg-slate-900/90 overflow-hidden flex flex-col shadow"
            >
              <div className="h-36 bg-white flex items-center justify-center p-2.5 relative">
                {p.primaryImage ? (
                  <img src={p.primaryImage} alt={p.name} className="max-h-full max-w-full object-contain" loading="lazy" />
                ) : (
                  <span className="text-xs text-slate-400">Sin imagen</span>
                )}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/85 text-white text-[10px] font-semibold max-w-[65%] truncate">
                  {p.categoryName}
                </span>
                <span
                  className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    p.stock > 0 ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {p.stock} u.
                </span>
              </div>
              <div className="p-3 flex flex-col flex-1 gap-2">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span className="font-mono text-sky-300 truncate">{p.sku || 'N/A'}</span>
                  <span className="truncate">👤 {p.advisor.split('(')[0].trim()}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2">{p.name}</h3>
                <div className="text-lg font-extrabold text-emerald-300">{money(p.price)}</div>
                <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3 flex-1">
                  {p.specsClean || 'Solicitar ficha extendida con Coordinación.'}
                </p>
                {canSeePrivate && showDirectorContrast && (
                  <div className="rounded bg-rose-950/50 border border-rose-500/30 px-2 py-1 text-[10px] text-rose-200 flex justify-between">
                    <span className="truncate">{p.provider || '—'}</span>
                    <span>
                      {p.costPrice ? money(p.costPrice) : '—'} | {p.marginPct ?? '—'}%
                    </span>
                  </div>
                )}
                <div className={`grid ${onAddToQuote ? 'grid-cols-3' : 'grid-cols-2'} gap-1.5 pt-2 border-t border-white/10`}>
                  <button
                    type="button"
                    onClick={() => copyText(buildWhatsappCopy(p), `wa-${p.id}`, 'Propuesta WhatsApp')}
                    className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    {copiedId === `wa-${p.id}` ? <Check size={12} /> : <Copy size={12} />}
                    <span>WA</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(p)}
                    className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-sky-600 text-[11px] font-semibold text-white cursor-pointer"
                  >
                    <FileText size={12} />
                    <span>Ficha</span>
                  </button>
                  {onAddToQuote && (
                    <button
                      type="button"
                      onClick={() => onAddToQuote(p)}
                      className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-orange-500/20 hover:bg-orange-500/35 border border-orange-400/50 text-[11px] font-semibold text-orange-200 cursor-pointer"
                    >
                      <ShoppingCart size={12} />
                      <span>Cotizar</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 4: IMAGE BANK */}
      {activeTab === 'imagenes' && (
        <div className="space-y-3">
          {productsWithImages.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-slate-900/80 p-8 text-center text-xs text-slate-400">
              No hay productos con imagen limpia en esta página. Prueba quitar filtros o cambiar de página.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
              {productsWithImages.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-white/10 bg-slate-900 overflow-hidden flex flex-col shadow"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(p)}
                    className="h-32 bg-white flex items-center justify-center p-2 cursor-pointer"
                  >
                    <img
                      src={p.primaryImage || ''}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </button>
                  <div className="p-2 flex-1 flex flex-col justify-between gap-1.5">
                    <div>
                      <div className="text-[11px] font-semibold text-white line-clamp-2">{p.name}</div>
                      <div className="text-[11px] text-emerald-300 font-bold mt-0.5">{money(p.price)}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => copyText(p.primaryImage || '', `img-${p.id}`, 'URL de imagen')}
                        className="flex-1 py-1 px-2 rounded bg-slate-800 hover:bg-sky-600 text-[10px] font-medium text-slate-200 hover:text-white cursor-pointer"
                      >
                        {copiedId === `img-${p.id}` ? 'Copiado ✓' : 'Copiar URL'}
                      </button>
                      {p.primaryImage && (
                        <a
                          href={p.primaryImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="Abrir foto original"
                        >
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Pagination Bar (visible when viewing product lists) */}
      {(activeTab !== 'drive' || currentDriveLevel === 3) && data?.pagination && data.pagination.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            ← Anterior
          </button>
          <span className="text-xs text-slate-300 px-2">
            Pág. <strong>{page}</strong> / <strong>{data.pagination.totalPages}</strong> (
            {data.pagination.totalFiltered.toLocaleString()} resultados)
          </span>
          <button
            type="button"
            disabled={page >= data.pagination.totalPages}
            onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Product Detail / Printable Technical Sheet Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-2xl w-full rounded-2xl border border-white/15 bg-slate-900 text-slate-100 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-slate-950">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Ficha Técnica Comercial · {selectedProduct.categoryName}
                </div>
                <h3 className="text-base font-bold text-white">{selectedProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {selectedProduct.images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {selectedProduct.images.map((imgUrl, idx) => (
                    <a
                      key={idx}
                      href={imgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-36 h-36 shrink-0 rounded-xl bg-white p-2 flex items-center justify-center border border-white/15"
                    >
                      <img src={imgUrl} alt={selectedProduct.name} className="max-w-full max-h-full object-contain" />
                    </a>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <div className="rounded-xl bg-slate-950 p-3 border border-white/10">
                  <div className="text-slate-400">SKU</div>
                  <div className="font-mono font-bold text-sky-300 mt-0.5">{selectedProduct.sku || 'N/A'}</div>
                </div>
                <div className="rounded-xl bg-slate-950 p-3 border border-white/10">
                  <div className="text-slate-400">PVP Referencial</div>
                  <div className="text-base font-extrabold text-emerald-300 mt-0.5">{money(selectedProduct.price)}</div>
                </div>
                <div className="rounded-xl bg-slate-950 p-3 border border-white/10">
                  <div className="text-slate-400">Stock Actual</div>
                  <div className="font-bold text-white mt-0.5">{selectedProduct.stock} unidades</div>
                </div>
                <div className="rounded-xl bg-slate-950 p-3 border border-white/10">
                  <div className="text-slate-400">Especialista</div>
                  <div className="font-semibold text-indigo-300 mt-0.5">
                    {selectedProduct.advisor.split('(')[0].trim()}
                  </div>
                </div>
              </div>

              {canSeePrivate && showDirectorContrast && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3.5 text-xs space-y-1">
                  <div className="font-bold text-rose-300 uppercase">Datos Privados de Dirección</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-rose-100">
                    <div>
                      Proveedor: <strong>{selectedProduct.provider || '—'}</strong>
                    </div>
                    <div>
                      Costo Ref: <strong>{selectedProduct.costPrice ? money(selectedProduct.costPrice) : '—'}</strong>
                    </div>
                    <div>
                      Margen $: <strong>{selectedProduct.marginUsd !== null ? money(selectedProduct.marginUsd) : '—'}</strong>
                    </div>
                    <div>
                      Margen %: <strong>{selectedProduct.marginPct ?? '—'}%</strong>
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-slate-300 uppercase">Especificaciones Técnicas</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedProduct.specsClean || 'No hay especificaciones extensas registradas en BD.'}
                </p>
              </div>

              <div className="rounded-xl bg-indigo-950/35 border border-indigo-500/25 p-3 text-xs text-indigo-200 flex items-center gap-2">
                <UserCheck size={14} className="shrink-0" />
                <span>
                  <strong>Condición de la Línea:</strong> {selectedProduct.conditions}
                </span>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-white/10 bg-slate-950 flex flex-wrap justify-between gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                <Printer size={14} />
                <span>Imprimir Ficha</span>
              </button>
              <div className="flex gap-2">
                {onAddToQuote && (
                  <button
                    type="button"
                    onClick={() => {
                      onAddToQuote(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    <ShoppingCart size={14} />
                    <span>Añadir a Cotización</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => copyText(buildWhatsappCopy(selectedProduct), 'modal-wa', 'Copy WhatsApp')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                >
                  <Copy size={14} />
                  <span>Copiar WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
