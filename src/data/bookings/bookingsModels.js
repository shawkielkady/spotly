/**
 * Bookings Models & Normalizers
 * Aligned with /api/v1/bookings (.strict() validation)
 */

export function normalizeBooking(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawClient =
    raw.client && typeof raw.client === 'object'
      ? raw.client
      : raw.user && typeof raw.user === 'object'
        ? raw.user
        : null
  const rawSpace =
    raw.space && typeof raw.space === 'object' ? raw.space : null
  const pricing = raw.pricing && typeof raw.pricing === 'object' ? raw.pricing : {}

  const startDate = (raw.start_date ?? raw.startDate ?? '').slice(0, 10)
  const endDate = (raw.end_date ?? raw.endDate ?? '').slice(0, 10)
  const createdAt = (raw.created_at ?? raw.createdAt ?? '').slice(0, 10)
  const id = raw.id ?? raw._id ?? null
  const code =
    raw.code ??
    raw.booking_code ??
    raw.bookingCode ??
    (id ? String(id).slice(-6).toUpperCase() : '—')

  const dailyPrice = Number(
    pricing.daily_price ?? pricing.price_per_day ?? raw.daily_price ?? rawSpace?.price_per_day ?? 0
  )
  const days = Number(raw.days ?? pricing.days ?? 1)
  const subtotal = Number(pricing.subtotal ?? raw.subtotal ?? dailyPrice * days)
  const serviceFee = Number(pricing.service_fee ?? pricing.serviceFee ?? raw.service_fee ?? 0)
  const vat = Number(pricing.vat_amount ?? pricing.vat ?? raw.vat ?? 0)
  const total = Number(pricing.total ?? raw.total ?? subtotal + serviceFee + vat)

  return {
    id,
    code,
    clientId: raw.client_id ?? raw.user_id ?? rawClient?.id ?? rawClient?._id ?? null,
    clientName:
      raw.client_name ?? rawClient?.full_name ?? rawClient?.fullName ?? 'عميل Spotly',
    clientEmail: raw.client_email ?? rawClient?.email ?? '',
    clientPhone: raw.client_phone ?? rawClient?.phone ?? '',
    spaceId: raw.space_id ?? rawSpace?.id ?? rawSpace?._id ?? null,
    spaceTitle: raw.space_title ?? rawSpace?.title ?? 'مساحة تجارية',
    spaceCity:
      raw.space_city ??
      rawSpace?.city?.name ??
      rawSpace?.city_name ??
      '',
    spaceImage: rawSpace?.cover_image ?? rawSpace?.coverImage ?? '',
    startDate,
    endDate,
    days,
    dailyPrice,
    subtotal,
    serviceFee,
    vat,
    total,
    currency: pricing.currency ?? raw.currency ?? 'EGP',
    status: raw.status ?? 'pending',
    rejectionReason: raw.rejection_reason ?? raw.rejectionReason ?? '',
    createdAt,
    timeline: Array.isArray(raw.timeline)
      ? raw.timeline
      : [
          { title: 'تم إنشاء طلب الحجز', date: createdAt || '—', done: true },
          ...(raw.status === 'approved'
            ? [{ title: 'تمت الموافقة على الحجز', date: 'مقبول', done: true }]
            : raw.status === 'rejected'
              ? [{ title: 'تم رفض طلب الحجز', date: 'مرفوض', done: true }]
              : raw.status === 'completed'
                ? [{ title: 'اكتمل الحجز بنجاح', date: 'مكتمل', done: true }]
                : raw.status === 'cancelled'
                  ? [{ title: 'تم إلغاء الحجز', date: 'ملغي', done: true }]
                  : [{ title: 'بانتظار مراجعة الإدارة', date: 'قيد المراجعة', done: false }]),
        ],
  }
}

export function normalizeBookingList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeBooking).filter(Boolean)
}

/**
 * Strict payload for POST /bookings
 * Allowed: space_id, start_date, end_date
 */
export function buildCreateBookingPayload({ spaceId, startDate, endDate }) {
  return {
    space_id: String(spaceId),
    start_date: String(startDate),
    end_date: String(endDate),
  }
}

