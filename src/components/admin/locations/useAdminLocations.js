import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  activateCity,
  activateDistrict,
  clearLocationsError,
  createCity,
  createDistrict,
  deactivateCity,
  deactivateDistrict,
  fetchCities,
  fetchDistricts,
  selectCities,
  selectCitiesPagination,
  selectDistricts,
  selectDistrictsPagination,
  selectLocationsError,
  selectLocationsLoading,
  selectLocationsSubmitting,
  updateCity,
  updateDistrict,
} from '../../../data/locations'

const INITIAL_FORM_STATE = {
  name: '',
  slug: '',
  cityId: '',
  sortOrder: 0,
}

export default function useAdminLocations() {
  const dispatch = useDispatch()
  const cities = useSelector(selectCities)
  const citiesPagination = useSelector(selectCitiesPagination)
  const districts = useSelector(selectDistricts)
  const districtsPagination = useSelector(selectDistrictsPagination)
  const loading = useSelector(selectLocationsLoading)
  const submitting = useSelector(selectLocationsSubmitting)
  const error = useSelector(selectLocationsError)

  const [activeTab, setActiveTab] = useState('cities')
  const [citiesPage, setCitiesPage] = useState(1)
  const [districtsPage, setDistrictsPage] = useState(1)
  const [cityFilter, setCityFilter] = useState('')
  const [modalMode, setModalMode] = useState(null) // null | { type: 'city' | 'district', item?: obj }
  const [togglingId, setTogglingId] = useState(null)
  const [formState, setFormState] = useState(INITIAL_FORM_STATE)

  useEffect(() => {
    dispatch(fetchCities({ page: citiesPage, limit: 10 }))
  }, [dispatch, citiesPage])

  useEffect(() => {
    const params = { page: districtsPage, limit: 10 }
    if (cityFilter) params.city_id = cityFilter
    dispatch(fetchDistricts(params))
  }, [dispatch, districtsPage, cityFilter])

  const openCityModal = (city = null) => {
    dispatch(clearLocationsError())
    setFormState({
      name: city?.name || '',
      slug: city?.slug || '',
      cityId: '',
      sortOrder: city?.sortOrder ?? cities.length + 1,
    })
    setModalMode({ type: 'city', item: city })
  }

  const openDistrictModal = (district = null) => {
    dispatch(clearLocationsError())
    setFormState({
      name: district?.name || '',
      slug: district?.slug || '',
      cityId: district?.cityId || cities[0]?.id || '',
      sortOrder: district?.sortOrder ?? districts.length + 1,
    })
    setModalMode({ type: 'district', item: district })
  }

  const closeModal = () => {
    setModalMode(null)
    dispatch(clearLocationsError())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!modalMode) return

    try {
      if (modalMode.type === 'city') {
        if (modalMode.item?.id) {
          await dispatch(
            updateCity({ id: modalMode.item.id, data: formState })
          ).unwrap()
        } else {
          await dispatch(createCity(formState)).unwrap()
        }
      } else {
        if (modalMode.item?.id) {
          await dispatch(
            updateDistrict({ id: modalMode.item.id, data: formState })
          ).unwrap()
        } else {
          await dispatch(createDistrict(formState)).unwrap()
        }
      }
      closeModal()
    } catch {
      // Handled via locationsSlice error state
    }
  }

  const handleToggleCity = async (city) => {
    setTogglingId(city.id)
    try {
      if (city.isActive) {
        await dispatch(deactivateCity(city.id)).unwrap()
      } else {
        await dispatch(activateCity(city.id)).unwrap()
      }
    } catch {
      // Handled via locationsSlice error state
    } finally {
      setTogglingId(null)
    }
  }

  const handleToggleDistrict = async (district) => {
    setTogglingId(district.id)
    try {
      if (district.isActive) {
        await dispatch(deactivateDistrict(district.id)).unwrap()
      } else {
        await dispatch(activateDistrict(district.id)).unwrap()
      }
    } catch {
      // Handled via locationsSlice error state
    } finally {
      setTogglingId(null)
    }
  }

  return {
    activeTab,
    setActiveTab,
    cities,
    citiesPagination,
    citiesPage,
    setCitiesPage,
    districts,
    districtsPagination,
    districtsPage,
    setDistrictsPage,
    cityFilter,
    setCityFilter,
    loading,
    submitting,
    error,
    togglingId,
    modalMode,
    formState,
    setFormState,
    openCityModal,
    openDistrictModal,
    closeModal,
    handleSubmit,
    handleToggleCity,
    handleToggleDistrict,
  }
}

