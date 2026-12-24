/**
 * Complaints Models & Normalizers
 * Aligned with /api/v1/complaints (.strict() validation)
 */

export const COMPLAINT_STATUS_TRANSITIONS = {
  pending: ['in_progress', 'resolved'],
  in_progress: ['resolved'],
  resolved: ['in_progress', 'closed'],
  closed: [],
}

export const COMPLAINT_STATUS_LABELS = {
  pending: 'قيد المراجعة',
  in_progress: 'جاري المعالجة',
  resolved: 'تم الحل',
  closed: 'مغلقة',
}

export const VALID_COMPLAINT_STATUSES = [
  'pending',
  'in_progress',
  'resolved',
  'closed',
]

function formatTimestamp(isoString) {
  if (!isoString) return '—'
  const str = String(isoString)
  if (str.length >= 16) {
    return str.slice(0, 16).replace('T', ' ')
  }
  return str.slice(0, 10)
}

export function normalizeComplaint(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const id = raw.id ?? raw._id ?? null
  const code =
    raw.code ??
    raw.complaint_code ??
    (id ? `CMP-${String(id).slice(-6).toUpperCase()}` : '—')

  const rawClient =
    raw.client && typeof raw.client === 'object'
      ? raw.client
      : raw.user && typeof raw.user === 'object'
        ? raw.user
        : null

  let normalizedBooking = null
  const rawBooking = raw.booking
  if (rawBooking && typeof rawBooking === 'object') {
    const bId = rawBooking.id ?? rawBooking._id ?? null
    const rawSpace =
      rawBooking.space && typeof rawBooking.space === 'object'
        ? rawBooking.space
        : null
    normalizedBooking = {
      id: bId,
      code:
        rawBooking.code ??
        rawBooking.booking_code ??
        rawBooking.bookingCode ??
        (bId ? String(bId).slice(-6).toUpperCase() : '—'),
      spaceId:
        rawBooking.space_id ?? rawSpace?.id ?? rawSpace?._id ?? null,
      spaceTitle:
        rawBooking.space_title ?? rawSpace?.title ?? 'مساحة تجارية',
      spaceCity:
        rawBooking.space_city ??
        rawSpace?.city?.name ??
        rawSpace?.city_name ??
        '',
      startDate: (rawBooking.start_date ?? rawBooking.startDate ?? '').slice(0, 10),
      endDate: (rawBooking.end_date ?? rawBooking.endDate ?? '').slice(0, 10),
    }
  } else if (typeof rawBooking === 'string' && rawBooking.trim()) {
    normalizedBooking = {
      id: rawBooking,
      code: rawBooking.slice(-6).toUpperCase(),
      spaceId: null,
      spaceTitle: 'حجز مرتبط',
      spaceCity: '',
      startDate: '',
      endDate: '',
    }
  }

  return {
    id,
    code,
    type: normalizedBooking ? 'booking' : 'general',
    clientId:
      raw.client_id ??
      raw.user_id ??
      rawClient?.id ??
      rawClient?._id ??
      (typeof raw.user === 'string' ? raw.user : null),
    clientName:
      raw.client_name ??
      rawClient?.full_name ??
      rawClient?.fullName ??
      'عميل Spotly',
    clientEmail: raw.client_email ?? rawClient?.email ?? '',
    phone: raw.phone ?? '',
    title: raw.title ?? '',
    description: raw.description ?? '',
    booking: normalizedBooking,
    status: raw.status ?? 'pending',
    adminNotes: raw.adminNotes ?? raw.admin_notes ?? '',
    createdAt: formatTimestamp(raw.created_at ?? raw.createdAt),
    updatedAt: formatTimestamp(raw.updated_at ?? raw.updatedAt),
  }
}

export function normalizeComplaintList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeComplaint).filter(Boolean)
}

/**
 * Strict query params for GET /api/v1/complaints
 * Allowed: page, limit, status
 */
export function buildComplaintsQueryParams({
  page = 1,
  limit = 10,
  status = 'all',
} = {}) {
  const params = { page, limit }
  if (VALID_COMPLAINT_STATUSES.includes(status)) {
    params.status = status
  }
  return params
}

/**
 * Strict body for POST /api/v1/complaints
 * Allowed: phone, title, description, booking (optional ObjectId)
 */
export function buildCreateComplaintPayload({
  phone,
  title,
  description,
  booking,
}) {
  const payload = {
    phone: String(phone ?? '').trim(),
    title: String(title ?? '').trim(),
    description: String(description ?? '').trim(),
  }

  if (booking && String(booking).trim()) {
    payload.booking = String(booking).trim()
  }

  return payload
}

/**
 * Strict body for PATCH /api/v1/complaints/:id
 * Allowed (at least one required): status, adminNotes
 */
export function buildUpdateComplaintPayload({ status, adminNotes }) {
  const payload = {}

  if (status && VALID_COMPLAINT_STATUSES.includes(status)) {
    payload.status = status
  }
  if (adminNotes !== undefined) {
    payload.adminNotes = String(adminNotes).trim()
  }

  return payload
}

