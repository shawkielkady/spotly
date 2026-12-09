/**
 * Spaces Models, Normalizers & FormData Builders
 * Aligned with /api/v1/spaces (.strict() validation)
 */

export function normalizeSpace(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawCategory =
    raw.category && typeof raw.category === 'object' ? raw.category : null
  const rawCity = raw.city && typeof raw.city === 'object' ? raw.city : null
  const rawDistrict =
    raw.district && typeof raw.district === 'object' ? raw.district : null

  const rawImages = Array.isArray(raw.images) ? raw.images : []
  const images = rawImages.map((img, idx) => {
    if (typeof img === 'string') {
      return { id: idx + 1, url: img, label: `صورة ${idx + 1}`, isCover: idx === 0 }
    }
    return {
      id: img.id ?? img._id ?? idx + 1,
      url: img.url ?? img.secure_url ?? '',
      label: img.label ?? `صورة ${idx + 1}`,
      isCover: Boolean(img.is_cover ?? img.isCover ?? idx === 0),
    }
  })

  const coverImage =
    raw.cover_image ??
    raw.coverImage ??
    images.find((i) => i.isCover)?.url ??
    images[0]?.url ??
    ''

  return {
    id: raw.id ?? raw._id ?? null,
    title: raw.title ?? '',
    description: raw.description ?? '',
    categoryId:
      raw.category_id ?? raw.categoryId ?? rawCategory?.id ?? rawCategory?._id ?? (typeof raw.category === 'string' ? raw.category : ''),
    categoryName:
      raw.category_name ?? raw.categoryName ?? rawCategory?.name ?? '',
    cityId:
      raw.city_id ?? raw.cityId ?? rawCity?.id ?? rawCity?._id ?? (typeof raw.city === 'string' ? raw.city : ''),
    cityName: raw.city_name ?? raw.cityName ?? rawCity?.name ?? '',
    districtId:
      raw.district_id ?? raw.districtId ?? rawDistrict?.id ?? rawDistrict?._id ?? (typeof raw.district === 'string' ? raw.district : ''),
    districtName:
      raw.district_name ?? raw.districtName ?? rawDistrict?.name ?? '',
    address: raw.address ?? '',
    area: Number(raw.area ?? 0),
    height: raw.height !== undefined && raw.height !== null ? Number(raw.height) : '',
    pricePerDay: Number(raw.price_per_day ?? raw.pricePerDay ?? 0),
    minBookingDays: Number(raw.min_booking_days ?? raw.minBookingDays ?? 1),
    amenities: Array.isArray(raw.amenities) ? raw.amenities : [],
    longitude: raw.longitude ?? '',
    latitude: raw.latitude ?? '',
    rating: Number(raw.rating_average ?? raw.ratingAverage ?? raw.rating ?? 0),
    reviewsCount: Number(raw.reviews_count ?? raw.reviewsCount ?? 0),
    status: raw.status ?? 'draft',
    isFeatured: Boolean(raw.is_featured ?? raw.isFeatured ?? false),
    coverImage,
    images,
    createdAt: (raw.created_at ?? raw.createdAt ?? '').slice(0, 10),
  }
}

export function normalizeSpaceList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeSpace).filter(Boolean)
}

/**
 * Strict query builder for GET /spaces
 * Allowed: page, limit, search, category, city, district, min_price, max_price, sort_by
 */
export function buildSpacesQueryParams(filters = {}) {
  const params = {}

  if (filters.page) params.page = filters.page
  if (filters.limit) params.limit = filters.limit
  if (filters.search?.trim()) params.search = filters.search.trim()
  if (filters.category) params.category = filters.category
  if (filters.city) params.city = filters.city
  if (filters.district) params.district = filters.district
  if (filters.minPrice !== undefined && filters.minPrice !== '') {
    params.min_price = Number(filters.minPrice)
  }
  if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
    params.max_price = Number(filters.maxPrice)
  }
  if (filters.sortBy) params.sort_by = filters.sortBy

  return params
}

/**
 * Builds FormData for POST /spaces and PATCH /spaces/:id
 * Allowed fields: title, description, category, city, district, address, area,
 * height, price_per_day, min_booking_days, amenities, longitude, latitude, images
 */
export function buildSpaceFormData(data = {}) {
  const formData = new FormData()

  if (data.title !== undefined) formData.append('title', String(data.title).trim())
  if (data.description !== undefined) {
    formData.append('description', String(data.description).trim())
  }
  if (data.categoryId) formData.append('category', String(data.categoryId))
  if (data.cityId) formData.append('city', String(data.cityId))
  if (data.districtId) formData.append('district', String(data.districtId))
  if (data.address !== undefined) {
    formData.append('address', String(data.address).trim())
  }
  if (data.area !== undefined && data.area !== '') {
    formData.append('area', String(Number(data.area)))
  }
  if (data.height !== undefined && data.height !== '') {
    formData.append('height', String(Number(data.height)))
  }
  if (data.pricePerDay !== undefined && data.pricePerDay !== '') {
    formData.append('price_per_day', String(Number(data.pricePerDay)))
  }
  if (data.minBookingDays !== undefined && data.minBookingDays !== '') {
    formData.append('min_booking_days', String(Number(data.minBookingDays)))
  }
  if (Array.isArray(data.amenities)) {
    formData.append('amenities', JSON.stringify(data.amenities))
  }
  if (data.longitude !== undefined && String(data.longitude).trim() !== '') {
    formData.append('longitude', String(data.longitude).trim())
  }
  if (data.latitude !== undefined && String(data.latitude).trim() !== '') {
    formData.append('latitude', String(data.latitude).trim())
  }
  if (Array.isArray(data.files)) {
    data.files.slice(0, 10).forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file)
      }
    })
  }

  return formData
}

