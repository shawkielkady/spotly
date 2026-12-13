import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearPaymentsError,
  fetchPayments,
  selectPayments,
  selectPaymentsError,
  selectPaymentsLoading,
  selectPaymentsPagination,
} from '../../../data/payments'

export function useAdminPayments() {
  const dispatch = useDispatch()
  const payments = useSelector(selectPayments)
  const pagination = useSelector(selectPaymentsPagination)
  const loading = useSelector(selectPaymentsLoading)
  const error = useSelector(selectPaymentsError)

  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    dispatch(fetchPayments({ page, limit: 10 }))
    return () => {
      dispatch(clearPaymentsError())
    }
  }, [dispatch, page])

  const filteredPayments = useMemo(() => {
    const q = search.trim().toLowerCase()
    return payments.filter((p) => {
      if (
        q &&
        !String(p.id || '').toLowerCase().includes(q) &&
        !String(p.bookingCode || '').toLowerCase().includes(q) &&
        !String(p.clientName || '').toLowerCase().includes(q)
      ) {
        return false
      }
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      return true
    })
  }, [payments, search, statusFilter])

  const refresh = () => {
    dispatch(fetchPayments({ page, limit: 10 }))
  }

  return {
    payments,
    filteredPayments,
    pagination,
    loading,
    error,
    page,
    setPage,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    refresh,
  }
}

