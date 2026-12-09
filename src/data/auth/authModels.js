/**
 * Auth Models & Normalizers
 * Spotly supports two roles only: 'client' and 'admin'.
 */

export const USER_ROLES = {
  CLIENT: "client",
  ADMIN: "admin",
};

export function normalizeUser(raw = null) {
  if (!raw || typeof raw !== "object") return null;

  return {
    id: raw.id ?? null,
    fullName: raw.full_name ?? raw.fullName ?? "",
    email: raw.email ?? "",
    phone: raw.phone ?? "",
    role: raw.role === USER_ROLES.ADMIN ? USER_ROLES.ADMIN : USER_ROLES.CLIENT,
    avatar: raw.avatar ?? null,
    createdAt: raw.created_at ?? raw.createdAt ?? null,
  };
}

export function buildLoginPayload({ email, password }) {
  return {
    email: String(email || "").trim(),
    password: String(password || ""),
  };
}

export function buildRegisterPayload({
  fullName,
  email,
  phone,
  password,
  passwordConfirmation,
  agreedTerms,
}) {
  return {
    full_name: String(fullName || "").trim(),
    email: String(email || "").trim(),
    phone: String(phone || "").trim(),
    password: String(password || ""),
    password_confirmation: String(passwordConfirmation || ""),
    agreed_terms: Boolean(agreedTerms),
  };
}
