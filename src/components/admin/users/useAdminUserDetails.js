import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  activateUser,
  clearCurrentUser,
  clearUsersError,
  deactivateUser,
  fetchUserById,
  selectCurrentUser,
  selectUserDetailsLoading,
  selectUsersError,
  selectUsersSubmitting,
} from '../../../data/users'

export function useAdminUserDetails(id) {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const loading = useSelector(selectUserDetailsLoading)
  const submitting = useSelector(selectUsersSubmitting)
  const error = useSelector(selectUsersError)

  const [actionMessage, setActionMessage] = useState('')

  useEffect(() => {
    if (id) {
      dispatch(fetchUserById(id))
    }
    return () => {
      dispatch(clearCurrentUser())
      dispatch(clearUsersError())
    }
  }, [dispatch, id])

  const handleToggleStatus = async () => {
    if (!user?.id) return
    setActionMessage('')
    if (user.isActive) {
      const res = await dispatch(deactivateUser(user.id))
      if (deactivateUser.fulfilled.match(res)) {
        setActionMessage('تم تعطيل الحساب بنجاح.')
      }
    } else {
      const res = await dispatch(activateUser(user.id))
      if (activateUser.fulfilled.match(res)) {
        setActionMessage('تم تفعيل الحساب بنجاح.')
      }
    }
  }

  return {
    user,
    loading,
    submitting,
    error,
    actionMessage,
    handleToggleStatus,
  }
}

