import jsPDF from "jspdf";
import { PresentationConfig } from "@/lib/data/presentationsConfig";

export interface PresentationProduct {
  id: string;
  sku: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  categoryName: string;
  subcategoryId: string;
  subcategoryLabel: string;
  provider: string;
  description: string;
  specs: Record<string, any> | null;
}

export interface PresentationSubcategoryStat {
  id: string;
  label: string;
  shortDesc: string;
  icon: string;
  count: number;
  priceMin: number;
  priceMax: number;
  examples: PresentationProduct[];
}

export interface PresentationDetailPayload {
  success: boolean;
  config: PresentationConfig;
  totalCount: number;
  totalFiltered: number;
  page: number;
  limit: number;
  totalPages: number;
  subcategories: PresentationSubcategoryStat[];
  sectionReferences: Record<string, PresentationProduct[]>;
  products: PresentationProduct[];
  pdfItems: PresentationProduct[];
}

let cachedLogoB64: string | null = null;

async function getLogoBase64(): Promise<string | null> {
  if (cachedLogoB64) return cachedLogoB64;
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/icon-192.png");
    if (res.ok) {
      const blob = await res.blob();
      const reader = new FileReader();
      const b64 = await new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      if (b64) {
        cachedLogoB64 = b64;
        return b64;
      }
    }
  } catch {
    // Ignore logo fetch error and render vector fallback
  }
  return null;
}

function renderVectorAtom(doc: jsPDF, x: number, y: number) {
  doc.setFillColor(15, 23, 42);
  doc.circle(x + 9, y + 9, 8, "F");
  doc.setDrawColor(56, 189, 248);
  doc.setLineWidth(0.75);
  doc.ellipse(x + 9, y + 9, 7.2, 3, "S");
  doc.ellipse(x + 9, y + 9, 3, 7.2, "S");
  doc.setFillColor(234, 88, 12);
  doc.circle(x + 9, y + 9, 2.1, "F");
}

function getAccentRgb(accent: PresentationConfig["accentColor"]): [number, number, number] {
  switch (accent) {
    case "rose":
      return [225, 29, 72];
    case "amber":
      return [217, 119, 6];
    case "yellow":
      return [202, 138, 4];
    case "emerald":
      return [5, 150, 105];
    case "indigo":
      return [79, 70, 229];
    case "blue":
      return [37, 99, 235];
    case "violet":
      return [124, 58, 237];
    case "cyan":
    default:
      return [8, 145, 178];
  }
}

export async function generatePresentationPDF(payload: PresentationDetailPayload): Promise<boolean> {
  try {
    const { config: cfg, totalCount, subcategories, sectionReferences, pdfItems, products } = payload;

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth(); // 210
    const pageHeight = doc.internal.pageSize.getHeight(); // 297
    const marginLeft = 14;
    const marginRight = 14;
    const contentWidth = pageWidth - marginLeft - marginRight; // 182
    const [accR, accG, accB] = getAccentRgb(cfg.accentColor);

    const today = new Date().toLocaleDateString("es-EC", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const logoB64 = await getLogoBase64();

    const drawHeader = () => {
      doc.setFillColor(15, 23, 42);
      doc.rect(0, 0, pageWidth, 27, "F");

      doc.setFillColor(accR, accG, accB);
      doc.rect(0, 27, pageWidth, 1.8, "F");

      if (logoB64) {
        try {
          doc.addImage(logoB64, "PNG", marginLeft, 3.5, 19, 19);
        } catch {
          renderVectorAtom(doc, marginLeft, 4.5);
        }
      } else {
        renderVectorAtom(doc, marginLeft, 4.5);
      }

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("ATOMIC SOLUTIONS ECUADOR", marginLeft + 23, 10);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.8);
      doc.setTextColor(226, 232, 240);
      doc.text(`PRESENTACION COMERCIAL OFICIAL · ${cfg.shortTitle.toUpperCase()}`, marginLeft + 23, 15);
      doc.text("RUC: 1723948291001 · Quito, Sector El Labrador · Envios a 24 Provincias", marginLeft + 23, 19.5);
      doc.text("Catalogo Verificado en Tiempo Real · Precios PVP con IVA 15% Incluido", marginLeft + 23, 24);

      doc.setFillColor(accR, accG, accB);
      doc.roundedRect(pageWidth - marginRight - 40, 5.5, 40, 16, 2, 2, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.text("DOSSIER COMERCIAL", pageWidth - marginRight - 20, 10.5, { align: "center" });
      doc.setFontSize(9);
      doc.text(cfg.code, pageWidth - marginRight - 20, 15, { align: "center" });
      doc.setFontSize(6.5);
      doc.text(`${totalCount} REFERENCIAS`, pageWidth - marginRight - 20, 19.2, { align: "center" });
    };

    const ensureSpace = (currentY: number, needed: number): number => {
      if (currentY + needed > pageHeight - 16) {
        doc.addPage();
        return 16;
      }
      return currentY;
    };

    drawHeader();
    let y = 34;

    // 1. HERO SUMMARY CARD
    const pitchLines = doc.splitTextToSize(cfg.heroPitch, contentWidth - 10);
    const heroHeight = 20 + pitchLines.length * 4 + 8;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(marginLeft, y, contentWidth, heroHeight, 2.5, 2.5, "FD");

    doc.setFillColor(accR, accG, accB);
    doc.rect(marginLeft, y, 2.5, heroHeight, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(accR, accG, accB);
    doc.text(cfg.badge.toUpperCase(), marginLeft + 6, y + 6);

    doc.setFontSize(12.5);
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(cfg.title, contentWidth - 12);
    doc.text(titleLines[0] || cfg.title, marginLeft + 6, y + 12.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(51, 65, 85);
    doc.text(pitchLines, marginLeft + 6, y + 18);

    const highlightsY = y + 18 + pitchLines.length * 4 + 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.8);
    doc.setTextColor(71, 85, 105);
    const hlText = cfg.trustHighlights.slice(0, 3).join("   |   ");
    doc.text(doc.splitTextToSize(hlText, contentWidth - 12).slice(0, 1), marginLeft + 6, highlightsY);

    y += heroHeight + 6;

    // 2. EDITORIAL PRESENTATIONS & EMBEDDED REAL REFERENCES
    for (const sec of cfg.sections) {
      y = ensureSpace(y, 34);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(accR, accG, accB);
      doc.text(sec.eyebrow.toUpperCase(), marginLeft, y + 3);
      y += 5;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(15, 23, 42);
      const secTitleLines = doc.splitTextToSize(sec.title, contentWidth);
      doc.text(secTitleLines, marginLeft, y + 3);
      y += secTitleLines.length * 4.8 + 2;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.2);
      doc.setTextColor(51, 65, 85);
      for (const para of sec.paragraphs) {
        const pLines = doc.splitTextToSize(para, contentWidth);
        y = ensureSpace(y, pLines.length * 4.2 + 3);
        doc.text(pLines, marginLeft, y + 2);
        y += pLines.length * 4.1 + 2.5;
      }

      const refs = sectionReferences[sec.id] || [];
      if (refs.length > 0) {
        const refRowH = 7.5;
        const boxH = 7 + refs.slice(0, 4).length * refRowH;
        y = ensureSpace(y, boxH + 4);

        doc.setFillColor(241, 245, 249);
        doc.setDrawColor(203, 213, 225);
        doc.roundedRect(marginLeft, y, contentWidth, boxH, 1.8, 1.8, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.setTextColor(15, 23, 42);
        doc.text("REFERENCIAS REALES CITADAS EN ESTA SECCION:", marginLeft + 3.5, y + 4.8);

        let ry = y + 8.5;
        refs.slice(0, 4).forEach((ref) => {
          doc.setFont("helvetica", "bold");
          doc.setFontSize(7.2);
          doc.setTextColor(accR, accG, accB);
          doc.text(`[${ref.sku}]`, marginLeft + 3.5, ry + 2.5);

          doc.setFont("helvetica", "normal");
          doc.setTextColor(15, 23, 42);
          const nm = doc.splitTextToSize(ref.name, contentWidth - 62)[0] || ref.name;
          doc.text(nm, marginLeft + 36, ry + 2.5);

          doc.setFont("helvetica", "bold");
          doc.setTextColor(15, 23, 42);
          doc.text(`$${ref.price.toFixed(2)}`, pageWidth - marginRight - 4, ry + 2.5, { align: "right" });
          ry += refRowH;
        });

        y += boxH + 5;
      } else {
        y += 3;
      }
    }

    // 3. SPECIAL BLOCK: IMPORTACION CRITERIO DUAL
    if (cfg.importDualGuide) {
      const dg = cfg.importDualGuide;
      y = ensureSpace(y, 58);

      doc.setFillColor(238, 242, 255);
      doc.setDrawColor(165, 180, 252);
      doc.roundedRect(marginLeft, y, contentWidth, 52, 2.5, 2.5, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.2);
      doc.setTextColor(67, 56, 202);
      doc.text(dg.eyebrow, marginLeft + 4, y + 5.5);

      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(dg.title, marginLeft + 4, y + 10.5);

      const halfW = (contentWidth - 12) / 2;
      // Branch 1
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(marginLeft + 4, y + 14, halfW, 34, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(16, 185, 129);
      doc.text(`RAMA 1 · ${dg.branchTechnical.badge.toUpperCase()}`, marginLeft + 6.5, y + 19);
      doc.setTextColor(15, 23, 42);
      doc.text(doc.splitTextToSize(dg.branchTechnical.title, halfW - 5).slice(0, 2), marginLeft + 6.5, y + 23.5);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.6);
      doc.setTextColor(71, 85, 105);
      doc.text(doc.splitTextToSize(dg.branchTechnical.summary, halfW - 5).slice(0, 4), marginLeft + 6.5, y + 31.5);

      // Branch 2
      const b2X = marginLeft + 4 + halfW + 4;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(b2X, y + 14, halfW, 34, 1.5, 1.5, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(217, 119, 6);
      doc.text(`RAMA 2 · ${dg.branchRetail.badge.toUpperCase()}`, b2X + 2.5, y + 19);
      doc.setTextColor(15, 23, 42);
      doc.text(doc.splitTextToSize(dg.branchRetail.title, halfW - 5).slice(0, 2), b2X + 2.5, y + 23.5);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.6);
      doc.setTextColor(71, 85, 105);
      doc.text(doc.splitTextToSize(dg.branchRetail.honestNote, halfW - 5).slice(0, 4), b2X + 2.5, y + 31.5);

      y += 58;
    }

    // 4. SPECIAL BLOCK: DESARROLLO PARTNER MODULAR ERP
    if (cfg.developmentGuide) {
      const dev = cfg.developmentGuide;
      y = ensureSpace(y, 44);

      doc.setFillColor(236, 254, 255);
      doc.setDrawColor(103, 232, 249);
      doc.roundedRect(marginLeft, y, contentWidth, 40, 2.5, 2.5, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.2);
      doc.setTextColor(8, 145, 178);
      doc.text(dev.eyebrow, marginLeft + 4, y + 5.5);

      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(dev.partnerNoteTitle, marginLeft + 4, y + 10.5);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.2);
      doc.setTextColor(51, 65, 85);
      doc.text(doc.splitTextToSize(dev.partnerNoteBody, contentWidth - 8).slice(0, 3), marginLeft + 4, y + 15.5);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.8);
      doc.setTextColor(15, 23, 42);
      const mods = dev.modularCatalog.map((m) => `• ${m}`).join("   ");
      doc.text(doc.splitTextToSize(mods, contentWidth - 8).slice(0, 2), marginLeft + 4, y + 31);

      y += 45;
    }

    // 5. SUBCATEGORIES HORIZONTAL SUMMARY TABLE
    y = ensureSpace(y, 24 + subcategories.length * 7.5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text("SUBCATEGORIAS INCLUIDAS EN ESTA LINEA", marginLeft, y + 4);
    y += 7;

    doc.setFillColor(15, 23, 42);
    doc.rect(marginLeft, y, contentWidth, 7, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.text("SUBCATEGORIA", marginLeft + 3, y + 4.8);
    doc.text("DESCRIPCION", marginLeft + 56, y + 4.8);
    doc.text("REFS", marginLeft + 142, y + 4.8, { align: "right" });
    doc.text("RANGO PVP", pageWidth - marginRight - 3, y + 4.8, { align: "right" });
    y += 7;

    subcategories.forEach((sub, idx) => {
      y = ensureSpace(y, 8);
      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(marginLeft, y, contentWidth, 7, "F");
      }
      doc.setDrawColor(226, 232, 240);
      doc.line(marginLeft, y + 7, pageWidth - marginRight, y + 7);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.2);
      doc.setTextColor(15, 23, 42);
      doc.text(doc.splitTextToSize(sub.label, 48)[0] || sub.label, marginLeft + 3, y + 4.8);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.8);
      doc.setTextColor(71, 85, 105);
      doc.text(doc.splitTextToSize(sub.shortDesc, 72)[0] || sub.shortDesc, marginLeft + 56, y + 4.8);

      doc.setFont("helvetica", "bold");
      doc.setTextColor(accR, accG, accB);
      doc.text(`${sub.count}`, marginLeft + 142, y + 4.8, { align: "right" });

      doc.setTextColor(15, 23, 42);
      const rangeStr = sub.count > 0 ? `$${sub.priceMin.toFixed(2)} - $${sub.priceMax.toFixed(2)}` : "Proximo Lote";
      doc.text(rangeStr, pageWidth - marginRight - 3, y + 4.8, { align: "right" });
      y += 7;
    });

    y += 7;

    // 6. CATALOG TABLE (REAL ITEMS FROM DB)
    const tableSource = pdfItems.length > 0 ? pdfItems : products;
    if (tableSource.length > 0) {
      const drawTableHeader = (curY: number) => {
        doc.setFillColor(15, 23, 42);
        doc.rect(marginLeft, curY, contentWidth, 7.5, "F");
        doc.setTextColor(255, 255, 255);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.text("SKU", marginLeft + 2.5, curY + 5);
        doc.text("PRODUCTO / SOLUCION VERIFICADA", marginLeft + 33, curY + 5);
        doc.text("SUBCATEGORIA", marginLeft + 118, curY + 5);
        doc.text("STOCK", marginLeft + 157, curY + 5, { align: "right" });
        doc.text("PVP (IVA)", pageWidth - marginRight - 2.5, curY + 5, { align: "right" });
        return curY + 7.5;
      };

      y = ensureSpace(y, 24);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(
        `MUESTRA REPRESENTATIVA DEL CATALOGO ACTIVO (${tableSource.length} de ${totalCount} referencias)`,
        marginLeft,
        y + 4
      );
      y += 7;
      y = drawTableHeader(y);

      tableSource.forEach((item, idx) => {
        const rowH = 10.5;
        if (y + rowH > pageHeight - 16) {
          doc.addPage();
          y = 14;
          y = drawTableHeader(y);
        }

        if (idx % 2 === 1) {
          doc.setFillColor(248, 250, 252);
          doc.rect(marginLeft, y, contentWidth, rowH, "F");
        }
        doc.setDrawColor(226, 232, 240);
        doc.line(marginLeft, y + rowH, pageWidth - marginRight, y + rowH);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.6);
        doc.setTextColor(71, 85, 105);
        doc.text((item.sku || "S/N").slice(0, 18), marginLeft + 2.5, y + 5.8);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.2);
        doc.setTextColor(15, 23, 42);
        const nameLines = doc.splitTextToSize(item.name, 81).slice(0, 2);
        doc.text(nameLines, marginLeft + 33, y + 4.3);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.5);
        doc.setTextColor(71, 85, 105);
        const subLine = doc.splitTextToSize(item.subcategoryLabel || item.categoryName, 31).slice(0, 2);
        doc.text(subLine, marginLeft + 118, y + 4.5);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.8);
        doc.setTextColor(item.stock > 0 ? 5 : 217, item.stock > 0 ? 150 : 119, item.stock > 0 ? 105 : 6);
        doc.text(item.stock > 0 ? `${item.stock} u.` : "Pedido", marginLeft + 157, y + 5.8, { align: "right" });

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(accR, accG, accB);
        doc.text(`$${item.price.toFixed(2)}`, pageWidth - marginRight - 2.5, y + 6, { align: "right" });

        y += rowH;
      });
    }

    // 7. COMMERCIAL TERMS & WHATSAPP CONTACT BLOCK
    y += 5;
    y = ensureSpace(y, 46);

    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(marginLeft, y, contentWidth, 17.5, 2, 2, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.4);
    doc.setTextColor(15, 23, 42);
    doc.text("CONDICIONES COMERCIALES ATOMIC SOLUTIONS ECUADOR:", marginLeft + 4, y + 5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.6);
    doc.setTextColor(51, 65, 85);
    doc.text("• Facturacion electronica legal SRI con 15% IVA incluido en los PVP publicados.", marginLeft + 4, y + 9.2);
    doc.text("• Despachos asegurados a todo Ecuador via Servientrega desde nuestra matriz en Quito (Sector El Labrador).", marginLeft + 4, y + 12.6);
    doc.text("• Garantia local respaldada y levantamiento tecnico sin costo para proyectos de seguridad, energia y desarrollo.", marginLeft + 4, y + 16);

    y += 20;

    doc.setFillColor(15, 23, 42);
    doc.roundedRect(marginLeft, y, contentWidth, 23, 2, 2, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.text("CANALES DIRECTOS DE COTIZACION Y ASESORIA ATOMIC", marginLeft + 4, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(226, 232, 240);
    doc.text("• Asesoria Automatizada y Pedidos (Principal): +593 96 322 6319", marginLeft + 4, y + 10.5);
    doc.text("• Asesoramiento Comercial Humano: +593 96 904 3453", marginLeft + 4, y + 14.5);
    doc.text("• Soporte e Ingenieria Tecnica: +593 98 179 7384", marginLeft + 4, y + 18.5);

    const midX = marginLeft + contentWidth / 2 + 4;
    doc.text("• Coordinacion de Proyectos: +593 98 031 9050", midX, y + 10.5);
    doc.text("• Catalogo Web Completo: atomiccotizador.shop/web", midX, y + 14.5);
    doc.text(`• Presentacion Digital: atomiccotizador.shop/presentaciones/${cfg.slug}`, midX, y + 18.5);

    // 8. STAMP PAGE FOOTERS ON EVERY PAGE
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setTextColor(148, 163, 184);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.5);
      doc.text(
        `Generado el ${today} · ATOMIC Solutions Ecuador · Precios sujetos a disponibilidad de inventario.`,
        marginLeft,
        pageHeight - 7
      );
      doc.text(`Pagina ${p} de ${totalPages}`, pageWidth - marginRight, pageHeight - 7, { align: "right" });
    }

    doc.save(`ATOMIC_Presentacion_${cfg.slug.toUpperCase()}_2026.pdf`);
    return true;
  } catch (err) {
    console.error("Error generating presentation PDF:", err);
    return false;
  }
}
