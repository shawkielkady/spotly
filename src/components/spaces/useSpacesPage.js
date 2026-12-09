import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import {
  clearSpacesError,
  fetchSpaces,
  selectSpaces,
  selectSpacesError,
  selectSpacesLoading,
  selectSpacesPagination,
} from '../../data/spaces'
import { selectCategories } from '../../data/categories'
import { selectCities, selectDistricts } from '../../data/locations'

export default function useSpacesPage() {
  const dispatch = useDispatch()
  const [searchParams] = useSearchParams()

  const spaces = useSelector(selectSpaces)
  const pagination = useSelector(selectSpacesPagination)
  const loading = useSelector(selectSpacesLoading)
  const error = useSelector(selectSpacesError)
  const categories = useSelector(selectCategories)
  const cities = useSelector(selectCities)
  const districts = useSelector(selectDistricts)

  const [page, setPage] = useState(1)
  const [sortBy, setSortBy] = useState('newest')

  // Applied filters (sent to GET /spaces)
  const [appliedFilters, setAppliedFilters] = useState(() => ({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    district: searchParams.get('district') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('min_price') || '',
    maxPrice: searchParams.get('max_price') || '',
  }))

  // Draft filters inside sidebar before clicking "تطبيق الفلتر"
  const [draftFilters, setDraftFilters] = useState(appliedFilters)

  useEffect(() => {
    dispatch(
      fetchSpaces({
        page,
        limit: 9,
        sortBy,
        ...appliedFilters,
      })
    )
    return () => {
      dispatch(clearSpacesError())
    }
  }, [dispatch, page, sortBy, appliedFilters])

  const updateDraft = (field, value) => {
    setDraftFilters((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'city' ? { district: '' } : {}),
    }))
  }

  const handleApplyFilters = (e) => {
    e?.preventDefault()
    setPage(1)
    setAppliedFilters(draftFilters)
  }

  const handleResetFilters = () => {
    const empty = {
      search: '',
      city: '',
      district: '',
      category: '',
      minPrice: '',
      maxPrice: '',
    }
    setDraftFilters(empty)
    setAppliedFilters(empty)
    setSortBy('newest')
    setPage(1)
  }

  const handleSortChange = (nextSort) => {
    setSortBy(nextSort)
    setPage(1)
  }

  const availableDistricts = draftFilters.city
    ? districts.filter((d) => String(d.cityId) === String(draftFilters.city))
    : districts

  return {
    spaces,
    pagination,
    loading,
    error,
    categories,
    cities,
    availableDistricts,
    page,
    setPage,
    sortBy,
    handleSortChange,
    draftFilters,
    updateDraft,
    handleApplyFilters,
    handleResetFilters,
  }
}

