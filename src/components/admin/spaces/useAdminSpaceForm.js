import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  clearCurrentSpace,
  clearSpacesError,
  createSpace,
  fetchSpaceById,
  selectCurrentSpace,
  selectSpaceDetailsLoading,
  selectSpacesError,
  selectSpacesSubmitting,
  updateSpace,
  updateSpaceStatus,
} from '../../../data/spaces'
import { selectCategories } from '../../../data/categories'
import { selectCities, selectDistricts } from '../../../data/locations'

const INITIAL_FORM = {
  title: '',
  description: '',
  categoryId: '',
  cityId: '',
  districtId: '',
  address: '',
  area: '',
  height: '',
  pricePerDay: '',
  minBookingDays: 1,
  longitude: '',
  latitude: '',
  amenities: ['lighting', 'ac'],
}

export default function useAdminSpaceForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const existingSpace = useSelector(selectCurrentSpace)
  const detailsLoading = useSelector(selectSpaceDetailsLoading)
  const submitting = useSelector(selectSpacesSubmitting)
  const error = useSelector(selectSpacesError)
  const categories = useSelector(selectCategories)
  const cities = useSelector(selectCities)
  const districts = useSelector(selectDistricts)

  const [formState, setFormState] = useState(INITIAL_FORM)
  const [images, setImages] = useState([])
  const [publishAfterCreate, setPublishAfterCreate] = useState(true)
  const [syncedId, setSyncedId] = useState(null)

  useEffect(() => {
    if (isEdit && id) {
      dispatch(fetchSpaceById(id))
    }
    return () => {
      dispatch(clearCurrentSpace())
      dispatch(clearSpacesError())
    }
  }, [dispatch, isEdit, id])

  if (isEdit && existingSpace && existingSpace.id !== syncedId) {
    setSyncedId(existingSpace.id)
    setFormState({
      title: existingSpace.title || '',
      description: existingSpace.description || '',
      categoryId: existingSpace.categoryId || '',
      cityId: existingSpace.cityId || '',
      districtId: existingSpace.districtId || '',
      address: existingSpace.address || '',
      area: existingSpace.area ?? '',
      height: existingSpace.height ?? '',
      pricePerDay: existingSpace.pricePerDay ?? '',
      minBookingDays: existingSpace.minBookingDays ?? 1,
      longitude: existingSpace.longitude ?? '',
      latitude: existingSpace.latitude ?? '',
      amenities: existingSpace.amenities || [],
    })
    setImages(existingSpace.images || [])
  }

  const updateField = (field, value) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'cityId' ? { districtId: '' } : {}),
    }))
  }

  const toggleAmenity = (key) => {
    setFormState((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(key)
        ? prev.amenities.filter((item) => item !== key)
        : [...prev.amenities, key],
    }))
  }

  const availableDistricts = districts.filter(
    (d) => String(d.cityId) === String(formState.cityId)
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(clearSpacesError())

    const files = images.map((img) => img.file).filter(Boolean)
    const payload = { ...formState, files }

    try {
      if (isEdit) {
        await dispatch(updateSpace({ id, data: payload })).unwrap()
      } else {
        const created = await dispatch(createSpace(payload)).unwrap()
        if (publishAfterCreate && created?.id) {
          await dispatch(
            updateSpaceStatus({ id: created.id, status: 'published' })
          ).unwrap()
        }
      }
      navigate('/admin/spaces')
    } catch {
      // Handled via spacesSlice error state
    }
  }

  return {
    isEdit,
    existingSpace,
    detailsLoading,
    submitting,
    error,
    categories,
    cities,
    availableDistricts,
    formState,
    images,
    setImages,
    publishAfterCreate,
    setPublishAfterCreate,
    updateField,
    toggleAmenity,
    handleSubmit,
  }
}

