import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearSpacesError,
  fetchSpaces,
  selectSpaces,
  selectSpacesError,
  selectSpacesLoading,
  selectSpacesPagination,
  toggleSpaceFeatured,
  updateSpaceStatus,
} from '../../../data/spaces'
import { selectCategories } from '../../../data/categories'
import { selectCities } from '../../../data/locations'

export default function useAdminSpaces() {
  const dispatch = useDispatch()
  const spaces = useSelector(selectSpaces)
  const pagination = useSelector(selectSpacesPagination)
  const loading = useSelector(selectSpacesLoading)
  const error = useSelector(selectSpacesError)
  const categories = useSelector(selectCategories)
  const cities = useSelector(selectCities)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [togglingId, setTogglingId] = useState(null)

  useEffect(() => {
    dispatch(
      fetchSpaces({
        page,
        limit: 10,
        search,
        category: categoryFilter,
        city: cityFilter,
        sortBy,
      })
    )
    return () => {
      dispatch(clearSpacesError())
    }
  }, [dispatch, page, search, categoryFilter, cityFilter, sortBy])

  const handleToggleFeatured = async (space) => {
    if (space.status !== 'published') return
    setTogglingId(space.id)
    try {
      await dispatch(
        toggleSpaceFeatured({ id: space.id, isFeatured: !space.isFeatured })
      ).unwrap()
    } catch {
      // Handled via spacesSlice error state
    } finally {
      setTogglingId(null)
    }
  }

  const handleChangeStatus = async (space, nextStatus) => {
    if (!nextStatus || nextStatus === space.status) return
    setTogglingId(space.id)
    try {
      await dispatch(
        updateSpaceStatus({ id: space.id, status: nextStatus })
      ).unwrap()
    } catch {
      // Handled via spacesSlice error state
    } finally {
      setTogglingId(null)
    }
  }

  const handleArchiveSpace = async (space) => {
    await handleChangeStatus(space, 'archived')
  }

  const hasActiveFilters = Boolean(
    search || categoryFilter || cityFilter || sortBy !== 'newest'
  )

  const resetFilters = () => {
    setSearch('')
    setCategoryFilter('')
    setCityFilter('')
    setSortBy('newest')
    setPage(1)
  }

  return {
    spaces,
    pagination,
    loading,
    error,
    categories,
    cities,
    page,
    setPage,
    search,
    setSearch: (val) => {
      setSearch(val)
      setPage(1)
    },
    categoryFilter,
    setCategoryFilter: (val) => {
      setCategoryFilter(val)
      setPage(1)
    },
    cityFilter,
    setCityFilter: (val) => {
      setCityFilter(val)
      setPage(1)
    },
    sortBy,
    setSortBy: (val) => {
      setSortBy(val)
      setPage(1)
    },
    hasActiveFilters,
    resetFilters,
    togglingId,
    handleToggleFeatured,
    handleChangeStatus,
    handleArchiveSpace,
  }
}

