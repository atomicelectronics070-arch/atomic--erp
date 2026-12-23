export interface CrmAccessUser {
  id?: string | null;
  name?: string | null;
  email?: string | null;
  role?: string | null;
}

export function parseUserRoles(roleValue: unknown): string[] {
  if (!roleValue) return [];
  return String(roleValue)
    .split(",")
    .map((r) => r.trim().toUpperCase())
    .filter(Boolean);
}

export function isKevinUser(user?: CrmAccessUser | null): boolean {
  if (!user) return false;
  const nameUpper = String(user.name || "").toUpperCase();
  const emailUpper = String(user.email || "").toUpperCase();
  return (
    nameUpper.includes("KEVIN") ||
    nameUpper.includes("KEVON") ||
    emailUpper.includes("KEVIN") ||
    emailUpper.includes("KEVON")
  );
}

export function isMarielaBecerraUser(user?: CrmAccessUser | null): boolean {
  if (!user) return false;
  const nameUpper = String(user.name || "").toUpperCase();
  const emailLower = String(user.email || "").toLowerCase();
  return (
    emailLower.includes("becerramariela") ||
    (nameUpper.includes("MARIELA") && nameUpper.includes("BECERRA"))
  );
}

export function isAdministrativeUser(user?: CrmAccessUser | null): boolean {
  if (!user) return false;
  const rolesList = parseUserRoles(user.role);
  return (
    rolesList.some((r) =>
      ["ADMIN", "SUPER_ADMIN", "COORDINATOR", "MANAGEMENT", "SUPERVISOR"].includes(r)
    ) ||
    isKevinUser(user) ||
    rolesList.some((r) => r.includes("COORDINATOR") || r.includes("ADMIN"))
  );
}

export function hasCrmAccess(user?: CrmAccessUser | null): boolean {
  if (!user) return false;
  if (isAdministrativeUser(user)) return true;
  if (isMarielaBecerraUser(user)) return true;
  const rolesList = parseUserRoles(user.role);
  return rolesList.some((r) => r === "CRM" || r.includes("CRM"));
}
