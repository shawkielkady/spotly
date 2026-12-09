/**
 * Cities & Districts Models & Normalizers
 * Aligned with /api/v1/cities & /api/v1/districts (.strict() validation)
 */

export function normalizeCity(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  return {
    id: raw.id ?? raw._id ?? null,
    name: raw.name ?? '',
    slug: raw.slug ?? '',
    sortOrder: Number(raw.sort_order ?? raw.sortOrder ?? 0),
    districtsCount: Number(raw.districts_count ?? raw.districtsCount ?? 0),
    spacesCount: Number(raw.spaces_count ?? raw.spacesCount ?? 0),
    isActive: Boolean(raw.is_active ?? raw.isActive ?? true),
  }
}

export function normalizeCityList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeCity).filter(Boolean)
}

/**
 * Strict payload for POST /cities and PATCH /cities/:id
 * Allowed fields: name, slug, sort_order
 */
export function buildCityPayload({ name, slug, sortOrder }) {
  const payload = {}

  if (name !== undefined) payload.name = String(name).trim()
  if (slug !== undefined) payload.slug = String(slug).trim().toLowerCase()
  if (sortOrder !== undefined && sortOrder !== '') {
    payload.sort_order = Math.max(0, parseInt(sortOrder, 10) || 0)
  }

  return payload
}

export function normalizeDistrict(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawCity = raw.city && typeof raw.city === 'object' ? raw.city : null

  return {
    id: raw.id ?? raw._id ?? null,
    name: raw.name ?? '',
    slug: raw.slug ?? '',
    cityId: raw.city_id ?? raw.cityId ?? rawCity?.id ?? rawCity?._id ?? '',
    cityName: raw.city_name ?? raw.cityName ?? rawCity?.name ?? '',
    sortOrder: Number(raw.sort_order ?? raw.sortOrder ?? 0),
    spacesCount: Number(raw.spaces_count ?? raw.spacesCount ?? 0),
    isActive: Boolean(raw.is_active ?? raw.isActive ?? true),
  }
}

export function normalizeDistrictList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeDistrict).filter(Boolean)
}

/**
 * Strict payload for POST /districts and PATCH /districts/:id
 * Allowed fields: name, slug, city_id, sort_order
 */
export function buildDistrictPayload({ name, slug, cityId, sortOrder }) {
  const payload = {}

  if (name !== undefined) payload.name = String(name).trim()
  if (slug !== undefined) payload.slug = String(slug).trim().toLowerCase()
  if (cityId !== undefined && cityId !== '') payload.city_id = String(cityId)
  if (sortOrder !== undefined && sortOrder !== '') {
    payload.sort_order = Math.max(0, parseInt(sortOrder, 10) || 0)
  }

  return payload
}

