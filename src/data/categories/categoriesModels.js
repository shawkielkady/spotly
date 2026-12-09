/**
 * Categories Models & Normalizers
 * Aligned with /api/v1/categories (.strict() validation)
 */

export function normalizeCategory(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  return {
    id: raw.id ?? raw._id ?? null,
    name: raw.name ?? '',
    slug: raw.slug ?? '',
    icon: raw.icon ?? 'Store',
    description: raw.description ?? '',
    spacesCount: Number(raw.spaces_count ?? raw.spacesCount ?? 0),
    isActive: Boolean(raw.is_active ?? raw.isActive ?? true),
    sortOrder: Number(raw.sort_order ?? raw.sortOrder ?? 0),
  }
}

export function normalizeCategoryList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeCategory).filter(Boolean)
}

/**
 * Builds strict payload for POST /categories and PATCH /categories/:id
 * Allowed fields: name, slug, description, icon, sort_order
 */
export function buildCategoryPayload({
  name,
  slug,
  description,
  icon,
  sortOrder,
}) {
  const payload = {}

  if (name !== undefined) payload.name = String(name).trim()
  if (slug !== undefined) payload.slug = String(slug).trim().toLowerCase()
  if (description !== undefined && String(description).trim() !== '') {
    payload.description = String(description).trim()
  }
  if (icon !== undefined) {
    payload.icon = icon === null || icon === '' ? null : String(icon).trim()
  }
  if (sortOrder !== undefined && sortOrder !== '') {
    payload.sort_order = Math.max(0, parseInt(sortOrder, 10) || 0)
  }

  return payload
}
