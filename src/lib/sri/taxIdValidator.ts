export const CONSUMIDOR_FINAL_RUC = "9999999999999";
export const CONSUMIDOR_FINAL_LIMIT_USD = 50;

export function isValidEcuadorCedula(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 10) return false;
  const province = parseInt(digits.slice(0, 2), 10);
  if ((province < 1 || province > 24) && province !== 30) return false;
  const third = parseInt(digits[2], 10);
  if (third >= 6) return false;

  const coef = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let val = parseInt(digits[i], 10) * coef[i];
    if (val >= 10) val -= 9;
    sum += val;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === parseInt(digits[9], 10);
}

export function isValidEcuadorRuc(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 13) return false;
  const branch = digits.slice(10, 13);
  if (branch === "000") return false;
  if (digits === CONSUMIDOR_FINAL_RUC) return true;

  const province = parseInt(digits.slice(0, 2), 10);
  if ((province < 1 || province > 24) && province !== 30) return false;

  const third = parseInt(digits[2], 10);

  // Persona Natural (0..5) -> Módulo 10 sobre primeros 10 dígitos
  if (third < 6) {
    return isValidEcuadorCedula(digits.slice(0, 10));
  }

  // Entidad Pública (6) -> Módulo 11 (posiciones 0..7 -> verificador en índice 8)
  if (third === 6) {
    const coef = [3, 2, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 8; i++) {
      sum += parseInt(digits[i], 10) * coef[i];
    }
    const rem = sum % 11;
    const check = rem === 0 ? 0 : 11 - rem;
    return check === parseInt(digits[8], 10);
  }

  // Sociedad Privada / Extranjero (9) -> Módulo 11 (posiciones 0..8 -> verificador en índice 9)
  if (third === 9) {
    const coef = [4, 3, 2, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(digits[i], 10) * coef[i];
    }
    const rem = sum % 11;
    const check = rem === 0 ? 0 : 11 - rem;
    return check === parseInt(digits[9], 10);
  }

  return false;
}

export function validateEcuadorTaxId(
  raw: string,
  totalAmountUsd = 0
): { valid: boolean; type: "CONSUMIDOR_FINAL" | "CEDULA" | "RUC" | "INVALID"; reason?: string } {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits || digits === CONSUMIDOR_FINAL_RUC) {
    if (totalAmountUsd > CONSUMIDOR_FINAL_LIMIT_USD) {
      return {
        valid: false,
        type: "CONSUMIDOR_FINAL",
        reason: `Por normativa SRI, comprobantes mayores a $${CONSUMIDOR_FINAL_LIMIT_USD} USD requieren Cédula o RUC válido del comprador (no Consumidor Final).`,
      };
    }
    return { valid: true, type: "CONSUMIDOR_FINAL" };
  }
  if (digits.length === 10 && isValidEcuadorCedula(digits)) {
    return { valid: true, type: "CEDULA" };
  }
  if (digits.length === 13 && isValidEcuadorRuc(digits)) {
    return { valid: true, type: "RUC" };
  }
  return {
    valid: false,
    type: "INVALID",
    reason: "Número de Cédula (10 dígitos) o RUC (13 dígitos) inválido según dígito verificador SRI.",
  };
}
