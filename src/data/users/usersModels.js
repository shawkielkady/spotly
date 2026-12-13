/**
 * Users Models & Normalizers
 * Aligned with /api/v1/users (.strict() validation)
 */

function getInitials(fullName = '') {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'U'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function normalizeUser(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const id = raw.id ?? raw._id ?? null
  const fullName = raw.full_name ?? raw.fullName ?? 'مستخدم Spotly'
  const isActive =
    typeof raw.is_active === 'boolean'
      ? raw.is_active
      : typeof raw.isActive === 'boolean'
        ? raw.isActive
        : raw.status !== 'inactive'

  const createdAt = (raw.created_at ?? raw.createdAt ?? '').slice(0, 10)

  return {
    id,
    fullName,
    initials: getInitials(fullName),
    email: raw.email ?? '',
    phone: raw.phone ?? '',
    avatar: raw.avatar ?? null,
    role: raw.role ?? 'client',
    isActive,
    status: isActive ? 'active' : 'inactive',
    registeredAt: createdAt || '—',
    bookingsCount: Number(
      raw.bookings_count ?? raw.bookingsCount ?? (Array.isArray(raw.bookings) ? raw.bookings.length : 0)
    ),
    reviewsCount: Number(
      raw.reviews_count ?? raw.reviewsCount ?? (Array.isArray(raw.reviews) ? raw.reviews.length : 0)
    ),
    totalSpent: Number(raw.total_spent ?? raw.totalSpent ?? 0),
    bookings: Array.isArray(raw.bookings) ? raw.bookings : [],
    reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
  }
}

export function normalizeUserList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeUser).filter(Boolean)
}

/**
 * Strict query params for GET /api/v1/users
 * Allowed: page, limit, search, role, is_active, sort
 */
export function buildUsersQueryParams({
  page = 1,
  limit = 10,
  search = '',
  role = 'all',
  status = 'all',
  sort = 'newest',
} = {}) {
  const params = { page, limit }

  if (search && String(search).trim()) {
    params.search = String(search).trim()
  }
  if (role === 'client' || role === 'admin') {
    params.role = role
  }
  if (status === 'active') {
    params.is_active = 'true'
  } else if (status === 'inactive') {
    params.is_active = 'false'
  }
  if (['newest', 'oldest', 'name_asc', 'name_desc'].includes(sort)) {
    params.sort = sort
  }

  return params
}

