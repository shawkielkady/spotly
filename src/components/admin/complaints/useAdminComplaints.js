import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearComplaintsError,
  fetchComplaints,
  selectComplaints,
  selectComplaintsError,
  selectComplaintsLoading,
  selectComplaintsPagination,
} from '../../../data/complaints'

export function useAdminComplaints() {
  const dispatch = useDispatch()
  const complaints = useSelector(selectComplaints)
  const pagination = useSelector(selectComplaintsPagination)
  const loading = useSelector(selectComplaintsLoading)
  const error = useSelector(selectComplaintsError)

  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    dispatch(fetchComplaints({ page, limit: 10, status: statusFilter }))
    return () => {
      dispatch(clearComplaintsError())
    }
  }, [dispatch, page, statusFilter])

  const filteredComplaints = useMemo(() => {
    const q = search.trim().toLowerCase()
    return complaints.filter((c) => {
      if (typeFilter === 'booking' && !c.booking) return false
      if (typeFilter === 'general' && c.booking) return false
      if (
        q &&
        !String(c.title || '').toLowerCase().includes(q) &&
        !String(c.code || '').toLowerCase().includes(q) &&
        !String(c.clientName || '').toLowerCase().includes(q) &&
        !String(c.phone || '').includes(q) &&
        !String(c.booking?.code || '').toLowerCase().includes(q) &&
        !String(c.booking?.spaceTitle || '').toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [complaints, typeFilter, search])

  const handleStatusChange = (value) => {
    setStatusFilter(value)
    setPage(1)
  }

  const handleReset = () => {
    setSearch('')
    setStatusFilter('all')
    setTypeFilter('all')
    setPage(1)
  }

  const refresh = () => {
    dispatch(fetchComplaints({ page, limit: 10, status: statusFilter }))
  }

  return {
    complaints,
    filteredComplaints,
    pagination,
    loading,
    error,
    page,
    setPage,
    statusFilter,
    handleStatusChange,
    typeFilter,
    setTypeFilter,
    search,
    setSearch,
    handleReset,
    refresh,
  }
}

