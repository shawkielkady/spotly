import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import {
  clearCurrentSpace,
  clearSpacesError,
  fetchSpaceById,
  selectCurrentSpace,
  selectSpaceDetailsLoading,
  selectSpacesError,
  toggleSpaceFeatured,
  updateSpaceStatus,
} from '../../../data/spaces'

export default function useAdminSpaceDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const space = useSelector(selectCurrentSpace)
  const loading = useSelector(selectSpaceDetailsLoading)
  const error = useSelector(selectSpacesError)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    if (id) {
      dispatch(fetchSpaceById(id))
    }
    return () => {
      dispatch(clearCurrentSpace())
      dispatch(clearSpacesError())
    }
  }, [dispatch, id])

  const handleToggleFeatured = async () => {
    if (!space || space.status !== 'published') return
    setUpdating(true)
    try {
      await dispatch(
        toggleSpaceFeatured({ id: space.id, isFeatured: !space.isFeatured })
      ).unwrap()
    } catch {
      // Handled via spacesSlice
    } finally {
      setUpdating(false)
    }
  }

  const handleChangeStatus = async (nextStatus) => {
    if (!space) return
    setUpdating(true)
    try {
      await dispatch(
        updateSpaceStatus({ id: space.id, status: nextStatus })
      ).unwrap()
    } catch {
      // Handled via spacesSlice
    } finally {
      setUpdating(false)
    }
  }

  return {
    space,
    loading,
    error,
    updating,
    handleToggleFeatured,
    handleChangeStatus,
  }
}

