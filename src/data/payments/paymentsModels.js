/**
 * Payments Models & Normalizers
 * Aligned with /api/v1/payments (.strict() validation)
 */

export function normalizePayment(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawBooking =
    raw.booking && typeof raw.booking === 'object' ? raw.booking : null
  const rawClient =
    raw.client && typeof raw.client === 'object'
      ? raw.client
      : raw.user && typeof raw.user === 'object'
        ? raw.user
        : null

  const id = raw.id ?? raw._id ?? null
  const bookingId = raw.booking_id ?? raw.bookingId ?? rawBooking?.id ?? rawBooking?._id ?? null
  const bookingCode =
    raw.booking_code ??
    raw.bookingCode ??
    rawBooking?.code ??
    (bookingId ? String(bookingId).slice(-6).toUpperCase() : '—')

  const submittedAt = (raw.submitted_at ?? raw.created_at ?? raw.createdAt ?? '').slice(0, 16).replace('T', ' ')

  return {
    id,
    bookingId,
    bookingCode,
    clientId: raw.client_id ?? raw.user_id ?? rawClient?.id ?? rawClient?._id ?? null,
    clientName:
      raw.client_name ?? rawClient?.full_name ?? rawClient?.fullName ?? raw.sender_name ?? 'عميل Spotly',
    clientEmail: raw.client_email ?? rawClient?.email ?? '',
    amount: Number(raw.amount ?? 0),
    currency: raw.currency ?? 'EGP',
    method: raw.method ?? 'InstaPay',
    senderName: raw.sender_name ?? raw.senderName ?? '',
    senderPhone: raw.sender_phone ?? raw.senderPhone ?? '',
    senderIpa: raw.sender_ipa ?? raw.sender_phone ?? raw.sender_name ?? 'InstaPay',
    status: raw.status ?? 'pending_verification',
    rejectionReason: raw.rejection_reason ?? raw.rejectionReason ?? '',
    submittedAt: submittedAt || '—',
    receiptImage: raw.receipt_url ?? raw.receipt_image ?? raw.receipt ?? '',
    timeline: Array.isArray(raw.timeline)
      ? raw.timeline
      : [
          { title: 'تم رفع إيصال تحويل إنستاباي', date: submittedAt || '—', done: true },
          ...(raw.status === 'verified'
            ? [{ title: 'تم التحقق المالي وتأكيد الدفع', date: 'مؤكد', done: true }]
            : raw.status === 'rejected'
              ? [{ title: 'تم رفض الإيصال من الإدارة', date: 'مرفوض', done: true }]
              : [{ title: 'بانتظار التحقق المالي من الإدارة', date: 'قيد المراجعة', done: false }]),
        ],
  }
}

export function normalizePaymentList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizePayment).filter(Boolean)
}

/**
 * Strict multipart/form-data for POST /payments/bookings/:bookingId/receipt
 * Allowed: receipt (file, required), sender_name (optional), sender_phone (optional)
 */
export function buildReceiptFormData({ receipt, senderName, senderPhone }) {
  const formData = new FormData()
  if (receipt instanceof File) {
    formData.append('receipt', receipt)
  }
  if (senderName !== undefined && String(senderName).trim() !== '') {
    formData.append('sender_name', String(senderName).trim())
  }
  if (senderPhone !== undefined && String(senderPhone).trim() !== '') {
    formData.append('sender_phone', String(senderPhone).trim())
  }
  return formData
}

