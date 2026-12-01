'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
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
    role: string;
    canSeeProvidersAndCosts: boolean;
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

export default function EscritorioVirtualClient({
  initialUserName,
  initialUserRole,
  embeddedMode = false,
  onAddToQuote,
}: Props) {
  const [data, setData] = useState<ApiPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Top Command Bar Filters
  const [masterLine, setMasterLine] = useState<string>('ALL');
  const [categoryId, setCategoryId] = useState<string>('ALL');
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

  // Debounce search box
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 320);
    return () => clearTimeout(t);
  }, [searchInput]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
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
        window.location.href = '/login?callbackUrl=/dashboard/escritorio-virtual';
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

  const handleSelectMasterLine = (code: string) => {
    setMasterLine(code);
    setCategoryId('ALL');
    setPage(1);
  };

  const handleSelectDbCategory = (catId: string) => {
    setCategoryId(catId);
    if (catId !== 'ALL') {
      const cat = data?.categories.find((c) => c.id === catId);
      if (cat) setMasterLine(cat.masterLineCode);
    }
    setPage(1);
  };

  const handleOpenFolder = (lineCode: string, targetTab: DesktopTab) => {
    setMasterLine(lineCode);
    setCategoryId('ALL');
    setPage(1);
    setActiveTab(targetTab);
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
    ? `${activeDbCategoryObj.name} (${activeDbCategoryObj.count.toLocaleString()} productos)`
    : activeMasterLineObj
    ? `${activeMasterLineObj.title} (${activeMasterLineObj.productCount.toLocaleString()} productos)`
    : `Todas las Categorías · Catálogo Completo (${(summary?.globalTotalProducts || 0).toLocaleString()} productos)`;

  return (
    <div className={embeddedMode ? 'text-slate-100 space-y-5' : 'min-h-screen text-slate-100 pb-16 space-y-5'}>
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-2xl border border-emerald-400/40 text-sm font-medium flex items-center gap-2">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}

      {/* Security & Identity Header / Embedded PRO Bar */}
      <div className="rounded-2xl border border-sky-500/20 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-indigo-950/80 p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <Lock size={12} /> Sesión Obligatoria Activa
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                <ShieldCheck size={12} /> Rol: {data?.user?.role || initialUserRole}
              </span>
              <span className="text-xs text-slate-400">
                Usuario: <strong className="text-slate-200">{data?.user?.name || initialUserName}</strong>
              </span>
            </div>
            {!embeddedMode ? (
              <>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
                  <FolderOpen className="text-sky-400 shrink-0" size={24} />
                  <span>Escritorio Virtual · Versión PRO por Carpetas</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-400">
                  División por carpetas, Excels descargables por categoría, fichas técnicas, copies de cierre y banco de imágenes en un solo escritorio protegido.
                </p>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <FolderOpen className="text-sky-400 shrink-0" size={18} />
                <span className="text-sm sm:text-base font-bold text-white">
                  Módulo Drive PRO · División por Carpetas, Excels y Banco de Imágenes
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canSeePrivate && (
              <button
                type="button"
                onClick={() => setShowDirectorContrast((v) => !v)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  showDirectorContrast
                    ? 'bg-rose-600/25 border-rose-500/60 text-rose-200 shadow-lg shadow-rose-950/40'
                    : 'bg-slate-800/80 border-white/15 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {showDirectorContrast ? <Eye size={15} /> : <EyeOff size={15} />}
                <span>{showDirectorContrast ? 'Modo Dirección ON (Costos/Prov)' : 'Ver Costos y Proveedores'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleDownloadExport('xlsx')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/40 transition cursor-pointer"
            >
              <FileSpreadsheet size={15} />
              <span>Descargar Excel (.xlsx)</span>
            </button>

            <a
              href="/ATOMIC_Tabla_Asesores_Categorias_2026.png"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600/80 hover:bg-indigo-500 border border-indigo-400/40 text-white transition"
            >
              <ImageIcon size={15} />
              <span>Tabla Asesores (PNG)</span>
            </a>

            <button
              type="button"
              onClick={() => handleDownloadExport('csv')}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 transition cursor-pointer"
            >
              <Download size={14} />
              <span>CSV</span>
            </button>

            <button
              type="button"
              onClick={() => fetchDesktopData()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 transition cursor-pointer"
              title="Actualizar datos desde Neon"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* STICKY / TOP MASTER CATEGORY FILTER BAR ("A LA CABEZA DE TODO") */}
      <section className="rounded-2xl border border-sky-500/30 bg-slate-900/95 p-4 shadow-2xl space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-sky-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-sky-300">
              Las Categorías · Filtro Maestro Superior
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 border border-white/10 text-slate-300">
              Vista actual: <strong className="text-white">{currentScopeLabel}</strong>
            </span>
          </div>
          {(masterLine !== 'ALL' || categoryId !== 'ALL' || debouncedSearch || stockOnly || hasImageOnly || providerFilter !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setMasterLine('ALL');
                setCategoryId('ALL');
                setSearchInput('');
                setDebouncedSearch('');
                setStockOnly(false);
                setHasImageOnly(false);
                setProviderFilter('ALL');
                setPage(1);
              }}
              className="self-start md:self-auto text-xs text-amber-300 hover:text-amber-200 underline cursor-pointer"
            >
              Limpiar filtros y ver los {(summary?.globalTotalProducts || 0).toLocaleString()} productos
            </button>
          )}
        </div>

        {/* Quick Horizontal Category Pills: ALL + 12 Master Lines */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectMasterLine('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              masterLine === 'ALL' && categoryId === 'ALL'
                ? 'bg-sky-600 border-sky-400 text-white shadow-md shadow-sky-900/50'
                : 'bg-slate-800/80 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            🌐 Todas las Categorías ({(summary?.globalTotalProducts || 0).toLocaleString()})
          </button>

          {(data?.masterLines || []).map((line) => {
            const active = masterLine === line.code;
            return (
              <button
                key={line.code}
                type="button"
                onClick={() => handleSelectMasterLine(line.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-950/50'
                    : 'bg-slate-800/65 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {line.shortTitle}{' '}
                <span className={active ? 'text-indigo-100 font-bold' : 'text-slate-400'}>
                  ({line.productCount.toLocaleString()})
                </span>
              </button>
            );
          })}
        </div>

        {/* Granular DB Category Select + Search + Operational Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 pt-1">
          <div className="lg:col-span-4">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
              Subcategoría Exacta ({visibleDbCategories.length} disponibles)
            </label>
            <select
              value={categoryId}
              onChange={(e) => handleSelectDbCategory(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
            >
              <option value="ALL">
                — Todas dentro de la selección ({(masterLine === 'ALL' ? summary?.globalTotalProducts : activeMasterLineObj?.productCount) || 0}) —
              </option>
              {visibleDbCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.count.toLocaleString()} prod.)
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
              Buscar Producto, SKU o Palabra Clave
            </label>
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Ej: S10 FE, ZKTeco, barrera, PS5, Anker..."
                className="w-full rounded-xl bg-slate-950 border border-white/15 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
              Ordenar Por
            </label>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl bg-slate-950 border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
            >
              <option value="stock_desc">Mayor Stock primero</option>
              <option value="price_asc">Menor Precio PVP</option>
              <option value="price_desc">Mayor Precio PVP</option>
              <option value="name_asc">Nombre A–Z</option>
            </select>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-end gap-1.5">
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(e) => {
                  setStockOnly(e.target.checked);
                  setPage(1);
                }}
                className="rounded border-white/20 bg-slate-950 text-sky-500"
              />
              <span>Solo con Stock &gt; 0</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hasImageOnly}
                onChange={(e) => {
                  setHasImageOnly(e.target.checked);
                  setPage(1);
                }}
                className="rounded border-white/20 bg-slate-950 text-sky-500"
              />
              <span>Solo con Fotos</span>
            </label>
          </div>
        </div>

        {/* Optional Admin-Only Provider Filter */}
        {canSeePrivate && showDirectorContrast && data?.providers && (
          <div className="pt-2 border-t border-rose-500/25 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-rose-300 uppercase tracking-wide">
              Filtro Privado Proveedor:
            </span>
            <select
              value={providerFilter}
              onChange={(e) => {
                setProviderFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl bg-rose-950/40 border border-rose-500/40 px-3 py-1.5 text-xs text-white focus:outline-none"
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

      {/* TOP SUMMARY CARDS ("CARTAS DE RESÚMENES ARRIBA") */}
      <section className={`grid grid-cols-1 sm:grid-cols-2 ${canSeePrivate ? 'xl:grid-cols-5' : 'xl:grid-cols-4'} gap-3.5`}>
        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Productos en Vista</span>
            <Package size={16} className="text-sky-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
            {summary ? summary.filteredTotalProducts.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Catálogo total activo:{' '}
            <strong className="text-sky-300">{summary ? summary.globalTotalProducts.toLocaleString() : '—'}</strong>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Categorías &amp; Carpetas</span>
            <FolderOpen size={16} className="text-indigo-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
            {summary ? `${summary.activeCategoriesCount} DB` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Agrupadas en <strong className="text-indigo-300">{summary?.masterLinesCount ?? 12} carpetas</strong> de asesores
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Stock Disponible</span>
            <Sparkles size={16} className="text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-emerald-300">
            {summary ? summary.withStockCount.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Unidades físicas:{' '}
            <strong className="text-white">{summary ? summary.totalStockUnits.toLocaleString() : '—'} u.</strong>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Valor Inventario PVP &amp; Fotos</span>
            <TrendingUp size={16} className="text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-amber-300">
            {summary ? money(summary.totalPvpInventoryValue) : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Con fotografía limpia:{' '}
            <strong className="text-white">{summary ? summary.withImagesCount.toLocaleString() : '—'}</strong> productos
          </div>
        </div>

        {canSeePrivate && (
          <div className="rounded-2xl border border-rose-500/35 bg-gradient-to-br from-rose-950/50 to-slate-900 p-4 shadow-lg">
            <div className="flex items-center justify-between text-xs text-rose-300 font-semibold">
              <span>Dirección · Margen &amp; Prov.</span>
              <ShieldCheck size={16} className="text-rose-400" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-white">
              {summary?.avgMarginPct !== undefined ? `${summary.avgMarginPct}%` : '—'}
            </div>
            <div className="mt-1 text-xs text-rose-200/80">
              Proveedores: <strong>{summary?.providersCount ?? '—'}</strong> · Costo inv:{' '}
              <strong>{money(summary?.totalCostInventoryValue)}</strong>
            </div>
          </div>
        )}
      </section>

      {/* Active Category Policy & Advisor Strip (when filtered to a line or category) */}
      {(activeMasterLineObj || activeDbCategoryObj) && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/35 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
              <UserCheck size={14} />
              <span>
                Especialista Asignado:{' '}
                <strong className="text-white">
                  {activeDbCategoryObj?.advisor || activeMasterLineObj?.advisor}
                </strong>{' '}
                ({activeDbCategoryObj?.contact || activeMasterLineObj?.contact})
              </span>
            </div>
            <p className="text-xs text-slate-300">
              {activeMasterLineObj?.conditions ||
                'Consulta condiciones de entrega e instalación con Coordinación antes de cerrar.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleDownloadExport('xlsx')}
            className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white cursor-pointer"
          >
            <FileSpreadsheet size={14} />
            <span>Excel de esta Categoría</span>
          </button>
        </div>
      )}

      {/* DESKTOP WORKSPACE NAVIGATION TABS */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'drive' as DesktopTab, label: 'Carpetas por Categoría (Drive)', icon: FolderOpen },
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
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  isAct
                    ? 'bg-sky-600 border-sky-400 text-white shadow-lg shadow-sky-950/50'
                    : 'bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab !== 'drive' && data?.pagination && (
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span>
              Mostrando <strong>{products.length}</strong> de{' '}
              <strong>{data.pagination.totalFiltered.toLocaleString()}</strong> (Pág. {data.pagination.page}/
              {data.pagination.totalPages})
            </span>
            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-lg bg-slate-900 border border-white/15 px-2 py-1 text-xs text-white"
            >
              <option value={30}>30 / pág</option>
              <option value={60}>60 / pág</option>
              <option value={120}>120 / pág</option>
              <option value={250}>250 / pág</option>
            </select>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200">
          Error cargando escritorio: {errorMsg}
        </div>
      )}

      {/* TAB 1: DRIVE FOLDERS VIEW */}
      {activeTab === 'drive' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {(data?.masterLines || []).map((line) => {
              const subCats = (data?.categories || []).filter((c) => c.masterLineCode === line.code);
              const isSelected = masterLine === line.code;
              return (
                <div
                  key={line.code}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition ${
                    isSelected
                      ? 'border-sky-400 bg-slate-900 shadow-xl shadow-sky-950/40'
                      : 'border-white/10 bg-slate-900/80 hover:border-white/25'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
                          <FolderOpen size={20} />
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{line.title}</h3>
                          <p className="text-xs text-sky-300">
                            👤 {line.advisor} · {line.contact}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 text-xs font-bold text-emerald-300">
                        {line.productCount.toLocaleString()} prod.
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">{line.conditions}</p>

                    {subCats.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {subCats.slice(0, 6).map((sc) => (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => {
                              handleSelectDbCategory(sc.id);
                              setActiveTab('precios');
                            }}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800/90 hover:bg-sky-700/60 border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                          >
                            {sc.name} ({sc.count})
                          </button>
                        ))}
                        {subCats.length > 6 && (
                          <span className="text-[11px] text-slate-500 px-1">+{subCats.length - 6} más</span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleOpenFolder(line.code, 'precios')}
                      className="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-sky-600 text-xs font-semibold text-white transition cursor-pointer text-center"
                    >
                      Precios
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenFolder(line.code, 'fichas')}
                      className="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-xs font-semibold text-white transition cursor-pointer text-center"
                    >
                      Fichas
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenFolder(line.code, 'imagenes')}
                      className="px-2.5 py-2 rounded-lg bg-slate-800 hover:bg-amber-600 text-xs font-semibold text-white transition cursor-pointer text-center"
                    >
                      Imágenes
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadExport('xlsx', line.code, 'ALL')}
                      className="px-2.5 py-2 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-xs font-semibold text-white transition cursor-pointer text-center"
                    >
                      Excel .xlsx
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PRICE TABLE */}
      {activeTab === 'precios' && (
        <div className="rounded-2xl border border-white/10 bg-slate-900/90 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/90 border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">Foto</th>
                  <th className="py-3 px-3">SKU</th>
                  <th className="py-3 px-3">Producto &amp; Resumen Técnico</th>
                  <th className="py-3 px-3">Categoría DB</th>
                  <th className="py-3 px-3 text-right">PVP ($)</th>
                  <th className="py-3 px-3 text-center">Stock</th>
                  {canSeePrivate && showDirectorContrast && (
                    <>
                      <th className="py-3 px-3 text-rose-300">Proveedor</th>
                      <th className="py-3 px-3 text-right text-rose-300">Costo</th>
                      <th className="py-3 px-3 text-right text-rose-300">Margen</th>
                    </>
                  )}
                  <th className="py-3 px-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {loading && products.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-slate-400">
                      Cargando productos desde Neon...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-slate-400">
                      No hay productos que coincidan con estos filtros.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.03] transition">
                      <td className="py-2.5 px-3 w-14">
                        <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center p-1 overflow-hidden">
                          {p.primaryImage ? (
                            <img src={p.primaryImage} alt={p.name} className="max-w-full max-h-full object-contain" loading="lazy" />
                          ) : (
                            <span className="text-[10px] text-slate-400">N/A</span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-xs text-sky-300 whitespace-nowrap">{p.sku || '—'}</td>
                      <td className="py-2.5 px-3 max-w-md">
                        <div className="font-semibold text-white leading-snug">{p.name}</div>
                        {p.specsClean && (
                          <div className="text-xs text-slate-400 line-clamp-2 mt-0.5">{p.specsClean}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-slate-800 border border-white/10 text-xs text-slate-200">
                          {p.categoryName}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-emerald-300 whitespace-nowrap">
                        {money(p.price)}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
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
                          <td className="py-2.5 px-3 text-xs text-rose-200">{p.provider || '—'}</td>
                          <td className="py-2.5 px-3 text-right text-xs text-rose-200 whitespace-nowrap">
                            {p.costPrice ? money(p.costPrice) : '—'}
                          </td>
                          <td className="py-2.5 px-3 text-right text-xs whitespace-nowrap">
                            {p.marginUsd !== null && p.marginUsd !== undefined ? (
                              <span className={p.marginUsd >= 0 ? 'text-emerald-300 font-semibold' : 'text-rose-400 font-semibold'}>
                                {money(p.marginUsd)} ({p.marginPct}%)
                              </span>
                            ) : (
                              '—'
                            )}
                          </td>
                        </>
                      )}
                      <td className="py-2.5 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {onAddToQuote && (
                            <button
                              type="button"
                              onClick={() => onAddToQuote(p)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-500/20 hover:bg-orange-500/35 border border-orange-400/50 text-xs font-semibold text-orange-200 cursor-pointer"
                              title="Añadir al Cotizador Pro"
                            >
                              <ShoppingCart size={12} />
                              <span>Cotizar</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(p)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-sky-600 text-xs font-medium text-white cursor-pointer"
                          >
                            Ficha
                          </button>
                          <button
                            type="button"
                            onClick={() => copyText(buildWhatsappCopy(p), p.id, 'Copy WhatsApp')}
                            className="p-1.5 rounded-lg bg-emerald-700/70 hover:bg-emerald-600 text-white cursor-pointer"
                            title="Copiar mensaje comercial WhatsApp"
                          >
                            {copiedId === p.id ? <Check size={14} /> : <Share2 size={14} />}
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
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-white/10 bg-slate-900/90 overflow-hidden flex flex-col shadow-lg"
            >
              <div className="h-44 bg-white flex items-center justify-center p-3 relative">
                {p.primaryImage ? (
                  <img src={p.primaryImage} alt={p.name} className="max-h-full max-w-full object-contain" loading="lazy" />
                ) : (
                  <span className="text-xs text-slate-400">Sin imagen disponible</span>
                )}
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold">
                  {p.categoryName}
                </span>
                <span
                  className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    p.stock > 0 ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  Stock: {p.stock}
                </span>
              </div>
              <div className="p-4 flex flex-col flex-1 gap-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono text-sky-300">SKU: {p.sku || 'N/A'}</span>
                  <span>👤 {p.advisor.split('(')[0].trim()}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{p.name}</h3>
                <div className="text-xl font-extrabold text-emerald-300">{money(p.price)}</div>
                <p className="text-xs text-slate-300 leading-relaxed flex-1">
                  {p.specsClean || 'Solicitar ficha extendida o compatibilidad con Coordinación.'}
                </p>
                {canSeePrivate && showDirectorContrast && (
                  <div className="rounded-lg bg-rose-950/50 border border-rose-500/30 px-2.5 py-1.5 text-[11px] text-rose-200 flex justify-between">
                    <span>Prov: {p.provider || '—'}</span>
                    <span>
                      Costo: {p.costPrice ? money(p.costPrice) : '—'} | Margen: {p.marginPct ?? '—'}%
                    </span>
                  </div>
                )}
                <div className={`grid ${onAddToQuote ? 'grid-cols-3' : 'grid-cols-2'} gap-2 pt-2 border-t border-white/10`}>
                  <button
                    type="button"
                    onClick={() => copyText(buildWhatsappCopy(p), `wa-${p.id}`, 'Propuesta WhatsApp')}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                  >
                    {copiedId === `wa-${p.id}` ? <Check size={14} /> : <Copy size={14} />}
                    <span>WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(p)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-800 hover:bg-sky-600 text-xs font-semibold text-white cursor-pointer"
                  >
                    <FileText size={14} />
                    <span>Ficha</span>
                  </button>
                  {onAddToQuote && (
                    <button
                      type="button"
                      onClick={() => onAddToQuote(p)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-orange-500/20 hover:bg-orange-500/35 border border-orange-400/50 text-xs font-semibold text-orange-200 cursor-pointer"
                    >
                      <ShoppingCart size={14} />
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
        <div className="space-y-4">
          {productsWithImages.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-10 text-center text-sm text-slate-400">
              No hay productos con imagen limpia en esta página. Prueba quitar filtros o cambiar de página.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3.5">
              {productsWithImages.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-white/10 bg-slate-900 overflow-hidden flex flex-col shadow"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(p)}
                    className="h-40 bg-white flex items-center justify-center p-2 cursor-pointer"
                  >
                    <img
                      src={p.primaryImage || ''}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </button>
                  <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-white line-clamp-2">{p.name}</div>
                      <div className="text-[11px] text-emerald-300 font-bold mt-0.5">{money(p.price)}</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyText(p.primaryImage || '', `img-${p.id}`, 'URL de imagen')}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-sky-600 text-[11px] font-medium text-slate-200 hover:text-white cursor-pointer"
                      >
                        {copiedId === `img-${p.id}` ? 'Copiado ✓' : 'Copiar URL'}
                      </button>
                      {p.primaryImage && (
                        <a
                          href={p.primaryImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="Abrir foto original"
                        >
                          <ExternalLink size={13} />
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

      {/* Pagination Bar */}
      {activeTab !== 'drive' && data?.pagination && data.pagination.totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
          >
            ← Anterior
          </button>
          <span className="text-xs text-slate-300 px-3">
            Página <strong>{page}</strong> de <strong>{data.pagination.totalPages}</strong> (
            {data.pagination.totalFiltered.toLocaleString()} resultados)
          </span>
          <button
            type="button"
            disabled={page >= data.pagination.totalPages}
            onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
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
                      className="w-40 h-40 shrink-0 rounded-xl bg-white p-2 flex items-center justify-center border border-white/15"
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
                  <div className="font-semibold text-indigo-300 mt-0.5">{selectedProduct.advisor.split('(')[0].trim()}</div>
                </div>
              </div>

              {canSeePrivate && showDirectorContrast && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 p-3.5 text-xs space-y-1">
                  <div className="font-bold text-rose-300 uppercase">Datos Privados de Dirección</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-rose-100">
                    <div>Proveedor: <strong>{selectedProduct.provider || '—'}</strong></div>
                    <div>Costo Ref: <strong>{selectedProduct.costPrice ? money(selectedProduct.costPrice) : '—'}</strong></div>
                    <div>Margen $: <strong>{selectedProduct.marginUsd !== null && selectedProduct.marginUsd !== undefined ? money(selectedProduct.marginUsd) : '—'}</strong></div>
                    <div>Margen %: <strong>{selectedProduct.marginPct ?? '—'}%</strong></div>
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-slate-950/70 border border-white/10 p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-slate-300 uppercase">Especificaciones Técnicas</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedProduct.specsClean || 'No hay especificaciones extensas registradas en BD.'}
                </p>
              </div>

              <div className="rounded-xl bg-indigo-950/35 border border-indigo-500/25 p-3 text-xs text-indigo-200">
                <strong>Condición de la Línea:</strong> {selectedProduct.conditions}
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
                <button
                  type="button"
                  onClick={() => copyText(buildWhatsappCopy(selectedProduct), 'modal-wa', 'Copy WhatsApp')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white cursor-pointer"
                >
                  <Copy size={14} />
                  <span>Copiar Propuesta WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
