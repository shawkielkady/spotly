import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  activateUser,
  clearUsersError,
  deactivateUser,
  fetchUsers,
  selectUsers,
  selectUsersError,
  selectUsersLoading,
  selectUsersPagination,
  selectUsersSubmitting,
} from '../../../data/users'

export function useAdminUsers() {
  const dispatch = useDispatch()
  const users = useSelector(selectUsers)
  const pagination = useSelector(selectUsersPagination)
  const loading = useSelector(selectUsersLoading)
  const submitting = useSelector(selectUsersSubmitting)
  const error = useSelector(selectUsersError)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [togglingId, setTogglingId] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(
        fetchUsers({
          page,
          limit: 10,
          search,
          role: roleFilter,
          status: statusFilter,
          sort: sortBy,
        })
      )
    }, search ? 300 : 0)

    return () => clearTimeout(timer)
  }, [dispatch, page, search, roleFilter, statusFilter, sortBy])

  useEffect(() => {
    return () => {
      dispatch(clearUsersError())
    }
  }, [dispatch])

  const handleSearchChange = (value) => {
    setSearch(value)
    setPage(1)
  }

  const handleRoleChange = (value) => {
    setRoleFilter(value)
    setPage(1)
  }

  const handleStatusChange = (value) => {
    setStatusFilter(value)
    setPage(1)
  }

  const handleSortChange = (value) => {
    setSortBy(value)
    setPage(1)
  }

  const handleResetFilters = () => {
    setSearch('')
    setRoleFilter('all')
    setStatusFilter('all')
    setSortBy('newest')
    setPage(1)
  }

  const handleToggleStatus = async (user) => {
    if (!user?.id) return
    setTogglingId(user.id)
    if (user.isActive) {
      await dispatch(deactivateUser(user.id))
    } else {
      await dispatch(activateUser(user.id))
    }
    setTogglingId(null)
  }

  const refresh = () => {
    dispatch(
      fetchUsers({
        page,
        limit: 10,
        search,
        role: roleFilter,
        status: statusFilter,
        sort: sortBy,
      })
    )
  }

  return {
    users,
    pagination,
    loading,
    submitting,
    togglingId,
    error,
    page,
    setPage,
    search,
    roleFilter,
    statusFilter,
    sortBy,
    handleSearchChange,
    handleRoleChange,
    handleStatusChange,
    handleSortChange,
    handleResetFilters,
    handleToggleStatus,
    refresh,
  }
}

