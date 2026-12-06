export interface ErpModuleDetail {
  id: string
  categoryTag: string
  name: string
  iconName: string
  /** Tailwind background & border tokens faithful to the 16-tile visual grid */
  tileBg: string
  tileBorder: string
  iconBg: string
  textColor: string
  shortDesc: string
  constructoraUse: string
  fabricablesUse: string
  aiConnection: string
  activationPrice: string
  includedInPlans: string[]
  keyFeatures: string[]
  previewMetrics: { label: string; value: string }[]
  previewRows: { col1: string; col2: string; col3: string; badge: string }[]
}

export interface TicketFlowStep {
  step: string
  title: string
  detail: string
}

export interface TicketCaseStudy {
  sector: 'Constructora / Inmobiliaria' | 'Fabricables / Manufactura'
  scenario: string
  result: string
}

export interface TicketItem {
  slug: string
  group: 'plan' | 'ia' | 'modular'
  badge: string
  title: string
  subtitle: string
  marketAnchor?: string
  setupPrice: string
  monthlyPrice: string
  deliveryTime: string
  featured?: boolean
  accentColor: string
  heroSummary: string
  problemSolved: string
  outsideLayer: string[]
  insideLayer: string[]
  includedModuleIds: string[]
  expandableModuleIds: string[]
  howItWorks: TicketFlowStep[]
  caseStudies: TicketCaseStudy[]
  deliverables: string[]
  whatsappTopic: string
}

export const OFFICIAL_WHATSAPP = '593963226319'

export const ERP_MODULES: ErpModuleDetail[] = [
  {
    id: 'administracion',
    categoryTag: 'PROCESOS',
    name: 'Administración',
    iconName: 'Folder',
    tileBg: 'bg-orange-50/95 hover:bg-orange-50',
    tileBorder: 'border-orange-200/90',
    iconBg: 'bg-orange-500',
    textColor: 'text-orange-900',
    shortDesc: 'Gobierno central de sucursales, roles, permisos granulares (RBAC), parámetros de empresa y aprobaciones.',
    constructoraUse: 'Separa permisos entre Gerencia, Residente de Obra, Compras y Asesores de Sala de Ventas.',
    fabricablesUse: 'Controla qué supervisores pueden aprobar órdenes de producción, descuentos o cambios de costo.',
    aiConnection: 'Define las políticas y márgenes mínimos que el Cotizador IA nunca puede perforar.',
    activationPrice: 'Incluido desde Plan 1 / Pro RBAC +$30/mes',
    includedInPlans: ['plan-tienda-en-linea-pro', 'plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Matriz de roles por cargo y sucursal/obra',
      'Bitácora de auditoría de cambios de precios y anulaciones',
      'Configuración instantánea de tienda pública, logos y parámetros SRI',
      'Reglas de aprobación para descuentos y proformas'
    ],
    previewMetrics: [
      { label: 'Roles Activos', value: '6 Perfiles' },
      { label: 'Obras / Plantas', value: '4 Sedes' },
      { label: 'Margen Piso', value: 'Protegido 18%' }
    ],
    previewRows: [
      { col1: 'Residente Obra Norte', col2: 'Requisiciones & Bodega', col3: 'Sin acceso a Bancos', badge: 'Activo' },
      { col1: 'Asesor Comercial', col2: 'Proformas & Tienda', col3: 'Descuento máx. 5%', badge: 'Activo' },
      { col1: 'Gerencia General', col2: 'Control Total + IA', col3: 'Aprobación final', badge: 'SuperAdmin' }
    ]
  },
  {
    id: 'empleados',
    categoryTag: 'PERSONAL',
    name: 'Empleados',
    iconName: 'User',
    tileBg: 'bg-blue-50/95 hover:bg-blue-50',
    tileBorder: 'border-blue-200/90',
    iconBg: 'bg-blue-600',
    textColor: 'text-blue-950',
    shortDesc: 'Directorio de personal, asesores comerciales, técnicos de campo, comisiones y control de asistencia.',
    constructoraUse: 'Mide qué asesor cerró cada unidad inmobiliaria o contrato y controla cuadrillas asignadas por proyecto.',
    fabricablesUse: 'Registra operarios por línea de fabricación, metas diarias de producción y liquidación de turnos.',
    aiConnection: 'Alimenta al Copiloto Gerencial para detectar desviaciones de costo de mano de obra por proyecto.',
    activationPrice: '+$30 USD / mes',
    includedInPlans: ['plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Fichas de empleados, técnicos y vendedores comisionistas',
      'Asignación de metas y trazabilidad de ventas por asesor',
      'Registro de asistencias, anticipos de nómina y novedades',
      'Exportación directa para cálculo de roles y comisiones'
    ],
    previewMetrics: [
      { label: 'Personal Activo', value: '24 Colaboradores' },
      { label: 'Asesores Ventas', value: '5 Asignados' },
      { label: 'Cierre Mes', value: '$42,800' }
    ],
    previewRows: [
      { col1: 'Carlos Mendoza', col2: 'Asesor Comercial', col3: '14 proformas / 4 cierres', badge: 'Meta 110%' },
      { col1: 'Ing. Diego Vera', col2: 'Residente / Planta', col3: 'Proyecto Torre Norte', badge: 'En sitio' },
      { col1: 'Ana Lucía Ruiz', col2: 'Coordinadora Compras', col3: '18 órdenes validadas', badge: 'Activa' }
    ]
  },
  {
    id: 'inventario',
    categoryTag: 'STOCK',
    name: 'Inventario',
    iconName: 'ShoppingCart',
    tileBg: 'bg-emerald-50/95 hover:bg-emerald-50',
    tileBorder: 'border-emerald-200/90',
    iconBg: 'bg-emerald-600',
    textColor: 'text-emerald-950',
    shortDesc: 'Catálogo maestro de productos, rubros de obra, productos fabricables, costos, PVP y stock mínimo.',
    constructoraUse: 'Administra rubros de construcción, acabados, metros cuadrados, kits de remodelación y materiales.',
    fabricablesUse: 'Controla materia prima (cemento, acero, madera, perfiles) vs. producto terminado fabricado en serie.',
    aiConnection: 'Es el cerebro del Cotizador Técnico IA y del Agente de Tienda para responder precios reales 24/7.',
    activationPrice: 'Base en Plan 1 / Kardex Pro +$45/mes',
    includedInPlans: ['plan-tienda-en-linea-pro', 'plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Sincronización en tiempo real con la Tienda en Línea pública',
      'Listas de precios múltiples (público, constructor, distribuidor)',
      'Alertas automáticas de stock mínimo y reposición',
      'Soporte de códigos de barras, SKU y variaciones de medida'
    ],
    previewMetrics: [
      { label: 'Ítems / Rubros', value: '480 Activos' },
      { label: 'Valor Stock', value: '$68,450' },
      { label: 'Alertas Mínimo', value: '3 Productos' }
    ],
    previewRows: [
      { col1: 'Bloque Estructural 15cm', col2: 'Fabricables · Planta', col3: '4,200 u. · $0.58', badge: 'En Stock' },
      { col1: 'Porcelanato Gris 60x60', col2: 'Acabados · m²', col3: '310 m² · $16.90', badge: 'Tienda Live' },
      { col1: 'Cemento Holcim 50kg', col2: 'Insumo Crítico', col3: '42 sacos · Reponer', badge: 'Alerta Min' }
    ]
  },
  {
    id: 'proveedores',
    categoryTag: 'CONTACTOS',
    name: 'Proveedores',
    iconName: 'Truck',
    tileBg: 'bg-slate-50 hover:bg-slate-100/80',
    tileBorder: 'border-slate-200',
    iconBg: 'bg-slate-800',
    textColor: 'text-slate-900',
    shortDesc: 'Base de ferreterías, importadores, subcontratistas y comparativa histórica de precios de compra.',
    constructoraUse: 'Compara cotizaciones de hormigón, hierro, aluminio y subcontratos eléctricos antes de comprar.',
    fabricablesUse: 'Evalúa proveedores de materia prima por precio, tiempo de entrega y cumplimiento de calidad.',
    aiConnection: 'El Lector IA de Facturas detecta al instante si un proveedor subió el precio frente a su acuerdo base.',
    activationPrice: '+$40 USD / mes (con Compras)',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Directorio con RUC, crédito pactado y contactos directos',
      'Historial de precios pagados por cada insumo',
      'Control de cuentas por pagar y fechas de vencimiento',
      'Ranking de cumplimiento de entregas'
    ],
    previewMetrics: [
      { label: 'Proveedores', value: '38 Homologados' },
      { label: 'Crédito Prom.', value: '30 Días' },
      { label: 'Desviaciones IA', value: '2 Alertas' }
    ],
    previewRows: [
      { col1: 'Acería Andina S.A.', col2: 'Varilla Corrugada', col3: 'Crédito 30d · $0.00 venc.', badge: 'Al Día' },
      { col1: 'Ferretería Industrial', col2: 'Insumos Varios', col3: '+6% variación detectada', badge: 'Revisar IA' },
      { col1: 'Hormigones del Valle', col2: 'Premezclado f’c=210', col3: 'Despacho puntual 98%', badge: 'Preferente' }
    ]
  },
  {
    id: 'hoteleria',
    categoryTag: 'ESTADÍA',
    name: 'Hotelería',
    iconName: 'BedDouble',
    tileBg: 'bg-sky-50/95 hover:bg-sky-50',
    tileBorder: 'border-sky-200/90',
    iconBg: 'bg-sky-500',
    textColor: 'text-sky-950',
    shortDesc: 'Gestión de ocupación de unidades, reservas por calendario, estadías, cabañas, suites o campamentos.',
    constructoraUse: 'Ideal para constructoras con proyectos turísticos, suites Airbnb o administración de unidades entregadas.',
    fabricablesUse: 'Adaptable a reserva de espacios, alquiler de maquinaria/equipos por días o campamentos de obra fuera de ciudad.',
    aiConnection: 'El Agente IA consulta disponibilidad por fechas y cotiza reservas o arriendos en segundos por WhatsApp.',
    activationPrice: 'Activación Especializada +$35/mes',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Calendario visual de disponibilidad y bloqueos por fechas',
      'Check-in / Check-out, cargos extras y facturación directa',
      'Control de mantenimiento y estado de limpieza por unidad',
      'Tarifario dinámico por temporada o duración'
    ],
    previewMetrics: [
      { label: 'Unidades / Slots', value: '18 Activos' },
      { label: 'Ocupación Mes', value: '84%' },
      { label: 'Reservas Web', value: '12 Directas' }
    ],
    previewRows: [
      { col1: 'Suite Vista Mar 302', col2: 'Proyecto Costa', col3: 'Ocupada hasta 14 Dic', badge: 'Check-In' },
      { col1: 'Cabina / Maq. #04', col2: 'Alquiler por días', col3: 'Disponible hoy', badge: 'Libre' },
      { col1: 'Loft Torre B-11', col2: 'Reserva Corporativa', col3: 'Confirmada c/ abono', badge: 'Reservado' }
    ]
  },
  {
    id: 'compras',
    categoryTag: 'EGRESOS',
    name: 'Compras',
    iconName: 'ShoppingBag',
    tileBg: 'bg-purple-50/95 hover:bg-purple-50',
    tileBorder: 'border-purple-200/90',
    iconBg: 'bg-purple-600',
    textColor: 'text-purple-950',
    shortDesc: 'Órdenes de compra, ingreso de facturas de proveedores, retenciones y carga automática a bodega.',
    constructoraUse: 'Controla exactamente cuánto material se compró para cada proyecto sin duplicar planillas.',
    fabricablesUse: 'Registra compras de materia prima, actualiza costo promedio ponderado y calcula el costo real de fabricación.',
    aiConnection: 'Conectado al Lector IA de Facturas: subes la foto/PDF y pre-llena el egreso validando precios.',
    activationPrice: '+$40 USD / mes',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Flujo Requisición → Orden de Compra → Ingreso con Factura',
      'Actualización automática de costos e inventario al aprobar',
      'Control de facturas pendientes de pago (CxP)',
      'Desglose de IVA y retenciones Ecuador'
    ],
    previewMetrics: [
      { label: 'Compras Mes', value: '$14,320' },
      { label: 'Órdenes Abiertas', value: '5 En Curso' },
      { label: 'Ahorro Detectado', value: '$410' }
    ],
    previewRows: [
      { col1: 'OC-0194 · Varilla 12mm', col2: 'Obra Jardines Sur', col3: '$3,450 · Ingresada', badge: 'Recibida' },
      { col1: 'OC-0195 · Motorreductores', col2: 'Planta Fabricación', col3: '$1,890 · En tránsito', badge: 'Pendiente' },
      { col1: 'OC-0196 · Agregados/Arena', col2: 'Bloqueras Línea 2', col3: '$620 · Validada IA', badge: 'Aprobada' }
    ]
  },
  {
    id: 'bodegas',
    categoryTag: 'ALMACÉN',
    name: 'Bodegas',
    iconName: 'Landmark',
    tileBg: 'bg-stone-100 hover:bg-stone-200/60',
    tileBorder: 'border-stone-300/90',
    iconBg: 'bg-stone-700',
    textColor: 'text-stone-900',
    shortDesc: 'Multi-bodega, transferencias entre almacén central y obra, conteos físicos con celular y Kardex.',
    constructoraUse: 'Evita fugas de material: sabes qué salió de bodega central hacia Obra A vs Obra B con firma digital.',
    fabricablesUse: 'Separa Bodega de Materia Prima de Bodega de Producto Terminado listo para despacho.',
    aiConnection: 'Genera alertas predictivas de desabastecimiento antes de que una obra o máquina se pare.',
    activationPrice: '+$45 USD / mes',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Escáner de códigos de barras/QR directo desde cámara del celular',
      'Transferencias internas entre bodega central y frentes de obra',
      'Conteo físico rápido con decimales y ajuste auditado',
      'Kardex valorizado movimiento por movimiento'
    ],
    previewMetrics: [
      { label: 'Bodegas', value: '3 Activas' },
      { label: 'Despachos Hoy', value: '11 Guías' },
      { label: 'Precisión Conteo', value: '99.4%' }
    ],
    previewRows: [
      { col1: 'Bodega Central Matriz', col2: 'Stock Insumos & Equipos', col3: '312 SKUs activos', badge: 'Óptimo' },
      { col1: 'Bodega Obra Manta', col2: 'Traspaso #TR-088', col3: 'Verificado con QR', badge: 'Recibido' },
      { col1: 'Planta Producto Term.', col2: 'Lotes Listos Despacho', col3: '1,850 unidades', badge: 'Listo' }
    ]
  },
  {
    id: 'clientes',
    categoryTag: 'CLIENTES',
    name: 'Clientes',
    iconName: 'Users',
    tileBg: 'bg-zinc-50 hover:bg-zinc-100',
    tileBorder: 'border-zinc-200',
    iconBg: 'bg-slate-700',
    textColor: 'text-slate-900',
    shortDesc: 'CRM completo de prospectos desde la Tienda en Línea, historial de proformas, obras contratadas y cartera.',
    constructoraUse: 'Centraliza compradores de departamentos, clientes de remodelaciones y administradores de edificios.',
    fabricablesUse: 'Clasifica clientes finales, ferreterías mayoristas y distribuidores con cupos y precios diferenciados.',
    aiConnection: 'El Agente IA 24/7 crea la ficha del lead automáticamente con ciudad, presupuesto y fecha de interés.',
    activationPrice: 'Base en Plan 1 / Pro +$30/mes',
    includedInPlans: ['plan-tienda-en-linea-pro', 'plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Captura automática de leads desde web y WhatsApp',
      'Historial unificado: proformas, facturas, entregas y cuotas',
      'Segmentación por ciudad, tipo de proyecto y etapa de cierre',
      'Recordatorios automáticos de seguimiento comercial'
    ],
    previewMetrics: [
      { label: 'Leads Nuevos (Web)', value: '46 este mes' },
      { label: 'En Negociación', value: '14 Activos' },
      { label: 'Tasa Cierre', value: '28%' }
    ],
    previewRows: [
      { col1: 'Constructora Domum', col2: 'Corporativo · Manta', col3: 'Proforma #056 aprobada', badge: 'Cliente' },
      { col1: 'Arq. Valeria León', col2: 'Lead Web · Quito', col3: 'Cotizó 120 m² acabado', badge: 'Calificado IA' },
      { col1: 'Ferretería El Constructor', col2: 'Mayorista · Ambato', col3: 'Pedido recurrente quincenal', badge: 'VIP' }
    ]
  },
  {
    id: 'ventas',
    categoryTag: 'INGRESOS',
    name: 'Ventas',
    iconName: 'Receipt',
    tileBg: 'bg-rose-50/95 hover:bg-rose-50',
    tileBorder: 'border-rose-200/90',
    iconBg: 'bg-rose-600',
    textColor: 'text-rose-950',
    shortDesc: 'Proformas PDF en 1 clic, órdenes de pedido, entregas parciales de obra y Facturación Electrónica SRI nativa.',
    constructoraUse: 'Convierte una proforma de obra o planilla aprobada en factura electrónica SRI y controla abonos/anticipos.',
    fabricablesUse: 'Factura pedidos a medida o ventas en mostrador/POS al instante sin pagar centavos extras por cada XML.',
    aiConnection: 'Recibe las pre-proformas armadas por el Cotizador IA para aprobar y enviar al cliente en segundos.',
    activationPrice: 'Proformas +$35 / SRI +$40/mes',
    includedInPlans: ['plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Generador de Proformas PDF corporativas con IVA 15% y márgenes',
      'Facturación Electrónica SRI directa con firma .p12 (0 costo por factura)',
      'Control de entregas parciales, notas de crédito y anulaciones',
      'Impresión térmica POS y envío automático de RIDE + XML por correo'
    ],
    previewMetrics: [
      { label: 'Facturado Mes', value: '$28,940' },
      { label: 'Proformas Activas', value: '19 Enviadas' },
      { label: 'Autorización SRI', value: '100% En Línea' }
    ],
    previewRows: [
      { col1: 'FAC 001-100-000156', col2: 'Obra Fase 1 · Autorizada', col3: '$4,200.00 · Cobrada', badge: 'SRI OK' },
      { col1: 'PROF-2026-089', col2: 'Remodelación 85 m²', col3: '$6,850.00 · Enviada WA', badge: 'Pendiente' },
      { col1: 'ENT-0412 · Lote Prefab.', col2: 'Entrega parcial 60%', col3: '$1,950.00 por liquidar', badge: 'En Obra' }
    ]
  },
  {
    id: 'consultas',
    categoryTag: 'BÚSQUEDAS',
    name: 'Consultas',
    iconName: 'Search',
    tileBg: 'bg-amber-50/95 hover:bg-amber-50',
    tileBorder: 'border-amber-200/90',
    iconBg: 'bg-amber-500',
    textColor: 'text-amber-950',
    shortDesc: 'Buscador instantáneo multifiltro por RUC, cliente, código de barras, número de documento, obra o fecha.',
    constructoraUse: 'Encuentra en 1 segundo cuánto se gastó en hierro en Octubre o todas las facturas de un edificio.',
    fabricablesUse: 'Rastrea lotes fabricados, garantías entregadas por número de serie o históricos de precios por cliente.',
    aiConnection: 'Sirve como base de consulta rápida para responder preguntas gerenciales en lenguaje natural.',
    activationPrice: 'Incluido en Suite Base',
    includedInPlans: ['plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Búsqueda ultra rápida por código, RUC, placa, serie o nombre',
      'Filtros cruzados por fecha, estado de pago, sucursal y asesor',
      'Vista rápida de comprobantes RIDE y PDFs históricos',
      'Exportación instantánea de resultados a Excel'
    ],
    previewMetrics: [
      { label: 'Velocidad', value: '< 120 ms' },
      { label: 'Registros Index.', value: '12,400+' },
      { label: 'Exportación', value: 'Excel / PDF' }
    ],
    previewRows: [
      { col1: 'Filtro: RUC 17929...', col2: '14 documentos hallados', col3: 'Último: 02 Dic 2026', badge: 'Instantáneo' },
      { col1: 'Filtro: Código Barra', col2: 'SKU-BLQ-15-IND', col3: 'Stock actual: 4,200 u.', badge: 'Match' },
      { col1: 'Filtro: Saldo Vencido', col2: '4 cuotas próximas', col3: 'Total: $2,140.00', badge: 'Alerta' }
    ]
  },
  {
    id: 'reportes',
    categoryTag: 'DATOS',
    name: 'Reportes',
    iconName: 'BarChart3',
    tileBg: 'bg-indigo-50/95 hover:bg-indigo-50',
    tileBorder: 'border-indigo-200/90',
    iconBg: 'bg-indigo-600',
    textColor: 'text-indigo-950',
    shortDesc: 'Tableros gerenciales de ventas, utilidades reales, costos por obra, rotación de stock y anexos.',
    constructoraUse: 'Responde al instante qué proyecto dejó mayor margen real después de restar materiales y jornales.',
    fabricablesUse: 'Muestra costo unitario real de fabricación, mermas, productos más rentables y ventas por canal.',
    aiConnection: 'El Copiloto Gerencial IA lee estos reportes para redactar resúmenes ejecutivos y detectar fugas.',
    activationPrice: 'Incluido desde Plan 2',
    includedInPlans: ['plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Estado de resultados operativo por obra o línea de producto',
      'Reporte de cartera por cobrar y cuentas por pagar por antigüedad',
      'Ranking de rentabilidad de productos y desempeño de asesores',
      'Descarga limpia en Excel y PDF ejecutivo para directorio'
    ],
    previewMetrics: [
      { label: 'Margen Bruto', value: '34.2%' },
      { label: 'Por Cobrar 15d', value: '$8,450' },
      { label: 'Obra Top', value: 'Torre Norte' }
    ],
    previewRows: [
      { col1: 'Utilidad Real Noviembre', col2: 'Ingresos - Costos Directos', col3: '$11,420.00 netos', badge: '+18% vs Oct' },
      { col1: 'Desviación Presupuesto', col2: 'Rubro Acabados Obra B', col3: '+4.1% sobre base', badge: 'Revisado' },
      { col1: 'Top Línea Fabricables', col2: 'Adoquín Peatonal Rojo', col3: 'Margen neto 39%', badge: 'Estrella' }
    ]
  },
  {
    id: 'turnos',
    categoryTag: 'SISTEMA',
    name: 'Gestión de Turnos',
    iconName: 'Ticket',
    tileBg: 'bg-teal-50/95 hover:bg-teal-50',
    tileBorder: 'border-teal-200/90',
    iconBg: 'bg-teal-600',
    textColor: 'text-teal-950',
    shortDesc: 'Turnero digital en vivo, colas de atención, ventanillas/estaciones, reservas y tiempos por asesor.',
    constructoraUse: 'Organiza salas de ventas inmobiliarias, atención de postventa/garantías y recepción de proveedores.',
    fabricablesUse: 'Ordena turnos de despacho de camiones en planta, atención de mostrador ferretero y citas técnicas.',
    aiConnection: 'Notifica por WhatsApp cuando falta poco para el turno del cliente o transportista y mide tiempos muertos.',
    activationPrice: '+$30 USD / mes (con Personal)',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Pantalla de llamados en vivo con ventanillas dinámicas y alerta sonora',
      'Cola ordenada por estación, asesor o muelle de carga',
      'Cronómetro de atención en tiempo real y reservas informativas',
      'Impresión de ticket térmico al instante sin bloqueos'
    ],
    previewMetrics: [
      { label: 'En Espera', value: '4 Clientes' },
      { label: 'Tiempo Prom.', value: '06m 40s' },
      { label: 'Ventanillas', value: '3 Activas' }
    ],
    previewRows: [
      { col1: 'Turno #A-014', col2: 'Despacho Camión Planta', col3: 'Andén 2 · En carga', badge: 'En Curso' },
      { col1: 'Turno #V-008', col2: 'Asesoría Proyecto Sur', col3: 'Sala 1 · Asesor Carlos', badge: 'Atendiendo' },
      { col1: 'Turno #G-003', col2: 'Entrega Planos / Gar.', col3: 'En cola · 3 min', badge: 'Siguiente' }
    ]
  },
  {
    id: 'contabilidad',
    categoryTag: 'FINANZAS',
    name: 'Contabilidad',
    iconName: 'PieChart',
    tileBg: 'bg-slate-100 hover:bg-slate-200/70',
    tileBorder: 'border-slate-300/90',
    iconBg: 'bg-slate-600',
    textColor: 'text-slate-900',
    shortDesc: 'Consolidación contable, anexos transaccionales (ATS), retenciones, IVA y cruce contra facturación.',
    constructoraUse: 'Entrega al contador todo cuadrado por centro de costo de cada obra sin perseguir papeles a fin de mes.',
    fabricablesUse: 'Cuadra compras de insumos, ventas SRI y retenciones recibidas listas para declaración mensual.',
    aiConnection: 'Audita inconsistencias entre facturas físicas/digitales y registros antes del cierre tributario.',
    activationPrice: 'Integrado en Suite Financiera',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Resumen mensual de IVA en ventas vs. IVA en compras',
      'Control de comprobantes de retención recibidos y emitidos',
      'Exportación ordenada para estudio contable / ATS',
      'Centros de costo por proyecto o unidad de negocio'
    ],
    previewMetrics: [
      { label: 'IVA Ventas', value: '$4,341' },
      { label: 'Crédito Trib.', value: '$2,148' },
      { label: 'Retenciones', value: '100% Cuadradas' }
    ],
    previewRows: [
      { col1: 'Cierre Tributario Nov', col2: 'Ventas + Compras SRI', col3: 'Listo p/ declaración', badge: 'Cuadrado' },
      { col1: 'Retención 1.75% / 2.75%', col2: '12 comprobantes', col3: '$645.20 a favor', badge: 'Validado' },
      { col1: 'Centro Costo Planta', col2: 'Insumos + Servicios', col3: 'Margen auditado', badge: 'Cerrado' }
    ]
  },
  {
    id: 'bancos',
    categoryTag: 'TESORERÍA',
    name: 'Gestión de Bancos',
    iconName: 'Building2',
    tileBg: 'bg-rose-50/70 hover:bg-rose-50',
    tileBorder: 'border-rose-200',
    iconBg: 'bg-rose-400',
    textColor: 'text-rose-950',
    shortDesc: 'Kárdex bancario, conciliación de transferencias, control de anticipos, cartera vencida y flujo de caja.',
    constructoraUse: 'Controla exactamente qué cuota o anticipo de cada comprador entró a Pichincha/Produbanco y qué falta cobrar.',
    fabricablesUse: 'Vigila crédito otorgado a ferreterías, cheques posfechados y flujo real disponible para comprar materia prima.',
    aiConnection: 'Dispara recordatorios cordiales de cobro por WhatsApp antes del vencimiento de cada cuota.',
    activationPrice: '+$45 USD / mes',
    includedInPlans: ['plan-suite-constructora-ia'],
    keyFeatures: [
      'Cuentas bancarias y cajas chicas con saldo en vivo',
      'Registro de abonos parciales a facturas o planillas de obra',
      'Alertas de cuotas por vencer y cartera vencida',
      'Conciliación rápida de comprobantes de transferencia'
    ],
    previewMetrics: [
      { label: 'Saldo Bancos', value: '$19,840' },
      { label: 'Cobros Hoy', value: '$2,450' },
      { label: 'Cartera Vencida', value: 'Solo 4.2%' }
    ],
    previewRows: [
      { col1: 'Banco Pichincha Cta.', col2: 'Ingreso Anticipo 50%', col3: '+$3,524.75 conciliado', badge: 'Verificado' },
      { col1: 'Cuota #3 Torre Sur', col2: 'Vence en 48 horas', col3: '$1,200 · Aviso WA env.', badge: 'Recordado IA' },
      { col1: 'Pago Proveedor Acero', col2: 'Transferencia #8841', col3: '-$1,450.00 aplicado', badge: 'Egreso OK' }
    ]
  },
  {
    id: 'utilerias',
    categoryTag: 'SOPORTE',
    name: 'Utilerías',
    iconName: 'Wrench',
    tileBg: 'bg-slate-100 hover:bg-slate-200/70',
    tileBorder: 'border-slate-300',
    iconBg: 'bg-slate-500',
    textColor: 'text-slate-900',
    shortDesc: 'Respaldos automáticos en la nube, carga masiva por Excel, mantenimiento de catálogos e integraciones API.',
    constructoraUse: 'Importa miles de rubros o precios desde presupuestos Excel existentes en cuestión de segundos.',
    fabricablesUse: 'Conecta impresoras térmicas, lectores USB/cámara, firma electrónica .p12 y backups diarios.',
    aiConnection: 'Mantiene conectadas de forma segura las llaves API hacia WhatsApp Cloud, SRI y motores IA.',
    activationPrice: 'Incluido en Cloud & Soporte',
    includedInPlans: ['plan-tienda-en-linea-pro', 'plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Importación y actualización masiva de precios vía Excel/CSV',
      'Backups diarios automatizados en infraestructura cloud SSL',
      'Gestión de certificados de firma electrónica .p12 SRI',
      'Monitor de salud, colas de impresión y webhooks'
    ],
    previewMetrics: [
      { label: 'Último Backup', value: 'Hoy 03:00 AM' },
      { label: 'Uptime Cloud', value: '99.95%' },
      { label: 'Certificado SRI', value: 'Vigente 2027' }
    ],
    previewRows: [
      { col1: 'Backup Diario Cifrado', col2: 'Base de Datos + PDFs', col3: 'Copia verificada', badge: 'Seguro' },
      { col1: 'Importador Excel', col2: 'Lista Precios 2027', col3: '340 ítems actualiz.', badge: 'Listo' },
      { col1: 'Impresora Térmica', col2: 'Cola Silenciosa Web', col3: 'Conectada 80mm', badge: 'Online' }
    ]
  },
  {
    id: 'ayudas',
    categoryTag: 'DOCUMENTACIÓN',
    name: 'Ayudas',
    iconName: 'Lightbulb',
    tileBg: 'bg-lime-50/95 hover:bg-lime-50',
    tileBorder: 'border-lime-300/80',
    iconBg: 'bg-lime-500',
    textColor: 'text-lime-950',
    shortDesc: 'Centro de tutoriales en video, manuales paso a paso por rol y canal directo de soporte técnico ATOMIC.',
    constructoraUse: 'Si entra un nuevo residente de obra o vendedor, aprende a usar el sistema en 15 minutos con guías claras.',
    fabricablesUse: 'Soporte directo con el equipo de ingeniería para resolver dudas o sumar mejoras sin frenar la planta.',
    aiConnection: 'Asistente de ayuda interno entrenado con los manuales de tu empresa para responder dudas de operación.',
    activationPrice: 'Incluido en todos los planes',
    includedInPlans: ['plan-tienda-en-linea-pro', 'plan-tienda-gestion-comercial', 'plan-suite-constructora-ia'],
    keyFeatures: [
      'Videotutoriales grabados de capacitación de tu propio sistema',
      'Guías rápidas por cargo (Ventas, Bodega, Tesorería, Admin)',
      'Botón de soporte directo con equipo técnico ATOMIC',
      'Registro de mejoras solicitadas y hoja de ruta'
    ],
    previewMetrics: [
      { label: 'Guías Video', value: '18 Cápsulas' },
      { label: 'Onboarding', value: '< 1 Día' },
      { label: 'Soporte ATOMIC', value: 'Directo' }
    ],
    previewRows: [
      { col1: 'Guía 01 · Tienda en Vivo', col2: 'Cambiar precios en 30s', col3: 'Video 3 min', badge: 'Disponible' },
      { col1: 'Guía 02 · Proformas PDF', col2: 'Enviar cotización WA', col3: 'Video 4 min', badge: 'Disponible' },
      { col1: 'Canal Soporte Prioritario', col2: 'Atención Directa Quito/EC', col3: 'Ticket activo', badge: 'Online' }
    ]
  }
]

export const ECOSISTEMA_TICKETS: TicketItem[] = [
  {
    slug: 'plan-tienda-en-linea-pro',
    group: 'plan',
    badge: 'PLAN 1 · ARRANQUE DIGITAL',
    title: 'Tienda en Línea Pro + Panel Autoadministrable',
    subtitle: 'Tu vitrina de ventas 24/7 con cotizador directo a WhatsApp y control total de precios sin depender de terceros.',
    marketAnchor: '$2,500 USD',
    setupPrice: '$1,000 USD',
    monthlyPrice: '+ $100 USD / mes (Cloud & Soporte)',
    deliveryTime: '7 a 10 días',
    accentColor: 'emerald',
    heroSummary:
      'Ideal para constructoras, inmobiliarias o empresas de fabricables que hoy tienen una web estática (o no tienen) y pierden clientes porque nadie contesta rápido o les cobran por cambiar un precio o foto.',
    problemSolved:
      'Deja de depender de agencias externas para actualizar proyectos, modelos, precios de bloques/materiales o paquetes de remodelación. Cada visitante termina cotizando directo en tu WhatsApp.',
    outsideLayer: [
      'Catálogo web rápido optimizado para anuncios de Instagram, Facebook y Google.',
      'Fichas detalladas de proyectos inmobiliarios, servicios constructivos o líneas de productos fabricados.',
      'Cotizador interactivo donde el cliente elige unidad/servicio y dispara el pedido con detalle a tu WhatsApp.',
      'Certificado SSL, dominio corporativo y carga instantánea en celulares.'
    ],
    insideLayer: [
      'Panel Admin privado: edita precios, fotos, descripciones y disponibilidad en 30 segundos.',
      'Módulo base de Clientes & Leads para registrar quién escribió desde la web.',
      'Respaldo automático en la nube y soporte técnico continuo ATOMIC.',
      'Arquitectura lista para activar Proformas, Bodega o IA después sin rehacer la web.'
    ],
    includedModuleIds: ['administracion', 'inventario', 'clientes', 'utilerias', 'ayudas'],
    expandableModuleIds: ['ventas', 'reportes', 'bodegas', 'bancos', 'empleados'],
    howItWorks: [
      { step: '01', title: 'Levantamiento (Días 1–2)', detail: 'Recibimos tu logo, catálogo de proyectos o productos fabricables, precios y WhatsApp comercial.' },
      { step: '02', title: 'Montaje Dual (Días 3–7)', detail: 'Construimos la tienda pública cara al cliente y conectamos tu panel administrativo por detrás.' },
      { step: '03', title: 'Capacitación y Lanzamiento (Días 8–10)', detail: 'Entregamos sesión grabada para que cambies precios en 30 segundos y salimos en vivo.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Constructora promociona 3 modelos de casas y paquetes de remodelación por m² en Instagram.',
        result: 'Los interesados ven planos, precios actualizados y envían su requerimiento directo al WhatsApp del asesor con un clic.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Fábrica de prefabricados/bloques o mobiliario metálico muestra su catálogo por medidas y resistencias.',
        result: 'Ferreterías y maestros consultan ficha técnica y solicitan lote mayorista sin llamadas largas.'
      }
    ],
    deliverables: [
      'Tienda en Línea / Catálogo de Servicios 100% responsivo',
      'Panel de Administración Privado para edición en vivo',
      'Módulo Base de Clientes & Leads',
      'Cotizador rápido conectado a WhatsApp Business',
      'Hosting Cloud, SSL, backups y capacitación grabada'
    ],
    whatsappTopic: 'PLAN 1 · TIENDA EN LÍNEA PRO ($1,000 + $100/mes)'
  },
  {
    slug: 'plan-tienda-gestion-comercial',
    group: 'plan',
    badge: 'PLAN 2 · MÁS ELEGIDO',
    title: 'Tienda en Línea + Gestión Comercial & Proformas',
    subtitle: 'Convierte las visitas de tu web en proformas PDF profesionales en segundos, con control de asesores y avances de entrega.',
    marketAnchor: '$3,200 USD',
    setupPrice: '$1,250 USD',
    monthlyPrice: '+ $150 USD / mes (Tienda + Módulos)',
    deliveryTime: '7 a 14 días',
    featured: true,
    accentColor: 'cyan',
    heroSummary:
      'El paquete predilecto de constructoras y fabricantes comerciales: une tu vitrina digital con un motor interno de Proformas PDF, control de equipo de ventas, seguimiento de entregas y tablero gerencial.',
    problemSolved:
      'Elimina las cotizaciones lentas en Word/Excel donde cada vendedor pone un precio distinto, se olvidan márgenes o se pierden entregas parciales sin facturar.',
    outsideLayer: [
      'Todo el ecosistema del Plan 1 (Tienda / Catálogo en Línea + Cotizador rápido a WhatsApp).',
      'Experiencia profesional para compradores: reciben proformas PDF con logo, desglose exacto e IVA 15% al instante.',
      'Seguimiento ordenado desde que piden precio hasta que se entrega la obra o el lote.'
    ],
    insideLayer: [
      'Módulo de Proformas y Cotizador PDF con márgenes protegidos.',
      'Control de Asesores y Roles (RBAC): auditoría de quién cotizó y cerró cada negocio.',
      'Módulo de Entregas & Hitos de Obra / Despacho de lotes fabricados.',
      'Tablero Ejecutivo de Ventas, Consultas rápidas y Reportes gerenciales.'
    ],
    includedModuleIds: ['administracion', 'empleados', 'inventario', 'clientes', 'ventas', 'consultas', 'reportes', 'utilerias', 'ayudas'],
    expandableModuleIds: ['bodegas', 'compras', 'proveedores', 'bancos', 'contabilidad', 'turnos'],
    howItWorks: [
      { step: '01', title: 'Configuración de Catálogo y Márgenes', detail: 'Cargamos tus rubros/productos, precios piso y usuarios para cada asesor comercial.' },
      { step: '02', title: 'Activación de Proformas y Entregas', detail: 'Personalizamos tu formato PDF oficial con IVA 15% Ecuador y control de hitos o despachos.' },
      { step: '03', title: 'Operación en Vivo (10–14 días)', detail: 'Tu equipo empieza a cotizar en 1 minuto desde celular o PC mientras Gerencia ve todo en tiempo real.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Equipo de 3 asesores cotizando remodelaciones, acabados y reservas inmobiliarias.',
        result: 'Gerencia ve en su tablero cuántas proformas envió cada asesor, cuáles se aprobaron y qué entregas parciales faltan por cobrar.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Taller o planta de fabricación bajo pedido (estructuras, puertas, bloques, carpintería).',
        result: 'Emiten proforma PDF formal en 45 segundos, aprueban el anticipo del 50% y controlan la fecha de entrega de cada lote.'
      }
    ],
    deliverables: [
      'Todo lo incluido en el Plan 1 (Tienda en Línea + Admin + CRM)',
      'Generador de Proformas PDF Corporativas con cálculo de IVA 15%',
      'Control de Asesores Comerciales y Permisos (RBAC)',
      'Módulo de Entregas, Despachos e Hitos de Obra',
      'Tablero de Reportes Comerciales y Buscador Multicriterio'
    ],
    whatsappTopic: 'PLAN 2 · TIENDA + GESTIÓN COMERCIAL ($1,250 + $150/mes)'
  },
  {
    slug: 'plan-suite-constructora-ia',
    group: 'plan',
    badge: 'PLAN 3 · SUITE TOTAL + IA',
    title: 'Suite Constructora / Fabricante Integral + IA',
    subtitle: 'ERP completo (Bodega, Kardex, Compras, Bancos, SRI nativo) conectado a tu Tienda en Línea y Asistente IA operativo.',
    marketAnchor: '$4,800+ USD',
    setupPrice: '$1,800 USD',
    monthlyPrice: '+ $200 – $250 USD / mes',
    deliveryTime: '10 a 14 días',
    accentColor: 'indigo',
    heroSummary:
      'La arquitectura empresarial completa de ATOMIC Systems: desde que el cliente mira tu Tienda en Línea hasta que compras materia prima, controlas bodega con escáner, emites factura SRI sin costo por comprobante y consultas tu rentabilidad con IA.',
    problemSolved:
      'Resuelve la desconexión total entre ventas, bodega, contabilidad y gerencia: evita fugas de material en obra/planta, facturas perdidas y atrasos en cobranza.',
    outsideLayer: [
      'Tienda en Línea / Catálogo conectado en vivo al stock real de tus bodegas y listas de precios.',
      'Atención profesional apoyada por IA para responder y cotizar rápido.',
      'Emisión inmediata de Facturas Electrónicas SRI (RIDE + XML) al cerrar ventas o planillas.'
    ],
    insideLayer: [
      'Todos los 16 módulos ATOMIC disponibles según tu operación (Bodegas/Kardex, Compras, Proveedores, Bancos, Contabilidad, Turnos).',
      'Facturación Electrónica SRI nativa con tu firma .p12 sin pagar paquetes de terceros por cada factura.',
      'Asistente IA Operativo integrado para analizar reportes Excel/PDF y acelerar cotizaciones.',
      'Conciliación de anticipos, retenciones y cuentas por cobrar/pagar.'
    ],
    includedModuleIds: [
      'administracion', 'empleados', 'inventario', 'proveedores', 'compras', 'bodegas',
      'clientes', 'ventas', 'consultas', 'reportes', 'contabilidad', 'bancos', 'utilerias', 'ayudas', 'turnos', 'hoteleria'
    ],
    expandableModuleIds: [],
    howItWorks: [
      { step: '01', title: 'Mapeo de Flujo Completo (Días 1–3)', detail: 'Definimos bodegas/obras, firma electrónica .p12 SRI, cuentas bancarias y catálogo maestro.' },
      { step: '02', title: 'Despliegue Suite + IA (Días 4–10)', detail: 'Activamos Tienda, ERP modular y módulo de IA en tu instancia privada aislada.' },
      { step: '03', title: 'Capacitación por Áreas (Días 11–14)', detail: 'Entrenamos por separado a Ventas, Bodega/Planta y Administración/Contabilidad para salida en vivo limpia.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Constructora ejecutando 2 o 3 frentes simultáneos con bodega central, múltiples proveedores y pagos por avance.',
        result: 'Control total de materiales despachados a cada obra, facturas ingresadas sin sobreprecios, retenciones al día y flujo bancario en vivo.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Industria o bloquera con compra de insumos, inventario de producto terminado, despachos por turno y facturación SRI.',
        result: 'Saben el costo real de cada lote fabricado, facturan al instante sin costos por XML y tienen alertas automáticas de stock.'
      }
    ],
    deliverables: [
      'Tienda en Línea + Panel Admin + CRM + Proformas PDF',
      'Bodegas Multi-almacén, Escáner Celular y Kardex Valorizado',
      'Compras, Proveedores, Bancos, Cartera y Contabilidad',
      'Facturación Electrónica SRI nativa ilimitada',
      'Asistente IA Operativo conectado a tu catálogo y reportes'
    ],
    whatsappTopic: 'PLAN 3 · SUITE CONSTRUCTORA / FABRICANTE + IA ($1,800 + $200-$250/mes)'
  },
  {
    slug: 'ia-cotizador-tecnico',
    group: 'ia',
    badge: 'IA OPCIÓN A · VELOCIDAD COMERCIAL',
    title: 'Cotizador Técnico IA de Obras, Rubros y Materiales',
    subtitle: 'Convierte audios, fotos de planos rayados y listas desordenadas de WhatsApp en proformas formales en 30 segundos.',
    setupPrice: '+$60/mes (en Suite) ó $1,000 solo',
    monthlyPrice: '+ $150 USD / mes (si se contrata solo)',
    deliveryTime: '7 días',
    featured: true,
    accentColor: 'cyan',
    heroSummary:
      'Motor de Inteligencia Artificial multimodal diseñado para equipos técnicos de constructoras, ferreterías industriales y fabricantes a medida que pierden horas pasando requerimientos manuales a cotizaciones.',
    problemSolved:
      'Cuando un maestro, cliente o arquitecto manda un audio de 2 minutos, una foto de lista escrita a mano o un texto confuso, normalmente toma 40 minutos armar la proforma y para cuando respondes ya compró en otro lado.',
    outsideLayer: [
      'Recibe audios, textos largos, Excel o fotografías de croquis y listas de materiales.',
      'Detecta datos faltantes y sugiere las preguntas exactas (ej. m², espesor, punto 220V, tipo de acabado).',
      'Entrega un borrador de cotización limpio listo para revisar con 1 clic antes de enviar al cliente.'
    ],
    insideLayer: [
      'Cruza la solicitud contra TU lista privada de precios, rubros y rendimientos.',
      'Aplica automáticamente tus márgenes mínimos y cálculo de IVA 15% sin errores aritméticos.',
      'Registra la pre-proforma directo en el módulo de Ventas / Clientes de ATOMIC.'
    ],
    includedModuleIds: ['inventario', 'ventas', 'clientes', 'administracion'],
    expandableModuleIds: ['reportes', 'bodegas', 'bancos'],
    howItWorks: [
      { step: '01', title: 'Ingesta Multimodal', detail: 'Tu asesor reenvía o sube el audio, foto o texto del cliente al panel del Cotizador IA.' },
      { step: '02', title: 'Cruce con Matriz Privada', detail: 'La IA interpreta medidas, cantidades y equivalencias contra tus costos reales y márgenes.' },
      { step: '03', title: 'Pre-Proforma + Alertas', detail: 'En 30 segundos genera el desglose PDF y advierte qué faltó confirmar en obra antes de cerrar.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Cliente envía foto de plano rayado a mano y audio pidiendo remodelación de cocina y 45 m² de piso.',
        result: 'En 30 segundos la IA arma el desglose con tus precios reales y avisa: "Falta confirmar demolición previa y punto 220V".'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Cliente pide cotizar 1,500 adoquines, 80 postes de hormigón y transporte a cantón vecino por nota de voz.',
        result: 'Calcula unidades, peso aproximado/flete y margen protegido al instante para responder primero que la competencia.'
      }
    ],
    deliverables: [
      'Motor Cotizador IA multimodal (Audio, Foto, Texto y Excel)',
      'Carga e indexación de tu matriz privada de precios y rubros',
      'Reglas de protección de márgenes mínimos',
      'Generación automática de borrador PDF listo para enviar'
    ],
    whatsappTopic: 'IA OPCIÓN A · COTIZADOR TÉCNICO IA'
  },
  {
    slug: 'ia-lector-facturas',
    group: 'ia',
    badge: 'IA OPCIÓN B · CERO DIGITACIÓN',
    title: 'Lector IA de Facturas de Proveedores y Planillas',
    subtitle: 'Sube fotos o PDFs de facturas y notas de entrega de obra; la IA extrae cada ítem y alerta sobreprecios al instante.',
    setupPrice: '$1,200 USD',
    monthlyPrice: '+ $180 USD / mes',
    deliveryTime: '7 a 10 días',
    accentColor: 'purple',
    heroSummary:
      'Automatización inteligente para residentes de obra, compras y contabilidad: elimina el error humano y las horas digitando decenas de facturas de ferretería, hierro, cemento e insumos al cierre de semana.',
    problemSolved:
      'Evita digitar línea por línea facturas borrosas o largas, y frena los "aumentos silenciosos" cuando un proveedor cobra más caro de lo pactado en el presupuesto base.',
    outsideLayer: [
      'El residente de obra o jefe de planta solo toma foto o sube el PDF desde el celular o PC.',
      'Procesamiento inmediato sin plantillas rígidas: lee facturas térmicas, PDF SRI o notas de despacho.',
      'Devuelve el cuadro consolidado listo para aprobar.'
    ],
    insideLayer: [
      'Extrae RUC, número de autorización, ítems, cantidades, descuentos, IVA y totales.',
      'Compara cada precio unitario contra tu histórico de Proveedores / Presupuesto Base y marca alertas rojas si subió.',
      'Inyecta los datos hacia Compras, Bodega o exportación limpia a Excel.'
    ],
    includedModuleIds: ['compras', 'proveedores', 'bodegas', 'contabilidad'],
    expandableModuleIds: ['bancos', 'reportes', 'inventario'],
    howItWorks: [
      { step: '01', title: 'Carga de Fotos / PDFs', detail: 'Subes 1 o 20 comprobantes de la semana desde obra o bodega.' },
      { step: '02', title: 'Extracción y Auditoría IA', detail: 'El motor privado valida sumas, RUC y cruza precios contra acuerdos previos.' },
      { step: '03', title: 'Ingreso Limpio a Sistema / Excel', detail: 'Queda listo en Compras, inventario y contabilidad sin digitación manual.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Residente sube 18 fotos de notas de entrega y facturas de ferretería de la semana.',
        result: 'El sistema valida totales, detecta que el quintal de varilla subió +7% frente al acuerdo anterior y entrega el cuadro consolidado en segundos.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Planta recibe facturas semanales de agregados, aditivos, embalaje y fletes.',
        result: 'Actualiza el costo real de producción del mes al centavo y ahorra 12 horas semanales de digitación contable.'
      }
    ],
    deliverables: [
      'Instancia privada de extracción documental IA (PDF y fotos)',
      'Motor de alertas de desviación de precios vs. presupuesto',
      'Integración directa con Compras / Bodega o exportación Excel',
      'Resguardo confidencial bajo entorno aislado de tu empresa'
    ],
    whatsappTopic: 'IA OPCIÓN B · LECTOR IA DE FACTURAS ($1,200 + $180/mes)'
  },
  {
    slug: 'ia-agente-tienda-cuotas',
    group: 'ia',
    badge: 'IA OPCIÓN C · VENTAS & CARTERA 24/7',
    title: 'Agente IA de Tienda, Catálogo y Cobranza de Cuotas',
    subtitle: 'Atiende prospectos por WhatsApp a las 10 PM con precios reales, califica leads y recuerda cuotas antes del vencimiento.',
    setupPrice: '$1,000 USD',
    monthlyPrice: '+ $150 USD / mes',
    deliveryTime: '7 a 10 días',
    accentColor: 'blue',
    heroSummary:
      'Tu vendedor digital y asistente de cartera trabajando 24/7/365: nunca más dejes enfriar un cliente que escribió de noche desde redes sociales ni pierdas liquidez por no recordar cuotas a tiempo.',
    problemSolved:
      'La mayoría de prospectos de Instagram/Facebook escriben fuera de horario de oficina; si contestas al día siguiente ya perdieron interés. Y cobrar cuotas a mano resulta incómodo para los vendedores.',
    outsideLayer: [
      'Atención conversacional natural en WhatsApp 24/7 entrenada con tu Tienda en Línea.',
      'Envía fichas técnicas, ubicaciones, rangos de precios y opciones de entrada/financiamiento al instante.',
      'Agenda llamadas o visitas a obra/planta filtrando curiosos de compradores reales.'
    ],
    insideLayer: [
      'Califica cada prospecto (ciudad, presupuesto, fecha de compra) y lo guarda en tu CRM Clientes.',
      'Conectado a Gestión de Bancos/Cartera: envía recordatorios cordiales antes de cada vencimiento.',
      'Escala la conversación al asesor humano en el momento exacto del cierre.'
    ],
    includedModuleIds: ['clientes', 'inventario', 'bancos', 'ventas'],
    expandableModuleIds: ['reportes', 'turnos', 'administracion'],
    howItWorks: [
      { step: '01', title: 'Conexión a Catálogo y Reglas', detail: 'Entrenamos al agente con tus proyectos/productos reales, preguntas frecuentes y políticas de pago.' },
      { step: '02', title: 'Captura & Calificación 24/7', detail: 'Responde en 2 segundos, entrega información precisa y agenda citas en tu calendario.' },
      { step: '03', title: 'Seguimiento de Cartera', detail: 'Automatiza avisos preventivos 48h antes del vencimiento de cuotas o abonos pendientes.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Inversionista escribe a las 10:30 PM desde pauta de Instagram preguntando por suites y entrada.',
        result: 'El agente envía brochure, rango de precios y financiamiento, valida su presupuesto y deja agendada la cita de las 09:00 AM.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Ferretería nueva pregunta precios por volumen de tubería o bloques un sábado por la tarde.',
        result: 'Recibe la escala mayorista correcta, registra el RUC en el CRM y el lunes a primera hora el vendedor solo confirma despacho.'
      }
    ],
    deliverables: [
      'Agente IA Conversacional conectado a tu Tienda/Catálogo',
      'Flujo de calificación de leads y registro automático en CRM',
      'Automatización de recordatorios de cuotas / cobranza cordial',
      'Panel de monitoreo e historial de conversaciones'
    ],
    whatsappTopic: 'IA OPCIÓN C · AGENTE IA TIENDA & CUOTAS ($1,000 + $150/mes)'
  },
  {
    slug: 'ia-copiloto-gerencial',
    group: 'ia',
    badge: 'IA OPCIÓN D · CONTROL DE GERENCIA',
    title: 'Copiloto Gerencial Privado (Rentabilidad y Desviaciones)',
    subtitle: 'Pregúntale en español directo cuánto dejó cada obra, qué proveedor encareció costos o qué hay por cobrar en 15 días.',
    setupPrice: '$1,500 USD',
    monthlyPrice: '+ $200 USD / mes',
    deliveryTime: '10 a 14 días',
    accentColor: 'amber',
    heroSummary:
      'Inteligencia ejecutiva en caja cerrada para dueños de constructoras e industrias: obtén respuestas financieras reales en 5 segundos sin esperar que contabilidad arme cuadros manuales a fin de mes.',
    problemSolved:
      'Cuando manejas varias obras o líneas de producción al mismo tiempo, es fácil vender bastante pero no saber dónde se fugó la utilidad hasta que ya es demasiado tarde.',
    outsideLayer: [
      'Interfaz privada de consulta para Gerencia en lenguaje natural (como chatear con tu director financiero).',
      'Entrega tablas comparativas, alertas de desviación y resúmenes ejecutivos en segundos.',
      'Accessible de forma segura desde computadora o teléfono.'
    ],
    insideLayer: [
      'Opera mediante puente de solo lectura sobre tu Suite ATOMIC Modular o tus archivos Excel/contables actuales.',
      'Cruza ingresos, egresos, planillas, inventarios y cartera por cobrar por proyecto o planta.',
      'Arquitectura de caja cerrada: tus cifras financieras nunca entrenan modelos públicos.'
    ],
    includedModuleIds: ['reportes', 'contabilidad', 'bancos', 'administracion'],
    expandableModuleIds: ['compras', 'bodegas', 'empleados', 'ventas'],
    howItWorks: [
      { step: '01', title: 'Conexión Segura de Datos', detail: 'Enlazamos en solo lectura tus módulos ATOMIC (o tus Excel/ERP existentes) bajo permisos de Gerencia.' },
      { step: '02', title: 'Definición de KPIs Críticos', detail: 'Configuramos alertas de margen por obra, flujo de caja proyectado y top costos.' },
      { step: '03', title: 'Consultas Instantáneas', detail: 'Gerencia pregunta en lenguaje natural y obtiene cifras auditables en 5 segundos.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Gerencia necesita saber antes de una reunión qué proyecto se pasó en mano de obra y cuánto entra en 15 días.',
        result: 'Pregunta directa al Copiloto y en 5 segundos recibe tabla exacta por obra, desviación porcentual y lista de clientes por cobrar.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Director de planta quiere comparar la rentabilidad real de 3 líneas de fabricación en el último trimestre.',
        result: 'Cruza consumo de materia prima, desperdicio y ventas netas para detectar cuál línea subsidia a cuál.'
      }
    ],
    deliverables: [
      'Copiloto Gerencial Privado en entorno de caja cerrada',
      'Conector de solo lectura a Suite ATOMIC o fuentes Excel/SQL',
      'Tablero de alertas de rentabilidad y desviaciones de presupuesto',
      'Soporte de calibración de métricas gerenciales'
    ],
    whatsappTopic: 'IA OPCIÓN D · COPILOTO GERENCIAL PRIVADO ($1,500 + $200/mes)'
  },
  {
    slug: 'modulos-por-partes',
    group: 'modular',
    badge: 'ARQUITECTURA ESCALABLE POR PARTES',
    title: 'Catálogo Completo de Módulos ATOMIC "Por Partes"',
    subtitle: 'No pagues por módulos que hoy no usas: activa solo las piezas que tu operación necesita ahora y suma el resto cuando crezcas.',
    setupPrice: 'Desde $1,000 (Base)',
    monthlyPrice: '+$30 a +$45 USD / mes por módulo extra',
    deliveryTime: 'Activación en 24–72h',
    accentColor: 'slate',
    heroSummary:
      'A diferencia de los ERPs rígidos o enlatados que cobran fortunas por licencias llenas de botones que nadie usa, ATOMIC Systems nace modular: las 16 piezas ya conviven sobre el mismo núcleo y se encienden bajo demanda.',
    problemSolved:
      'Evita inversiones gigantes iniciales o tener que botar tu página web para cambiar de sistema cuando tu constructora o fábrica crece de 1 proyecto a 5.',
    outsideLayer: [
      'Tu Tienda en Línea / Catálogo nunca se rehace: sigue vendiendo igual mientras enciendes nuevos módulos internos.',
      'Cada área de tu empresa recibe su propia pantalla limpia sin ruido visual.',
      'Flexibilidad para activar o pausar módulos según la carga de tus obras o temporada.'
    ],
    insideLayer: [
      'Catálogo & Matriz de Precios (Incluido en Plan 1) · CRM Leads Pro (+$30/mes).',
      'Proformas PDF (+$35/mes) · Entregas & Avances (+$35/mes) · Empleados & Turnos (+$30/mes).',
      'Compras & Proveedores (+$40/mes) · Facturación Electrónica SRI + POS (+$40/mes).',
      'Bodega, Escáner & Kardex (+$45/mes) · Bancos, Cartera & Retenciones (+$45/mes).'
    ],
    includedModuleIds: [
      'administracion', 'empleados', 'inventario', 'proveedores', 'hoteleria', 'compras', 'bodegas', 'clientes',
      'ventas', 'consultas', 'reportes', 'turnos', 'contabilidad', 'bancos', 'utilerias', 'ayudas'
    ],
    expandableModuleIds: [],
    howItWorks: [
      { step: '01', title: 'Arranca Ligero', detail: 'Inicias con tu Tienda en Línea + Panel Admin (Plan 1) para captar clientes y ordenar tu catálogo.' },
      { step: '02', title: 'Enciende Según Dolor Real', detail: '¿Se desordena bodega? Enciendes Bodega (+$45/mes). ¿Tardan en cotizar? Enciendes Proformas (+$35/mes).' },
      { step: '03', title: 'Suma IA sin Migrar Datos', detail: 'Tus 16 módulos ya guardan historial estructurado listo para conectar cualquiera de las 4 soluciones de IA.' }
    ],
    caseStudies: [
      {
        sector: 'Constructora / Inmobiliaria',
        scenario: 'Arranca con Plan 1 para vender lotes/casas y 2 meses después inicia obra y enciende Bodega + Compras + Bancos.',
        result: 'Cero pérdida de datos y sin pagar desde el día 1 por módulos que aún no necesitaban.'
      },
      {
        sector: 'Fabricables / Manufactura',
        scenario: 'Taller empieza cotizando con Proformas PDF y al aumentar producción activa Escáner de Bodega + Turnos de despacho.',
        result: 'Escalamiento orgánico pagado con las mismas ventas nuevas generadas por la tienda.'
      }
    ],
    deliverables: [
      'Acceso completo al catálogo visual de 16 módulos integrables',
      'Activación progresiva en 24 a 72 horas sin downtime',
      'Capacitación específica por cada módulo encendido',
      'Compatibilidad nativa con SRI Ecuador y agentes IA'
    ],
    whatsappTopic: 'ACTIVACIÓN MODULAR POR PARTES (Desde +$30/mes)'
  }
]

export function getTicketBySlug(slug: string): TicketItem | undefined {
  return ECOSISTEMA_TICKETS.find((t) => t.slug === slug)
}
