/**
 * Settings Models & Normalizers
 * Aligned with /api/v1/settings & /api/v1/settings/admin (.strict() validation)
 */

export function normalizeSettings(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  return {
    id: raw.id ?? raw._id ?? null,
    key: raw.key ?? null,
    serviceFeeType: raw.service_fee_type ?? raw.serviceFeeType ?? 'percentage',
    serviceFeeValue: Number(raw.service_fee_value ?? raw.serviceFeeValue ?? 0),
    vatPercentage: Number(raw.vat_percentage ?? raw.vatPercentage ?? 14),
    currency: raw.currency ?? 'EGP',
    instapayReceiverName:
      raw.instapay_receiver_name ?? raw.instapayReceiverName ?? '',
    instapayReceiverPhone:
      raw.instapay_receiver_phone ?? raw.instapayReceiverPhone ?? '',
    createdAt: raw.created_at ?? raw.createdAt ?? null,
    updatedAt: raw.updated_at ?? raw.updatedAt ?? null,
  }
}

/**
 * Strict payload for PATCH /settings
 * Allowed fields:
 * service_fee_type, service_fee_value, vat_percentage, currency,
 * instapay_receiver_name, instapay_receiver_phone
 */
export function buildSettingsPayload({
  serviceFeeType,
  serviceFeeValue,
  vatPercentage,
  currency,
  instapayReceiverName,
  instapayReceiverPhone,
}) {
  const payload = {}

  if (serviceFeeType !== undefined) {
    payload.service_fee_type = serviceFeeType === 'fixed' ? 'fixed' : 'percentage'
  }
  if (serviceFeeValue !== undefined && serviceFeeValue !== '') {
    payload.service_fee_value = Math.max(0, Number(serviceFeeValue) || 0)
  }
  if (vatPercentage !== undefined && vatPercentage !== '') {
    const vat = Number(vatPercentage) || 0
    payload.vat_percentage = Math.min(100, Math.max(0, vat))
  }
  if (currency !== undefined && String(currency).trim() !== '') {
    payload.currency = String(currency).trim()
  }
  if (instapayReceiverName !== undefined) {
    payload.instapay_receiver_name = String(instapayReceiverName).trim()
  }
  if (instapayReceiverPhone !== undefined) {
    payload.instapay_receiver_phone = String(instapayReceiverPhone).trim()
  }

  return payload
}

