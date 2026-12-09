import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import apiClient from '../../data/apiClient'
import reviewsApi from '../../data/reviews/reviewsApi'
import { normalizeReviewList } from '../../data/reviews/reviewsModels'
import { selectIsAuthenticated } from '../../data/auth'
import { selectSettings } from '../../data/settings'
import {
  clearCurrentSpace,
  clearSpacesError,
  fetchSpaceById,
  selectCurrentSpace,
  selectSpaceDetailsLoading,
  selectSpacesError,
} from '../../data/spaces'

export default function useSpaceDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const space = useSelector(selectCurrentSpace)
  const loading = useSelector(selectSpaceDetailsLoading)
  const error = useSelector(selectSpacesError)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const settings = useSelector(selectSettings)

  const [reviews, setReviews] = useState([])
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)

  useEffect(() => {
    if (!id) return
    dispatch(fetchSpaceById(id))

    let cancelled = false
    reviewsApi
      .getSpaceReviews(id, { page: 1, limit: 10 })
      .then((res) => {
        if (cancelled) return
        const payload = res?.data ?? res
        const list = Array.isArray(payload) ? payload : payload?.reviews ?? []
        setReviews(normalizeReviewList(list))
      })
      .catch(() => {
        if (!cancelled) setReviews([])
      })
      .finally(() => {
        if (!cancelled) setReviewsLoading(false)
      })

    return () => {
      cancelled = true
      dispatch(clearCurrentSpace())
      dispatch(clearSpacesError())
    }
  }, [dispatch, id])

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!space?.id || favoriteLoading) return

    setFavoriteLoading(true)
    try {
      if (isFavorited) {
        await apiClient.delete(`/favorites/${space.id}`)
        setIsFavorited(false)
      } else {
        await apiClient.post(`/favorites/${space.id}`)
        setIsFavorited(true)
      }
    } catch {
      // Handled gracefully
    } finally {
      setFavoriteLoading(false)
    }
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 2000)
    } catch {
      // Clipboard not available
    }
  }

  return {
    space,
    loading,
    error,
    settings,
    reviews,
    reviewsLoading,
    isFavorited,
    favoriteLoading,
    copiedShare,
    handleToggleFavorite,
    handleShare,
  }
}
