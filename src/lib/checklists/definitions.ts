export interface ChecklistItemDef {
    id: string;
    phase: string;
    title: string;
    hint: string;
    critical?: boolean;
}

export interface RouteGuide {
    id: string;
    label: string;
    summary: string;
    color: string;
}

export const SALES_ROUTES: RouteGuide[] = [
    {
        id: "local_bajo",
        label: "Local < $100",
        summary: "Contraentrega Quito validada. Prueba encendido/cargador + tarifa exacta courier antes de despachar.",
        color: "emerald",
    },
    {
        id: "prov_alto",
        label: ">$100 o Provincia",
        summary: "Piso 7: mín. $20 reserva/gestión (o Regla 13%/6%/5% / O.C. en Hogar). Video de puntos si es provincia.",
        color: "sky",
    },
    {
        id: "b2b_barreras",
        label: "B2B / Barreras",
        summary: "2 preguntas filtro (carril, brazo, flujo, TAG/LPR), nunca sin fotocelda, recomendar Placa+Rostro y 2 opciones PDF.",
        color: "amber",
    },
    {
        id: "visita_tec",
        label: "Visita Técnica",
        summary: "Levantar 5 datos (Maps, Nombre, Tel, Caso, Día/Hora). Fuera de Quito: $75 viáticos con Informe de Ingeniería.",
        color: "violet",
    },
    {
        id: "post_reporte",
        label: "Post-Reporte",
        summary: "Confirmar entrega oportuna del reporte técnico, validar que el cliente lo vio y conversar el siguiente paso.",
        color: "rose",
    },
];

// Compact yet hyper-complete Sales Attention Checklist (used in CRM chat widget + /checklist)
export const SALES_ATTENTION_CHECKLIST: ChecklistItemDef[] = [
    // Fase 1: Apertura & Diagnóstico
    {
        id: "s1_velocidad",
        phase: "1. Apertura",
        title: "Saludo <=5 min con tono natural, sereno y concentrado",
        hint: "Sin frases robóticas. Si está 'En línea', responder en <60 s.",
        critical: true,
    },
    {
        id: "s2_filtro",
        phase: "1. Apertura",
        title: "Clasifiqué lead: Venta vs. Técnico Afiliado vs. Empleo",
        hint: "No enviar proformas a postulantes ni flyers de empleo a clientes.",
    },
    {
        id: "s3_diagnostico",
        phase: "1. Apertura",
        title: "Pausa 3 seg + mín. 2 preguntas filtro (rango/uso/carril)",
        hint: "No soltar precio frío en B2B. Aclarar rangos (ej. Anker $105 vs $380+).",
        critical: true,
    },
    {
        id: "s4_no_pero",
        phase: "1. Apertura",
        title: "Evité decir 'PERO' y usé 6 timbradas si llamé en frío",
        hint: "Valida primero y redirige. Si no contesta: WhatsApp corto '¿le puedo llamar?'.",
    },
    // Fase 2: Valor & Respaldo
    {
        id: "s5_audio_texto",
        phase: "2. Valor",
        title: "Envié audio corto (<=45 s) + respaldo limpio en texto",
        hint: "Sí o sí audio breve Y viñetas claras, sin amontonar todo el audio en texto.",
        critical: true,
    },
    {
        id: "s6_stock",
        phase: "2. Valor",
        title: "Validé stock con Supervisión o Coordinación",
        hint: "Antes de prometer disponibilidad o fecha de entrega.",
        critical: true,
    },
    {
        id: "s7_piso7",
        phase: "2. Valor",
        title: "Sostuve Piso 7 (garantía, oficina, regla $20 / 13-6-5%)",
        hint: "Sin regalar instalación ni envío en tickets bajos. Pedir proforma competencia si compara.",
    },
    {
        id: "s8_seguridad",
        phase: "2. Valor",
        title: "Criterios técnicos: fotocelda anti-cierre / Placa+Rostro",
        hint: "En provincia pedir video de puntos antes de cotizar definitivo.",
    },
    // Fase 3: Proforma, Datos & Visita
    {
        id: "s9_proforma",
        phase: "3. Datos y PDF",
        title: "Proforma limpia (2–3 opciones) e informé cualquier error",
        hint: "Revisar #VALUE!/sumas y reportar de inmediato a Supervisión/Coordinación.",
        critical: true,
    },
    {
        id: "s10_ficha_sri",
        phase: "3. Datos y PDF",
        title: "Capturé datos (Nombre, CI/RUC, Correo, Ciudad, Sector)",
        hint: "Durante la charla; si faltan, pedirlos directo para afiliarlo a ATOMIC y dar mejor precio.",
        critical: true,
    },
    {
        id: "s11_visita5",
        phase: "3. Datos y PDF",
        title: "Si aplica visita: 5 datos completos (Maps, Tel, Hora, etc.)",
        hint: "Fuera de Quito aclarar $75 viáticos con Informe Técnico.",
    },
    {
        id: "s12_logistica",
        phase: "3. Datos y PDF",
        title: "Regla logística (abono provincia / QA encendido local)",
        hint: "Prohibido contraentrega a provincia sin reserva; fijar tarifa exacta de envío.",
    },
    // Fase 4: Post-Reporte, CRM & Cierre
    {
        id: "s13_reporte_tec",
        phase: "4. Cierre y CRM",
        title: "Reporte técnico enviado, visto por cliente y conversado",
        hint: "Validar que lo revisó y acordar el siguiente paso concreto.",
        critical: true,
    },
    {
        id: "s14_ficha_crm",
        phase: "4. Cierre y CRM",
        title: "Llené Ficha del Cliente en CRM + fecha próximo toque",
        hint: "Auto-guardada en el botón 'Ficha'. Programar 24h / 72h / 7d.",
        critical: true,
    },
    {
        id: "s15_plantillas",
        phase: "4. Cierre y CRM",
        title: "Si recontacté lunes/frío: usé plantilla según segmento",
        hint: "Cuidar calidad GREEN (no mezclar branding B2B con consolas).",
    },
];

// Standalone Technician Ecosystem Checklist (/checklist-tecnicos)
export const TECH_ECOSYSTEM_CHECKLIST: ChecklistItemDef[] = [
    {
        id: "t1_registro",
        phase: "1. Admisión",
        title: "Completé mi Ficha y Evaluación oficial (/tecnicos/evaluacion)",
        hint: "Datos, zona, herramientas, movilidad, fotos reales y mini-examen técnico.",
        critical: true,
    },
    {
        id: "t2_ruc",
        phase: "1. Admisión",
        title: "Confirmé comprobante SRI (RUC Factura / RIMPE Nota de Venta)",
        hint: "Sin RUC/RIMPE queda en Tier C (apoyo con factura externa).",
        critical: true,
    },
    {
        id: "t3_nobypass",
        phase: "1. Admisión",
        title: "Acepté cláusula No-Bypassing (12 meses) y protocolo ético",
        hint: "Prohibido dejar tarjeta personal o cotizar por fuera a clientes referidos por ATOMIC.",
        critical: true,
    },
    {
        id: "t4_orden5",
        phase: "2. Antes de Salir",
        title: "Recibí la orden con los 5 datos obligatorios y horario",
        hint: "Pin Maps, nombre, teléfono, caso breve y hora confirmada. No salir a ciegas.",
    },
    {
        id: "t5_herramientas",
        phase: "2. Antes de Salir",
        title: "Verifiqué herramienta completa, EPP y equipo de medición",
        hint: "Taladro percutor, escalera, multímetro, ponchadora, cinta y presentación profesional.",
    },
    {
        id: "t6_puntualidad",
        phase: "2. Antes de Salir",
        title: "Confirmé llegada / puntualidad a Coordinación antes del sitio",
        hint: "Avisar 30 min antes ante cualquier imprevisto de tráfico o clima.",
    },
    {
        id: "t7_foto7",
        phase: "3. En Campo (SOP-TEC-001)",
        title: "Foto 7: Fotografíe daños preexistentes ANTES de intervenir",
        hint: "Muros rotos, tapas dañadas, humedad o cables sueltos previos (blindaje legal).",
        critical: true,
    },
    {
        id: "t8_fotos_1_6",
        phase: "3. En Campo (SOP-TEC-001)",
        title: "Fotos 1–6: Fachada, acometida 110/220V, red, ductos y puntos",
        hint: "Planos claros y sin contraluces que permitan cotizar sin adivinar.",
    },
    {
        id: "t9_foto8",
        phase: "3. En Campo (SOP-TEC-001)",
        title: "Foto 8: Selfie/evidencia de presencia en sitio + pin GPS real",
        hint: "Respalda asistencia efectiva en la ubicación indicada.",
    },
    {
        id: "t10_video",
        phase: "3. En Campo (SOP-TEC-001)",
        title: "Video hablado (60–120 s) recorriendo puntos y restricciones",
        hint: "Explicar metros de cable, base civil, energía, internet y marca/falla existente.",
        critical: true,
    },
    {
        id: "t11_acta",
        phase: "4. Cierre y Pago",
        title: "Acta llenada con nombre, cargo y firma/visto de quien recibió",
        hint: "Dejar claro qué se revisó y que la proforma la emite únicamente ATOMIC.",
        critical: true,
    },
    {
        id: "t12_sla2h",
        phase: "4. Cierre y Pago",
        title: "Envié TODA la evidencia (8 fotos + video + GPS + Acta) en <=2h",
        hint: "Condición obligatoria para liberar el pago de la visita técnica.",
        critical: true,
    },
    {
        id: "t13_factura_gastos",
        phase: "5. SRI y Garantía",
        title: "Facturas de materiales/movilización emitidas con RUC el mismo día",
        hint: "Cero reembolsos con tickets a Consumidor Final ni recibos sin respaldo.",
    },
    {
        id: "t14_garantia",
        phase: "5. SRI y Garantía",
        title: "Garantía escrita de mano de obra activa (mín. 3 meses)",
        hint: "Cualquier defecto de instalación propia se corrige sin costo adicional.",
        critical: true,
    },
];

export const TECH_SPECIALTIES = [
    "CCTV / Cámaras IP & Wi-Fi",
    "Barreras Vehiculares / Motores",
    "Videoporteros / Multiporteros IP",
    "Biométricos / Control de Acceso",
    "Electricidad / Controles / Tableros",
    "Redes / Cableado Estructurado / Fibra",
    "Automatización / PLC",
    "Energía Solar / Respaldo UPS",
    "Albañilería / Obra Civil / Acabados",
];

export interface TechMiniExamQ {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    points: number;
    explanation: string;
}

export const TECH_MINI_EXAM: TechMiniExamQ[] = [
    {
        id: "tq1",
        question: "Al llegar a un sitio ves un muro fisurado y una tapa eléctrica rota antes de tocar nada. ¿Qué exige el SOP-TEC-001?",
        options: [
            "Tomar la Foto 7 de daños preexistentes ANTES de intervenir y dejarlo registrado en el Acta.",
            "Ignorarlo para no incomodar al cliente y empezar a taladrar.",
            "Mencionarlo verbalmente al día siguiente si alguien pregunta.",
        ],
        correctIndex: 0,
        points: 5,
        explanation: "La Foto 7 blinda legalmente tanto al técnico como a ATOMIC ante reclamos injustos de daños previos.",
    },
    {
        id: "tq2",
        question: "En una barrera vehicular de conjunto residencial, ¿qué elemento de seguridad física NO puede faltar nunca en la instalación?",
        options: [
            "Fotocelda anti-cierre (seguridad para vehículos y peatones).",
            "Un pulsador manual sin resorte ni protección.",
            "Dejar la base sin pernos de anclaje ni drenaje.",
        ],
        correctIndex: 0,
        points: 5,
        explanation: "Nunca se instala ni cotiza una barrera vehicular sin fotocelda anti-cierre.",
    },
    {
        id: "tq3",
        question: "El cliente en sitio te pide tu número privado y te dice: 'páseme el precio por fuera para ahorrarnos lo de la empresa'. ¿Qué haces?",
        options: [
            "Indicar amablemente que toda cotización y garantía se canaliza exclusivamente con ATOMIC (cláusula No-Bypassing 12 meses).",
            "Darle tu tarjeta personal y cobrarle menos por tu cuenta.",
            "Aceptar el trabajo por fuera solo si te paga en efectivo.",
        ],
        correctIndex: 0,
        points: 5,
        explanation: "Incumplir el No-Bypassing implica bloqueo definitivo de la red de técnicos ATOMIC.",
    },
    {
        id: "tq4",
        question: "¿Qué condición activa el pago de una visita técnica afiliada en máximo 2 horas post-visita?",
        options: [
            "Enviar 8 fotos + video hablado (60–120 s) + pin GPS + Acta con nombre/cargo de quien recibió.",
            "Mandar un audio corto diciendo 'sí hay luz y espacio'.",
            "Esperar a que el cliente apruebe la proforma semanas después.",
        ],
        correctIndex: 0,
        points: 5,
        explanation: "Sin evidencia completa enviada en <=2h no se libera el pago de la visita.",
    },
    {
        id: "tq5",
        question: "Compras materiales urgentes para una obra ATOMIC. ¿Qué comprobante sirve para reembolso y respaldo ante el SRI?",
        options: [
            "Factura electrónica o nota de venta autorizada emitida con el RUC correspondiente enviada ese mismo día.",
            "Ticket a 'Consumidor Final' arrugado entregado la siguiente semana.",
            "Un mensaje de WhatsApp indicando cuánto se gastó de palabra.",
        ],
        correctIndex: 0,
        points: 5,
        explanation: "Consumidor Final no sustenta gasto ni crédito tributario ante el SRI.",
    },
];
