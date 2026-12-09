export function normalizeReview(raw = null) {
  if (!raw || typeof raw !== 'object') return null

  const rawUser = raw.user && typeof raw.user === 'object' ? raw.user : null
  const userName =
    raw.user_name ?? raw.userName ?? rawUser?.full_name ?? rawUser?.fullName ?? 'عميل Spotly'
  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join(' ')

  return {
    id: raw.id ?? raw._id ?? null,
    userName,
    initials: initials || 'ع',
    rating: Number(raw.rating ?? 5),
    comment: raw.comment ?? '',
    isVisible: Boolean(raw.is_visible ?? raw.isVisible ?? true),
    createdAt: (raw.created_at ?? raw.createdAt ?? '').slice(0, 10),
  }
}

export function normalizeReviewList(list = []) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeReview).filter(Boolean)
}

