/**
 * Reviews Models & Normalizers
 * Aligned with /api/v1/reviews (.strict() validation)
 */

function extractInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'ع'
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join(' ')
}

export function normalizeReview(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawClient =
    raw.client && typeof raw.client === 'object'
      ? raw.client
      : raw.user && typeof raw.user === 'object'
        ? raw.user
        : null
  const rawSpace =
    raw.space && typeof raw.space === 'object' ? raw.space : null
  const rawBooking =
    raw.booking && typeof raw.booking === 'object' ? raw.booking : null

  const id = raw.id ?? raw._id ?? null
  const userName =
    raw.client_name ??
    raw.user_name ??
    raw.userName ??
    rawClient?.full_name ??
    rawClient?.fullName ??
    'عميل Spotly'
  const initials = extractInitials(userName)
  const isVisible = Boolean(raw.is_visible ?? raw.isVisible ?? true)
  const bookingId =
    raw.booking_id ??
    raw.bookingId ??
    rawBooking?.id ??
    rawBooking?._id ??
    (typeof raw.booking === 'string' ? raw.booking : null)
  const bookingCode =
    raw.booking_code ??
    raw.bookingCode ??
    rawBooking?.code ??
    (bookingId ? String(bookingId).slice(-6).toUpperCase() : '—')
  const spaceId =
    raw.space_id ??
    raw.spaceId ??
    rawSpace?.id ??
    rawSpace?._id ??
    (typeof raw.space === 'string' ? raw.space : null)

  return {
    id,
    userName,
    clientName: userName,
    initials,
    clientInitials: initials,
    clientEmail: raw.client_email ?? rawClient?.email ?? '',
    spaceId,
    spaceTitle: raw.space_title ?? rawSpace?.title ?? 'مساحة تجارية',
    spaceImage: rawSpace?.cover_image ?? rawSpace?.coverImage ?? '',
    bookingId,
    bookingCode,
    rating: Number(raw.rating ?? 5),
    comment: raw.comment ?? '',
    isVisible,
    visibility: isVisible ? 'visible' : 'hidden',
    createdAt: (raw.created_at ?? raw.createdAt ?? '').slice(0, 10) || '—',
  }
}

export function normalizeReviewList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeReview).filter(Boolean)
}

/**
 * Strict query params for GET /api/v1/reviews (Admin)
 * Allowed: page, limit, is_visible ("true"|"false"), rating (1-5), space_id
 */
export function buildAdminReviewsQueryParams({
  page = 1,
  limit = 10,
  visibility = 'all',
  rating = 'all',
  spaceId = '',
} = {}) {
  const params = { page, limit }
  if (visibility === 'visible') {
    params.is_visible = 'true'
  } else if (visibility === 'hidden') {
    params.is_visible = 'false'
  }
  if (rating !== 'all' && Number.isInteger(Number(rating))) {
    const r = Number(rating)
    if (r >= 1 && r <= 5) params.rating = r
  }
  if (spaceId && String(spaceId).trim()) {
    params.space_id = String(spaceId).trim()
  }
  return params
}

/**
 * Strict body for POST /api/v1/reviews
 * Allowed: booking_id, rating (1-5), comment (optional, max 1000 chars)
 */
export function buildCreateReviewPayload({ bookingId, rating, comment }) {
  const payload = {
    booking_id: String(bookingId ?? '').trim(),
    rating: Math.min(5, Math.max(1, Math.round(Number(rating) || 5))),
  }
  const trimmedComment = String(comment ?? '').trim()
  if (trimmedComment) {
    payload.comment = trimmedComment
  }
  return payload
}
